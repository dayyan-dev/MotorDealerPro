<?php

namespace App\Services;

use App\Models\Brand;
use App\Repositories\BrandRepository;

class BrandService
{
    public function __construct(protected BrandRepository $repository) {}

    public function list(array $filters = [])
    {
        return $this->repository->query()
            ->when(isset($filters['status']), fn ($q) => $q->where('status', $filters['status']))
            ->paginate((int) ($filters['per_page'] ?? 20));
    }

    public function show(int $id): Brand
    {
        return $this->repository->findOrFail($id, ['products']);
    }

    public function create(array $data): Brand
    {
        return $this->repository->create($data);
    }

    public function update(Brand $brand, array $data): Brand
    {
        return $this->repository->update($brand, $data);
    }

    public function delete(Brand $brand): bool
    {
        return $this->repository->delete($brand);
    }

    public function restore(int $id): bool
    {
        return $this->repository->restore($id);
    }

    public function forceDelete(int $id): bool
    {
        $brand = $this->repository->query()->withTrashed()->findOrFail($id);

        return $this->repository->forceDelete($brand);
    }

    public function getBrandStats(): array
    {
        return [
            'total' => Brand::count(),
            'with_products' => Brand::has('products')->count(),
        ];
    }
}
