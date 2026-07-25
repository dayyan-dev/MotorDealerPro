<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class ReviewService
{
    public function create(array $data, int $userId): Review
    {
        $existing = Review::where('product_id', $data['product_id'])
            ->where('user_id', $userId)
            ->first();

        if ($existing) {
            throw new \Exception('You have already reviewed this product.');
        }

        return Review::create([
            'product_id' => $data['product_id'],
            'user_id' => $userId,
            'rating' => $data['rating'],
            'title' => $data['title'],
            'comment' => $data['comment'],
            'status' => 0,
        ]);
    }

    public function forUser(int $userId)
    {
        return Review::where('user_id', $userId)
            ->with('product')
            ->latest()
            ->paginate();
    }

    public function forProduct(int $productId): Collection
    {
        return Review::where('product_id', $productId)
            ->where('status', 1)
            ->with('user')
            ->latest()
            ->get();
    }

    public function approve(Review $review): Review
    {
        $review->update(['status' => 1]);

        return $review;
    }

    public function pending(): Collection
    {
        return Review::where('status', 0)
            ->with(['user', 'product'])
            ->latest()
            ->get();
    }

    public function getStats(): array
    {
        return [
            'total' => Review::count(),
            'approved' => Review::where('status', 1)->count(),
            'pending' => Review::where('status', 0)->count(),
            'average_rating' => (float) Review::where('status', 1)->avg('rating'),
        ];
    }
}
