<?php

namespace App\Services;

use App\Models\User;
use App\Models\Order;
use Illuminate\Support\Facades\Notification;
use App\Notifications\OrderConfirmationNotification;
use App\Notifications\OrderStatusNotification;
use App\Notifications\PasswordResetNotification;

class NotificationService
{
    public function sendOrderConfirmation(Order $order): void
    {
        if ($order->user) {
            Notification::send($order->user, new OrderConfirmationNotification($order));
        }
    }

    public function sendOrderStatusUpdate(Order $order): void
    {
        if ($order->user) {
            Notification::send($order->user, new OrderStatusNotification($order));
        }
    }

    public function sendPasswordReset(User $user, string $token): void
    {
        Notification::send($user, new PasswordResetNotification($token));
    }
}
