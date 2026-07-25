<?php

namespace App\Repositories;

use App\Models\Review;

class ReviewRepository extends BaseRepository
{
    public function __construct(Review $model)
    {
        parent::__construct($model);
    }

    public function forProduct(int $productId)
    {
        return $this->model::where('product_id', $productId)
            ->with('user')
            ->latest()
            ->get();
    }

    public function pending()
    {
        return $this->model::where('status', 0)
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
