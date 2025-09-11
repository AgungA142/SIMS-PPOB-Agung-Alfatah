<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class Transaction extends Controller
{
    public function topupPage()
    {
        try {
            $token = session('api_token');
            if (!$token) {
                return redirect()->route('login-page')->with('error', 'Token tidak ditemukan, silakan login kembali');
            }

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json'
            ];

            // Fetch all data concurrently
            $responses = Http::pool(fn ($pool) => [
                $pool->withHeaders($headers)->get($apiUrl . '/profile'),
                $pool->withHeaders($headers)->get($apiUrl . '/balance'),
            ]);

            [$profileResponse, $balanceResponse] = $responses;

            $profileData = $this->processApiResponse($profileResponse, 'profile');
            $balanceData = $this->processApiResponse($balanceResponse, 'balance');

            return Inertia::render('Topup', [
                'token' => $token,
                'profile' => $profileData,
                'balance' => $balanceData
            ]);
        } catch (\Exception $e) {
            Log::error('Dashboard error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->route('dashboard')->with('error', 'Terjadi kesalahan saat memuat halaman topup');
        }
    }

    public function purchasePage(Request $request, $serviceCode)
    {
        try {
            $token = session('api_token');
            if (!$token) {
                return redirect()->route('login-page')->with('error', 'Token tidak ditemukan, silakan login kembali');
            }

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json'
            ];

            // Fetch all data concurrently
            $responses = Http::pool(fn ($pool) => [
                $pool->withHeaders($headers)->get($apiUrl . '/profile'),
                $pool->withHeaders($headers)->get($apiUrl . '/balance'),
                $pool->withHeaders($headers)->get($apiUrl . '/services'),
            ]);

            [$profileResponse, $balanceResponse, $serviceResponse] = $responses;

            $profileData = $this->processApiResponse($profileResponse, 'profile');
            $balanceData = $this->processApiResponse($balanceResponse, 'balance');
            $serviceData = $this->processApiResponse($serviceResponse, 'services');

            // Find the selected service
            $selectedService = null;
            if ($serviceData && is_array($serviceData)) {
                foreach ($serviceData as $service) {
                    if ($service['service_code'] === $serviceCode) {
                        $selectedService = $service;
                        break;
                    }
                }
            }

            if (!$selectedService) {
                return redirect()->route('dashboard')->with('error', 'Service tidak ditemukan');
            }

            return Inertia::render('Purchase', [
                'token' => $token,
                'profile' => $profileData,
                'balance' => $balanceData,
                'service' => $selectedService
            ]);
        } catch (\Exception $e) {
            Log::error('Purchase page error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->route('dashboard')->with('error', 'Terjadi kesalahan saat memuat halaman pembayaran');
        }
    }

    public function topup(Request $request)
    {
        $request->validate([
            'top_up_amount' => 'required|numeric|min:10000|max:10000000'
        ]);

        try {
            $token = $request->bearerToken();
            if (!$token) {
                return response()->json([
                    'status' => 108,
                    'message' => 'Token tidak ditemukan'
                ], 401);
            }

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json'
            ];

            $response = Http::withHeaders($headers)->post($apiUrl . '/topup', [
                'top_up_amount' => $request->input('top_up_amount')
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return response()->json($data);
            } else {
                Log::error('Topup request failed', [
                    'status' => $response->status(),
                    'body' => $response->body()
                ]);

                return response()->json([
                    'status' => 999,
                    'message' => 'Terjadi kesalahan saat melakukan topup'
                ], $response->status());
            }
        } catch (\Exception $e) {
            Log::error('Topup error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'status' => 999,
                'message' => 'Terjadi kesalahan saat melakukan topup'
            ], 500);
        }
    }

    public function transaction(Request $request)
    {
        $request->validate([
            'service_code' => 'required|string'
        ]);

        try {
            $token = $request->bearerToken();
            if (!$token) {
                return response()->json([
                    'status' => 108,
                    'message' => 'Token tidak valid atau kadaluwarsa'
                ], 401);
            }

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json'
            ];

            $response = Http::withHeaders($headers)->post($apiUrl . '/transaction', [
                'service_code' => $request->input('service_code')
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return response()->json($data);
            } else {
                $errorData = $response->json();
                Log::error('Transaction request failed', [
                    'status' => $response->status(),
                    'body' => $response->body()
                ]);

                // Return the API error response as is
                return response()->json($errorData, $response->status());
            }
        } catch (\Exception $e) {
            Log::error('Transaction error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'status' => 999,
                'message' => 'Terjadi kesalahan saat melakukan transaksi'
            ], 500);
        }
    }

    public function transactionHistoryPage()
    {
        try {
            $token = session('api_token');
            if (!$token) {
                return redirect()->route('login-page')->with('error', 'Token tidak ditemukan, silakan login kembali');
            }

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json'
            ];

            // Fetch all data concurrently
            $responses = Http::pool(fn ($pool) => [
                $pool->withHeaders($headers)->get($apiUrl . '/profile'),
                $pool->withHeaders($headers)->get($apiUrl . '/balance'),
                $pool->withHeaders($headers)->get($apiUrl . '/transaction/history?limit=5&offset=0'),
            ]);

            [$profileResponse, $balanceResponse, $transactionResponse] = $responses;

            $profileData = $this->processApiResponse($profileResponse, 'profile');
            $balanceData = $this->processApiResponse($balanceResponse, 'balance');
            $transactionData = $this->processApiResponse($transactionResponse, 'transaction');

            $transactions = [];
            if ($transactionData && isset($transactionData['records'])) {
                $transactions = $transactionData['records'];
            }

            return Inertia::render('Transaction', [
                'token' => $token,
                'profile' => $profileData,
                'balance' => $balanceData,
                'transactions' => $transactions
            ]);
        } catch (\Exception $e) {
            Log::error('Transaction history page error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->route('dashboard')->with('error', 'Terjadi kesalahan saat memuat halaman transaksi');
        }
    }

    public function getTransactionHistory(Request $request)
    {
        try {
            $token = $request->bearerToken();
            if (!$token) {
                return response()->json([
                    'status' => 108,
                    'message' => 'Token tidak valid atau kadaluwarsa'
                ], 401);
            }

            $limit = $request->query('limit', 5);
            $offset = $request->query('offset', 0);

            $apiUrl = env('api_base_url');
            $headers = [
                'Authorization' => 'Bearer ' . $token,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json'
            ];

            $response = Http::withHeaders($headers)->get($apiUrl . '/transaction/history', [
                'limit' => $limit,
                'offset' => $offset
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return response()->json($data);
            } else {
                $errorData = $response->json();
                return response()->json($errorData, $response->status());
            }
        } catch (\Exception $e) {
            Log::error('Get transaction history error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'status' => 999,
                'message' => 'Terjadi kesalahan saat mengambil data transaksi'
            ], 500);
        }
    }

    private function processApiResponse($response, $type)
    {
        if ($response->successful()) {
            $data = $response->json();

            if (isset($data['status']) && $data['status'] === 0) {
                return $data['data'] ?? null;
            } else {
                Log::warning("API {$type} returned error", ['response' => $data]);
                return null;
            }
        } else {
            Log::error("API {$type} request failed", [
                'status' => $response->status(),
                'body' => $response->body()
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
                return 'Service atau Layanan tidak ditemukan';
            case 108:
                return 'Token tidak valid atau kadaluwarsa';
            default:
                return $defaultMessage;
        }
    }
}
