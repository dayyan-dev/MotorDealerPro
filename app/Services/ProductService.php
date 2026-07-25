<?php

namespace App\Services;

use App\Models\Product;
use App\Repositories\ProductRepository;

class ProductService
{
    public function __construct(protected ProductRepository $repository) {}

    public function list(array $filters = [])
    {
        return $this->repository->search('', $filters);
    }

    public function show(int $id): Product
    {
        return Product::with(['category', 'brand', 'images', 'variants', 'reviews.user'])->findOrFail($id);
    }

    public function featured()
    {
        return $this->repository->featured();
    }

    public function bestSellers()
    {
        return $this->repository->bestSellers();
    }

    public function related(Product $product, int $limit = 8)
    {
        return $this->repository->related($product, $limit);
    }

    public function recommended(Product $product, int $limit = 8)
    {
        return $this->repository->recommended($product, $limit);
    }

    public function search(string $query)
    {
        return $this->repository->search($query);
    }

    public function create(array $data): Product
    {
        return $this->repository->create($data);
    }

    public function update(Product $product, array $data): Product
    {
        Product::query()->where('id', $product->id)->update($data);

        return $product->fresh();
    }

    public function delete(Product $product): bool
    {
        return $this->repository->delete($product);
    }

    public function restore(int $id): bool
    {
        return $this->repository->restore($id);
    }

    public function forceDelete(int $id): bool
    {
        $product = $this->repository->query()->withTrashed()->findOrFail($id);

        return $this->repository->forceDelete($product);
    }

    public function getProductStats(): array
    {
        return [
            'total' => Product::count(),
            'active' => Product::where('status', 1)->count(),
            'featured' => Product::where('featured', 1)->count(),
            'best_sellers' => Product::where('best_seller', 1)->count(),
            'out_of_stock' => Product::where('stock_quantity', '<=', 0)->count(),
        ];
    }
}
