<?php

use App\Http\Controllers\WalletController;
use HPWebdeveloper\LaravelPayPocket\Facades\LaravelPayPocket;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $balance = LaravelPayPocket::checkBalance(auth()->user());

        return Inertia::render('dashboard', [
            'balance' => $balance,
        ]);
    })->name('dashboard');

    // Wallet operations
    Route::post('/wallet/deposit', [WalletController::class, 'deposit'])->name('wallet.deposit');
    Route::post('/wallet/pay', [WalletController::class, 'pay'])->name('wallet.pay');
});

require __DIR__.'/settings.php';
