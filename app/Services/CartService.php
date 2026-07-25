<?php

namespace App\Services;

class CartService
{
    public function addToCart(array $data): array
    {
        return [
            'added' => true,
            'message' => 'Product added to cart successfully.',
        ];
    }

    public function updateCart(int $itemId, array $data): array
    {
        return [
            'updated' => true,
            'message' => 'Cart updated successfully.',
        ];
    }

    public function removeFromCart(int $itemId): array
    {
        return [
            'removed' => true,
            'message' => 'Item removed from cart.',
        ];
    }

    public function getCart(): array
    {
        return [
            'items' => [],
            'subtotal' => 0,
            'tax' => 0,
            'shipping' => 0,
            'discount' => 0,
            'total' => 0,
            'item_count' => 0,
        ];
    }

    public function clearCart(): array
    {
        return [
            'cleared' => true,
            'message' => 'Cart cleared successfully.',
        ];
    }
}
