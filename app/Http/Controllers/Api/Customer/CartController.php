<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use App\Services\CartService;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function __construct(protected CartService $cartService) {}

    public function index(Request $request)
    {
        $cart = $this->cartService->getCart();

        return response()->json($cart);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'items' => 'required|array',
            'items.*.product_id' => 'required|integer|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric|min:0',
        ]);

        return response()->json($this->cartService->addToCart($data));
    }

    public function update(Request $request, int $itemId)
    {
        $data = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        return response()->json($this->cartService->updateCart($itemId, $data));
    }

    public function destroy(int $itemId)
    {
        return response()->json($this->cartService->removeFromCart($itemId));
    }

    public function clear()
    {
        return response()->json($this->cartService->clearCart());
    }
}
