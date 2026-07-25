<?php

namespace App\Services;

use App\Models\Product;
use App\Models\User;
use App\Models\Wishlist;

class WishlistService
{
    public function add(int $productId, User $user): Wishlist
    {
        $existing = Wishlist::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            throw new \Exception('Product already in wishlist.');
        }

        return Wishlist::create([
            'user_id' => $user->id,
            'product_id' => $productId,
        ]);
    }

    public function remove(int $productId, User $user): bool
    {
        return Wishlist::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->delete();
    }

    public function getList(User $user): \Illuminate\Contracts\Pagination\Paginator
    {
        return Wishlist::where('user_id', $user->id)
            ->with('product.category', 'product.brand', 'product.images')
            ->paginate();
    }
}
