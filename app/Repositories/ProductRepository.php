<?php

namespace App\Repositories;

use App\Models\Product;

class ProductRepository extends BaseRepository
{
    public function __construct(Product $model)
    {
        parent::__construct($model);
    }

    public function search(string $query, array $filters = [])
    {
        return $this->model::query()
            ->with(['category', 'brand', 'images'])
            ->search($query)
            ->when(isset($filters['category_id']), fn ($q) => $q->where('category_id', $filters['category_id']))
            ->when(isset($filters['brand_id']), fn ($q) => $q->where('brand_id', $filters['brand_id']))
            ->when(!isset($filters['status']), fn ($q) => $q->where('status', 1))
            ->paginate((int) ($filters['per_page'] ?? 20));
    }

    public function featured()
    {
        return $this->model::active()->featured()->with(['category', 'brand', 'images'])->get();
    }

    public function bestSellers()
    {
        return $this->model::active()->bestSeller()->with(['category', 'brand', 'images'])->get();
    }

    public function related(Product $product, int $limit = 8)
    {
        return $this->model::active()
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->with(['category', 'brand', 'images'])
            ->limit($limit)
            ->get();
    }

    public function recommended(Product $product, int $limit = 8)
    {
        return $this->model::active()
            ->where('brand_id', $product->brand_id)
            ->where('id', '!=', $product->id)
            ->with(['category', 'brand', 'images'])
            ->limit($limit)
            ->get();
    }
}
