<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class Auth extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function registerPage()
    {
        //
        return Inertia::render('Register');
    }

    public function loginPage()
    {
        return Inertia::render('Login');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function register(Request $request)
    {
        // Validate request
        $request->validate([
            'email' => 'required|email',
            'first_name' => 'required|min:2',
            'last_name' => 'required|min:2',
            'password' => 'required|min:8',
        ]);

        try {
            $apiUrl = env('api_base_url') . '/registration';
            $requestData = [
                'email' => $request->email,
                'first_name' => $request->first_name,
                'last_name' => $request->last_name,
                'password' => $request->password,
            ];

            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'Accept' => 'application/json'
            ])->post($apiUrl, $requestData);


            $data = $response->json();

            // Check if we got a valid response
            if (!$data || !isset($data['status'])) {
                Log::error('Invalid API response structure', [
                    'response_body' => $response->body(),
                    'status_code' => $response->status()
                ]);

                // Return JSON for AJAX requests
                if ($request->expectsJson() || $request->ajax()) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Terjadi kesalahan pada server API. Response tidak valid.',
                        'errors' => [
                            'registration' => ['Terjadi kesalahan pada server API. Response tidak valid.']
                        ]
                    ], 500);
                }

                return back()->withErrors([
                    'registration' => 'Terjadi kesalahan pada server API. Response tidak valid.'
                ])->withInput();
            }

            if ($data['status'] === 0) {
                Log::info('Registration successful', [
                    'message' => $data['message']
                ]);

                // Always return JSON response for AJAX requests
                if ($request->expectsJson() || $request->ajax()) {
                    return response()->json([
                        'success' => true,
                        'message' => $data['message'] ?? 'Registrasi berhasil'
                    ]);
                }

                // For non-AJAX requests, redirect with success message
                return redirect()->route('login')->with('success', $data['message'] ?? 'Registrasi berhasil');
            }

            $errorMessage = $data['message'] ?? 'Registrasi gagal';

            Log::warning('Registration failed', [
                'status' => $data['status'],
                'message' => $errorMessage
            ]);

            // Handle specific error codes
            switch ($data['status']) {
                case 102:
                    // Email format error or already exists
                    if ($request->expectsJson() || $request->ajax()) {
                        return response()->json([
                            'success' => false,
                            'message' => $errorMessage,
                            'errors' => [
                                'email' => [$errorMessage]
                            ]
                        ], 422);
                    }

                    return back()->withErrors([
                        'email' => $errorMessage
                    ])->withInput();

                default:
                    // General error
                    if ($request->expectsJson() || $request->ajax()) {
                        return response()->json([
                            'success' => false,
                            'message' => $errorMessage,
                            'errors' => [
                                'registration' => [$errorMessage]
                            ]
                        ], 422);
                    }

                    return back()->withErrors([
                        'registration' => $errorMessage
                    ])->withInput();
            }

        } catch (\Illuminate\Http\Client\RequestException $e) {
            // HTTP request failed
            Log::error('HTTP Request Exception', [
                'message' => $e->getMessage(),
                'response' => $e->response ? $e->response->body() : null
            ]);

            $errorMessage = 'Tidak dapat terhubung ke server. Silakan coba lagi.';

            if ($request->expectsJson() || $request->ajax()) {
                return response()->json([
                    'success' => false,
                    'message' => $errorMessage,
                    'errors' => [
                        'registration' => [$errorMessage]
                    ]
                ], 500);
            }

            return back()->withErrors([
                'registration' => $errorMessage
            ])->withInput();

        } catch (\Exception $e) {
            // Other server errors
            Log::error('General Exception in registration', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            $errorMessage = 'Terjadi kesalahan pada server: ' . $e->getMessage();

            if ($request->expectsJson() || $request->ajax()) {
                return response()->json([
                    'success' => false,
                    'message' => $errorMessage,
                    'errors' => [
                        'registration' => [$errorMessage]
                    ]
                ], 500);
            }

            return back()->withErrors([
                'registration' => $errorMessage
            ])->withInput();
        }
    }

    //function login
    public function login(Request $request)
    {
        // Validate request
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|min:8',
        ]);

        try {
            $apiUrl = env('api_base_url') . '/login';
            $requestData = [
                'email' => $request->email,
                'password' => $request->password,
            ];

            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'Accept' => 'application/json'
            ])->post($apiUrl, $requestData);

            $data = $response->json();

            // Log parsed data
            Log::info('API Parsed Response', [
                'parsed_data' => $data
            ]);

            // Check if we got a valid response
            if (!$data || !isset($data['status'])) {
                Log::error('Invalid API response structure', [
                    'response_body' => $response->body(),
                    'status_code' => $response->status()
                ]);

                // Return JSON for AJAX requests
                if ($request->expectsJson() || $request->ajax()) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Terjadi kesalahan pada server API. Response tidak valid.',
                        'errors' => [
                            'login' => ['Terjadi kesalahan pada server API. Response tidak valid.']
                        ]
                    ], 500);
                }

                return back()->withErrors([
                    'login' => 'Terjadi kesalahan pada server API. Response tidak valid.'
                ])->withInput();
            }

            // Success: status 0
            if ($data['status'] === 0) {
                Log::info('Login successful', [
                    'message' => $data['message'],
                    'token_received' => isset($data['data']['token'])
                ]);

                // Store token in session for future API calls
                if (isset($data['data']['token'])) {
                    session(['api_token' => $data['data']['token']]);
                    Log::info('Token stored in session');
                }

                // Return JSON for AJAX requests
                if ($request->expectsJson() || $request->ajax()) {
                    return response()->json([
                        'success' => true,
                        'message' => $data['message'] ?? 'Login berhasil',
                        'token' => $data['data']['token'] ?? null
                    ]);
                }

                // For non-AJAX requests, redirect to dashboard
                return redirect()->route('dashboard')->with('success', $data['message'] ?? 'Login berhasil');
            }

            // Handle error responses
            $errorMessage = $data['message'] ?? 'Login gagal';

            Log::warning('Login failed', [
                'status' => $data['status'],
                'message' => $errorMessage
            ]);

            // Handle specific error codes
            switch ($data['status']) {
                case 102:
                    // Email format error
                    if ($request->expectsJson() || $request->ajax()) {
                        return response()->json([
                            'success' => false,
                            'message' => $errorMessage,
                            'errors' => [
                                'email' => [$errorMessage]
                            ]
                        ], 422);
                    }

                    return back()->withErrors([
                        'email' => $errorMessage
                    ])->withInput();

                case 103:
                    // Username atau password salah
                    if ($request->expectsJson() || $request->ajax()) {
                        return response()->json([
                            'success' => false,
                            'message' => $errorMessage,
                            'errors' => [
                                'login' => [$errorMessage]
                            ]
                        ], 401);
                    }

                    return back()->withErrors([
                        'login' => $errorMessage
                    ])->withInput();

                default:
                    // General error
                    if ($request->expectsJson() || $request->ajax()) {
                        return response()->json([
                            'success' => false,
                            'message' => $errorMessage,
                            'errors' => [
                                'login' => [$errorMessage]
                            ]
                        ], 422);
                    }

                    return back()->withErrors([
                        'login' => $errorMessage
                    ])->withInput();
            }

        } catch (\Illuminate\Http\Client\RequestException $e) {
            // HTTP request failed
            Log::error('HTTP Request Exception in login', [
                'message' => $e->getMessage(),
                'response' => $e->response ? $e->response->body() : null
            ]);

            $errorMessage = 'Tidak dapat terhubung ke server. Silakan coba lagi.';

            if ($request->expectsJson() || $request->ajax()) {
                return response()->json([
                    'success' => false,
                    'message' => $errorMessage,
                    'errors' => [
                        'login' => [$errorMessage]
                    ]
                ], 500);
            }

            return back()->withErrors([
                'login' => $errorMessage
            ])->withInput();

        } catch (\Exception $e) {
            // Other server errors
            Log::error('General Exception in login', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            $errorMessage = 'Terjadi kesalahan pada server: ' . $e->getMessage();

            if ($request->expectsJson() || $request->ajax()) {
                return response()->json([
                    'success' => false,
                    'message' => $errorMessage,
                    'errors' => [
                        'login' => [$errorMessage]
                    ]
                ], 500);
            }

            return back()->withErrors([
                'login' => $errorMessage
            ])->withInput();
        }
    }

    //function logout
    public function logout(Request $request)
    {
        try {
            // Clear session token (no API call needed since API doesn't have logout endpoint)
            session()->forget('api_token');
            session()->flush();

            Log::info('User logged out successfully');

            // Return JSON for AJAX requests
            if ($request->expectsJson() || $request->ajax()) {
                return response()->json([
                    'success' => true,
                    'message' => 'Logout berhasil'
                ]);
            }

            // For non-AJAX requests, redirect to login
            return redirect()->route('login-page')->with('success', 'Logout berhasil');

        } catch (\Exception $e) {
            Log::error('Logout error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            if ($request->expectsJson() || $request->ajax()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Terjadi kesalahan saat logout'
                ], 500);
            }

            return back()->withErrors(['logout' => 'Terjadi kesalahan saat logout']);
        }
    }
}
