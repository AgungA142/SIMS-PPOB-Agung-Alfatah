<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\URL;
use Illuminate\Http\Client\Factory as HttpFactory;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Force HTTPS in production
        if ($this->app->environment('production')) {
            URL::forceScheme('https');
        }

        // Trust Railway proxy headers
        if (request()->header('X-Forwarded-Proto') === 'https') {
            URL::forceScheme('https');
        }

        // Configure HTTP client to use full URLs
        $this->app->singleton(HttpFactory::class, function ($app) {
            $factory = new HttpFactory();

            // Set base URL for API calls
            $apiBaseUrl = config('app.api_base_url', 'https://take-home-test-api.nutech-integrasi.com');

            return $factory->baseUrl($apiBaseUrl);
        });
    }
}
