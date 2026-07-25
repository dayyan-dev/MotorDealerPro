<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\OrderService;
use App\Http\Resources\Admin\OrderResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function __construct(protected OrderService $orderService) {}

    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $orders = $this->orderService->forAdmin($request->all());

        return \Illuminate\Http\Resources\Json\JsonResource::collection($orders);
    }

    public function show(int $id): OrderResource
    {
        return new OrderResource(Order::with(['user', 'items', 'coupon'])->findOrFail($id));
    }

    public function update(Request $request, int $id): OrderResource
    {
        $order = Order::findOrFail($id);

        $data = $request->validate([
            'status' => 'sometimes|in:pending,processing,completed,cancelled,refunded',
            'payment_status' => 'sometimes|in:pending,paid,failed,refunded',
        ]);

        $order->update($data);

        return new OrderResource($order->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->json(['message' => 'Order deleted successfully.']);
    }

    public function updateStatus(Request $request, int $id): OrderResource
    {
        $request->validate([
            'status' => 'required|in:pending,processing,completed,cancelled,refunded',
        ]);

        $order = Order::findOrFail($id);

        $order = $this->orderService->updateStatus($order, $request->input('status'));

        return new OrderResource($order);
    }
}
