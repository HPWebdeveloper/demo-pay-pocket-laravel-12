<?php

namespace App\Http\Controllers;

use HPWebdeveloper\LaravelPayPocket\Exceptions\InsufficientBalanceException;
use HPWebdeveloper\LaravelPayPocket\Facades\LaravelPayPocket;
use Illuminate\Http\Request;

class WalletController extends Controller
{
    /**
     * Deposit funds into user's wallet
     */
    public function deposit(Request $request)
    {
        $user = auth()->user();
        $amount = 200; // Fixed amount for demo
        $type = $request->input('type');

        try {
            LaravelPayPocket::deposit($user, $type, $amount);

            $balance = LaravelPayPocket::checkBalance($user);

            return back()->with('status', "Successfully deposited $$amount to $type. New balance: $$balance");
        } catch (\Exception $e) {
            return back()->with('status', 'Unable to process deposit: ' . $e->getMessage());
        }
    }

    /**
     * Process payment from user's wallets
     */
    public function pay(Request $request)
    {
        $user = auth()->user();
        $orderValue = 100; // Fixed amount for demo

        try {
            LaravelPayPocket::pay($user, $orderValue);

            $balance = LaravelPayPocket::checkBalance($user);

            return back()->with('status', "Successfully paid $$orderValue. Remaining balance: $$balance");
        } catch (InsufficientBalanceException $e) {
            return back()->with('status', $e->getMessage());
        } catch (\Exception $e) {
            return back()->with('status', 'Error processing the payment: ' . $e->getMessage());
        }
    }
}
