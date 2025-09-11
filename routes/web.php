<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth;
use App\Http\Controllers\Dashboard;
use App\Http\Controllers\Profile;
use App\Http\Controllers\Transaction;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => app()->version(),
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/hello', function () {
    return Inertia::render('hello', [
        'name' => 'Agung Alfatah'
    ]);
});

// Guest routes
Route::middleware(['guest'])->group(function () {
    Route::get('/register', [Auth::class, 'registerPage'])->name('register-page');
    Route::get('/login', [Auth::class, 'loginPage'])->name('login-page');
});

// Authentication routes
Route::post('/register', [Auth::class, 'register'])->name('register');
Route::post('/login', [Auth::class, 'login'])->name('login');
Route::post('/logout', [Auth::class, 'logout'])->name('logout');

// Protected routes (require token)
Route::middleware(['web'])->group(function () {
    Route::get('/dashboard', [Dashboard::class, 'index'])->name('dashboard');

    // Profile routes
    Route::get('/account', [Profile::class, 'index'])->name('account');
    Route::put('/profile/update', [Profile::class, 'update'])->name('profile.update');
    Route::put('/profile/image', [Profile::class, 'updateImage'])->name('profile.image');

    // Transaction routes
    Route::get('/topup', [Transaction::class, 'topupPage'])->name('topup-page');
    Route::get('/purchase/{serviceCode}', [Transaction::class, 'purchasePage'])->name('purchase-page');
    Route::post('/topup', [Transaction::class, 'topup'])->name('topup');
    Route::post('/transaction', [Transaction::class, 'transaction'])->name('transaction');
    Route::get('/transaction', [Transaction::class, 'transactionHistoryPage'])->name('transaction-page');
    Route::get('/transaction/history', [Transaction::class, 'getTransactionHistory'])->name('transaction-history');
});
