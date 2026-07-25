<?php

namespace App\Services;

use App\Models\Category;
use App\Repositories\CategoryRepository;

class CategoryService
{
    public function __construct(protected CategoryRepository $repository) {}

    public function tree()
    {
        return $this->repository->tree();
    }

    public function list(array $filters = [])
    {
        return $this->repository->list($filters);
    }

    public function show(int $id): Category
    {
        return $this->repository->findOrFail($id, ['children', 'products']);
    }

    public function createCategory(array $data): Category
    {
        return $this->repository->create($data);
    }

    public function updateCategory(Category $category, array $data): Category
    {
        return $this->repository->update($category, $data);
    }

    public function delete(Category $category): bool
    {
        return $this->repository->delete($category);
    }

    public function restore(int $id): bool
    {
        return $this->repository->restore($id);
    }

    public function forceDelete(int $id): bool
    {
        $category = $this->repository->query()->withTrashed()->findOrFail($id);

        return $this->repository->forceDelete($category);
    }

    public function getCategoryStats(): array
    {
        return [
            'total' => Category::count(),
            'active' => Category::active()->count(),
            'with_products' => Category::has('products')->count(),
        ];
    }
}
