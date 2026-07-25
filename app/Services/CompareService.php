<?php

namespace App\Services;

use App\Models\Product;
use App\Models\User;
use App\Models\Compare;

class CompareService
{
    public function add(int $productId, User $user): Compare
    {
        $existing = Compare::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            throw new \Exception('Product already in compare list.');
        }

        $count = Compare::where('user_id', $user->id)->count();

        if ($count >= 4) {
            throw new \Exception('You can compare up to 4 products only.');
        }

        return Compare::create([
            'user_id' => $user->id,
            'product_id' => $productId,
        ]);
    }

    public function remove(int $productId, User $user): bool
    {
        return Compare::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->delete();
    }

    public function getList(User $user): \Illuminate\Contracts\Pagination\Paginator
    {
        return Compare::where('user_id', $user->id)
            ->with('product.category', 'product.brand', 'product.images', 'product.variants')
            ->paginate();
    }

    public function clear(User $user): bool
    {
        return Compare::where('user_id', $user->id)->delete();
    }

    public function count(User $user): int
    {
        return Compare::where('user_id', $user->id)->count();
    }
}
