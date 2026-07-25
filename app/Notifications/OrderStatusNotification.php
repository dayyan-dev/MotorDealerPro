<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderStatusNotification extends Notification
{
    use Queueable;

    public function __construct(public Order $order, public string $status)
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
            ->subject('Order Status Update - ' . ($this->order->order_number ?? ''))
            ->greeting('Hello ' . ($this->order->customer_name ?? 'Customer') . ',')
            ->line('Your order status has been updated to: ' . ucfirst($this->status))
            ->line('Order Number: ' . ($this->order->order_number ?? ''))
            ->action('View Order', url('/account/orders'))
            ->line('Thank you for shopping with us.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'order_id' => $this->order->id,
            'order_number' => $this->order->order_number,
            'status' => $this->status,
        ];
    }
}
