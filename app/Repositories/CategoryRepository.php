<?php

namespace App\Repositories;

use App\Models\Category;

class CategoryRepository extends BaseRepository
{
    public function __construct(Category $model)
    {
        parent::__construct($model);
    }

    public function tree()
    {
        return $this->model::with('children')->whereNull('parent_id')->get();
    }

    public function list(array $filters = [])
    {
        $query = $this->model::query();

        if (isset($filters['parent_id'])) {
            $query->where('parent_id', $filters['parent_id']);
        }

        if (!isset($filters['status'])) {
            $query->where('status', 1);
        }

        return $query->paginate((int) ($filters['per_page'] ?? 20));
    }
}
