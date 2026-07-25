<?php

namespace App\Http\Controllers\Api\Customer;

use App\Services\OrderService;
use App\Services\AddressService;
use App\Http\Resources\OrderCollection;
use App\Http\Resources\OrderResource;
use App\Http\Resources\AddressCollection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController
{
    public function __construct(
        protected OrderService $orderService,
        protected AddressService $addressService,
    ) {}

    public function index(Request $request): OrderCollection
    {
        $orders = $this->orderService->forUser($request->user());

        return new OrderCollection($orders);
    }

    public function store(Request $request): OrderResource
    {
        $data = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'payment_method' => 'required|string',
            'subtotal' => 'required|numeric|min:0',
            'tax_amount' => 'nullable|numeric|min:0',
            'shipping_amount' => 'nullable|numeric|min:0',
            'discount_amount' => 'nullable|numeric|min:0',
            'total' => 'required|numeric|min:0',
            'customer_name' => 'required|string',
            'customer_email' => 'required|email',
            'customer_phone' => 'nullable|string',
            'shipping_address' => 'required|array',
            'billing_address' => 'required|array',
            'notes' => 'nullable|string',
        ]);

        $order = $this->orderService->create($data, $request->user());

        return new OrderResource($order);
    }

    public function show(int $id, Request $request): OrderResource
    {
        $order = \App\Models\Order::where('user_id', $request->user()->id)
            ->with(['items', 'coupon', 'user'])
            ->findOrFail($id);

        return new OrderResource($order);
    }

    public function cancel(int $id, Request $request): JsonResponse
    {
        $order = \App\Models\Order::where('user_id', $request->user()->id)->findOrFail($id);

        $this->orderService->updateStatus($order, 'cancelled');

        return response()->json([
            'message' => 'Order cancelled successfully.',
        ]);
    }
}
