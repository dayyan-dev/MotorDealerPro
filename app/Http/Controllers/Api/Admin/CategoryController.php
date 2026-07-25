<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Requests\Admin\CategoryRequest;
use App\Models\Category;
use App\Services\CategoryService;
use App\Http\Resources\Admin\CategoryResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController
{
    public function __construct(protected CategoryService $categoryService) {}

    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $result = $this->categoryService->list($request->all());

        return \Illuminate\Http\Resources\Json\JsonResource::collection($result);
    }

    public function store(CategoryRequest $request): CategoryResource
    {
        $category = $this->categoryService->createCategory($request->validated());

        return new CategoryResource($category);
    }

    public function show(int $id): CategoryResource
    {
        return new CategoryResource($this->categoryService->show($id));
    }

    public function update(CategoryRequest $request, int $id): CategoryResource
    {
        $category = Category::findOrFail($id);

        $category = $this->categoryService->updateCategory($category, $request->validated());

        return new CategoryResource($category);
    }

    public function destroy(int $id): JsonResponse
    {
        $category = Category::findOrFail($id);

        $this->categoryService->delete($category);

        return response()->json(['message' => 'Category deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $this->categoryService->restore($id);

        return response()->json(['message' => 'Category restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $this->categoryService->forceDelete($id);

        return response()->json(['message' => 'Category permanently deleted.']);
    }
}
