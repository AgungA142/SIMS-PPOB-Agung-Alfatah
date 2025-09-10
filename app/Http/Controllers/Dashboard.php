<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class Dashboard extends Controller
{
    public function index(Request $request)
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
                $pool->withHeaders($headers)->get($apiUrl . '/banner'),
            ]);

            [$profileResponse, $balanceResponse, $serviceResponse, $bannerResponse] = $responses;

            // Process responses
            $profileData = $this->processApiResponse($profileResponse, 'profile');
            $balanceData = $this->processApiResponse($balanceResponse, 'balance');
            $serviceData = $this->processApiResponse($serviceResponse, 'services');
            $bannerData = $this->processApiResponse($bannerResponse, 'banner');

            return Inertia::render('Dashboard', [
                'token' => $token,
                'profileData' => $profileData,
                'balanceData' => $balanceData,
                'serviceData' => $serviceData,
                'bannerData' => $bannerData,
            ]);

        } catch (\Exception $e) {
            Log::error('Dashboard error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return redirect()->route('login-page')->with('error', 'Terjadi kesalahan saat memuat dashboard');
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
}
