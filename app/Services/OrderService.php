<?php

namespace App\Services;

use App\Models\Order;
use App\Models\User;

class OrderService
{
    public function create(array $data, User $user): Order
    {
        $order = Order::create([
            'user_id' => $user->id,
            'coupon_id' => $data['coupon_id'] ?? null,
            'order_number' => 'ORD-' . strtoupper(uniqid()),
            'status' => 'pending',
            'payment_method' => $data['payment_method'],
            'payment_status' => 'pending',
            'subtotal' => $data['subtotal'],
            'tax_amount' => $data['tax_amount'] ?? 0,
            'shipping_amount' => $data['shipping_amount'] ?? 0,
            'discount_amount' => $data['discount_amount'] ?? 0,
            'total' => $data['total'],
            'currency' => 'USD',
            'customer_name' => $data['customer_name'],
            'customer_email' => $data['customer_email'],
            'customer_phone' => $data['customer_phone'],
            'shipping_address' => $data['shipping_address'],
            'billing_address' => $data['billing_address'],
            'notes' => $data['notes'] ?? null,
        ]);

        return $order;
    }

    public function updateStatus(Order $order, string $status): Order
    {
        $order->update(['status' => $status]);

        return $order;
    }

    public function forUser(User $user): \Illuminate\Contracts\Pagination\Paginator
    {
        return Order::where('user_id', $user->id)
            ->with(['items', 'coupon'])
            ->latest()
            ->paginate();
    }

    public function forAdmin(array $filters = []): \Illuminate\Contracts\Pagination\Paginator
    {
        $query = Order::with(['user', 'items', 'coupon']);

        if (isset($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (isset($filters['payment_status'])) {
            $query->where('payment_status', $filters['payment_status']);
        }

        if (isset($filters['user_id'])) {
            $query->where('user_id', $filters['user_id']);
        }

        if (isset($filters['date_from'])) {
            $query->whereDate('created_at', '>=', $filters['date_from']);
        }

        if (isset($filters['date_to'])) {
            $query->whereDate('created_at', '<=', $filters['date_to']);
        }

        return $query->latest()->paginate();
    }

    public function getOrderStats(): array
    {
        return [
            'total' => Order::count(),
            'pending' => Order::where('status', 'pending')->count(),
            'processing' => Order::where('status', 'processing')->count(),
            'completed' => Order::where('status', 'completed')->count(),
            'cancelled' => Order::where('status', 'cancelled')->count(),
            'total_revenue' => Order::where('status', '!=', 'cancelled')->sum('total'),
        ];
    }
}
