<?php

namespace App\Repositories;

use App\Models\Wishlist;
use App\Models\User;

class WishlistRepository extends BaseRepository
{
    public function __construct(Wishlist $model)
    {
        parent::__construct($model);
    }

    public function forUser(User $user)
    {
        return $this->model::where('user_id', $user->id)
            ->with('product.category', 'product.brand', 'product.images')
            ->paginate();
    }

    public function add(int $productId, User $user): Wishlist
    {
        $existing = $this->model::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            throw new \Exception('Product already in wishlist.');
        }

        return $this->create([
            'user_id' => $user->id,
            'product_id' => $productId,
        ]);
    }

    public function remove(int $productId, User $user): bool
    {
        return $this->model::where('user_id', $user->id)
            ->where('product_id', $productId)
            ->delete();
    }
}
