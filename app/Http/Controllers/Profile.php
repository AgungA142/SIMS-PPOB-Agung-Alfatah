<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use GuzzleHttp\Client;
use GuzzleHttp\Exception\RequestException;

class Profile extends Controller
{
    /**
     * Display the profile page
     */
    public function index()
    {
        try {
            $token = session('api_token');

            if (!$token) {
                return redirect()->route('login-page')->with('error', 'Token tidak ditemukan, silakan login kembali');
            }

            // Fetch profile data from API
            $profileData = $this->fetchProfileData($token);

            return Inertia::render('Account', [
                'profileData' => $profileData
            ]);

        } catch (\Exception $e) {
            Log::error('Profile page error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return Inertia::render('Account', [
                'profileData' => null
            ]);
        }
    }

    /**
     * Update profile via API
     */
    public function update(Request $request)
    {
        try {
            $token = session('api_token');

            if (!$token) {
                return response()->json([
                    'success' => false,
                    'message' => 'Token tidak ditemukan'
                ], 401);
            }

            // Debug: Log all request data
            Log::info('Profile update request debug', [
                'all_data' => $request->all(),
                'files' => $request->allFiles(),
                'has_file' => $request->hasFile('file'),
                'content_type' => $request->header('Content-Type'),
                'first_name' => $request->input('first_name'),
                'last_name' => $request->input('last_name')
            ]);

            // Check if we have the required fields
            if (!$request->has('first_name') || !$request->has('last_name')) {
                return response()->json([
                    'success' => false,
                    'message' => 'first_name dan last_name harus diisi',
                    'errors' => [
                        'first_name' => !$request->has('first_name') ? ['The first name field is required.'] : [],
                        'last_name' => !$request->has('last_name') ? ['The last name field is required.'] : []
                    ]
                ], 422);
            }

            // Validate the data
            $rules = [
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255'
            ];

            // Only validate file if it exists
            if ($request->hasFile('file')) {
                $rules['file'] = 'image|mimes:jpeg,png|max:100'; // Max 100KB
            }

            $validator = \Validator::make($request->all(), $rules);

            if ($validator->fails()) {
                Log::warning('Validation failed', [
                    'errors' => $validator->errors(),
                    'input' => $request->all()
                ]);

                return response()->json([
                    'success' => false,
                    'message' => 'Data tidak valid',
                    'errors' => $validator->errors()
                ], 422);
            }

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json'
            ];

            // First, update the profile data (name only)
            $profileData = [
                'first_name' => trim($request->input('first_name')),
                'last_name' => trim($request->input('last_name'))
            ];

            Log::info('Updating profile with data', ['profile_data' => $profileData]);

            $response = Http::withHeaders($headers)->put($apiUrl . '/profile/update', $profileData);
            $data = $response->json();

            Log::info('Profile update API response', ['response' => $data]);

            if (!$response->successful() || !isset($data['status']) || $data['status'] !== 0) {
                $errorMessage = $this->getErrorMessage($data['status'] ?? 999, $data['message'] ?? 'Gagal memperbarui profile');

                return response()->json([
                    'success' => false,
                    'message' => $errorMessage
                ], $data['status'] === 108 ? 401 : 400);
            }

            $finalData = $data['data'];
            $message = 'Profile berhasil diperbarui';

            // If there's a file, update the image separately
            if ($request->hasFile('file')) {
                Log::info('File detected, updating profile image');

                $imageResponse = $this->updateProfileImage($token, $request->file('file'));

                if ($imageResponse['success']) {
                    $finalData = $imageResponse['data'] ?? $finalData;
                    $message = 'Profile berhasil diperbarui';
                } else {
                    // Profile updated but image failed
                    Log::warning('Profile updated but image update failed', ['image_response' => $imageResponse]);
                    $message = $message . '. Namun gagal mengupdate foto: ' . $imageResponse['message'];
                }
            }

            return response()->json([
                'success' => true,
                'message' => $message,
                'data' => $finalData
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            Log::error('Validation exception', ['errors' => $e->errors()]);

            return response()->json([
                'success' => false,
                'message' => 'Data tidak valid',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            Log::error('Profile update error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memperbarui profile'
            ], 500);
        }
    }

    /**
     * Update profile image only
     */
    public function updateImage(Request $request)
    {
        try {
            $token = session('api_token');

            if (!$token) {
                return response()->json([
                    'success' => false,
                    'message' => 'Token tidak ditemukan'
                ], 401);
            }

            // Validate request
            $request->validate([
                'file' => 'required|image|mimes:jpeg,png|max:100'
            ]);

            $result = $this->updateProfileImage($token, $request->file('file'));

            return response()->json($result, $result['success'] ? 200 : ($result['status'] ?? 400));

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'File tidak valid',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            Log::error('Profile image update error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan saat memperbarui foto profile'
            ], 500);
        }
    }

    /**
     * Update profile image via API using Guzzle
     */
    private function updateProfileImage($token, $file)
    {
        try {
            $apiUrl = env('api_base_url');

            Log::info('Updating profile image', [
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'file_type' => $file->getClientMimeType()
            ]);

            // Create Guzzle client
            $client = new Client();

            // Prepare multipart form data
            $multipart = [
                [
                    'name' => 'file',
                    'contents' => fopen($file->getRealPath(), 'r'),
                    'filename' => $file->getClientOriginalName(),
                    'headers' => [
                        'Content-Type' => $file->getClientMimeType()
                    ]
                ]
            ];

            // Make the request
            $response = $client->request('PUT', $apiUrl . '/profile/image', [
                'headers' => [
                    'Authorization' => 'Bearer ' . $token,
                    'Accept' => 'application/json'
                ],
                'multipart' => $multipart,
                'timeout' => 30 // 30 seconds timeout
            ]);

            $data = json_decode($response->getBody()->getContents(), true);
            Log::info('Profile image update API response', ['response' => $data]);

            if ($response->getStatusCode() === 200 && isset($data['status'])) {
                if ($data['status'] === 0) {
                    return [
                        'success' => true,
                        'message' => $data['message'] ?? 'Foto profile berhasil diperbarui',
                        'data' => $data['data']
                    ];
                } else {
                    // Handle specific API error codes
                    $errorMessage = $this->getErrorMessage($data['status'], $data['message'] ?? 'Gagal memperbarui foto profile');

                    return [
                        'success' => false,
                        'message' => $errorMessage,
                        'status' => $data['status'] === 108 ? 401 : 400
                    ];
                }
            } else {
                Log::warning('Profile image update failed', [
                    'status' => $response->getStatusCode(),
                    'response' => $data
                ]);

                return [
                    'success' => false,
                    'message' => 'Gagal memperbarui foto profile',
                    'status' => $response->getStatusCode()
                ];
            }

        } catch (RequestException $e) {
            Log::error('Guzzle request exception', [
                'message' => $e->getMessage(),
                'code' => $e->getCode()
            ]);

            // Check if we have a response
            if ($e->hasResponse()) {
                $response = $e->getResponse();
                $statusCode = $response->getStatusCode();
                $body = $response->getBody()->getContents();

                Log::error('Guzzle error response', [
                    'status' => $statusCode,
                    'body' => $body
                ]);

                return [
                    'success' => false,
                    'message' => 'Gagal memperbarui foto profile: ' . $e->getMessage(),
                    'status' => $statusCode
                ];
            }

            return [
                'success' => false,
                'message' => 'Terjadi kesalahan saat menghubungi server',
                'status' => 500
            ];

        } catch (\Exception $e) {
            Log::error('Profile image update general error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return [
                'success' => false,
                'message' => 'Terjadi kesalahan saat memperbarui foto profile',
                'status' => 500
            ];
        }
    }

    /**
     * Fetch profile data from API
     */
    private function fetchProfileData($token)
    {
        try {
            $apiUrl = env('api_base_url');
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json'
            ])->get($apiUrl . '/profile');

            if ($response->successful()) {
                $data = $response->json();
                if (isset($data['status']) && $data['status'] === 0) {
                    return $data['data'];
                } else {
                    Log::warning('Failed to fetch profile data', ['response' => $data]);
                }
            } else {
                Log::warning('Failed to fetch profile data', [
                    'status' => $response->status(),
                    'response' => $response->body()
                ]);
            }

            return null;

        } catch (\Exception $e) {
            Log::error('Error fetching profile data', [
                'message' => $e->getMessage()
            ]);

            return null;
        }
    }

    /**
     * Get user-friendly error message based on API status code
     */
    private function getErrorMessage($statusCode, $defaultMessage)
    {
        switch ($statusCode) {
            case 102:
                return 'Format gambar tidak sesuai. Gunakan format JPEG, PNG, atau JPG.';
            case 108:
                return 'Token tidak valid atau sudah kadaluwarsa. Silakan login kembali.';
            default:
                return $defaultMessage;
        }
    }
}
