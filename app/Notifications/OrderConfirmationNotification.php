<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderConfirmationNotification extends Notification
{
    use Queueable;

    public function __construct(public Order $order)
    {
        //
    }

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Order Confirmation - ' . ($this->order->order_number ?? ''))
            ->greeting('Hello ' . ($this->order->customer_name ?? 'Customer') . ',')
            ->line('Thank you for your purchase. Your order has been confirmed.')
            ->line('Order Number: ' . ($this->order->order_number ?? ''))
            ->line('Total: ' . ($this->order->currency ?? '$') . ' ' . number_format($this->order->total ?? 0, 2))
            ->action('View Order', url('/account/orders'))
            ->line('We will notify you when your order ships.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'order_id' => $this->order->id,
            'order_number' => $this->order->order_number,
            'total' => $this->order->total,
        ];
    }
}
