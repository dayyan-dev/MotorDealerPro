<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Requests\Admin\ProductRequest;
use App\Models\Product;
use App\Services\ProductService;
use App\Services\UploadService;
use App\Http\Resources\Admin\ProductResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController
{
    public function __construct(
        protected ProductService $productService,
        protected UploadService $uploadService,
    ) {}

    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $result = $this->productService->list($request->all());

        return \Illuminate\Http\Resources\Json\JsonResource::collection($result);
    }

    public function store(ProductRequest $request): ProductResource
    {
        $data = $request->validated();

        if (empty($data['slug'] ?? null) && !empty($data['name'] ?? null)) {
            $data['slug'] = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $data['name']), '-'));
        }

        if (empty($data['description'] ?? null)) {
            $data['description'] = $data['short_description'] ?? $data['name'] ?? '';
        }

        if (!isset($data['category_id'])) {
            $data['category_id'] = \App\Models\Category::first()?->id;
        }

        if (!isset($data['stock_quantity'])) {
            $data['stock_quantity'] = 0;
        }

        if (!isset($data['sku'])) {
            $data['sku'] = 'SKU-' . strtoupper(uniqid());
        }

        if (!isset($data['status'])) {
            $data['status'] = 1;
        }

        if (!isset($data['featured'])) {
            $data['featured'] = 0;
        }

        if (!isset($data['best_seller'])) {
            $data['best_seller'] = 0;
        }

        if (!isset($data['is_digital'])) {
            $data['is_digital'] = 0;
        }

        if (!isset($data['track_stock'])) {
            $data['track_stock'] = 1;
        }

        if ($request->hasFile('images')) {
            $data['images'] = $this->uploadService->uploadMultiple($request->file('images'), 'products');
        }

        $product = $this->productService->create($data);

        return new ProductResource($product);
    }

    public function show(int $id): ProductResource
    {
        return new ProductResource($this->productService->show($id));
    }

    public function update(ProductRequest $request, int $id): ProductResource
    {
        $product = Product::findOrFail($id);

        $data = $request->validated();

        if (empty($data['slug'] ?? null) && !empty($data['name'] ?? null)) {
            $data['slug'] = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $data['name']), '-'));
        }

        if (empty($data['description'] ?? null) && !empty($data['name'] ?? null)) {
            $data['description'] = $data['name'];
        }

        if ($request->hasFile('images')) {
            $data['images'] = $this->uploadService->uploadMultiple($request->file('images'), 'products');
        }

        $product = $this->productService->update($product, $data);

        return new ProductResource($product);
    }

    public function destroy(int $id): JsonResponse
    {
        $product = Product::findOrFail($id);

        $this->productService->delete($product);

        return response()->json(['message' => 'Product deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $this->productService->restore($id);

        return response()->json(['message' => 'Product restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $this->productService->forceDelete($id);

        return response()->json(['message' => 'Product permanently deleted.']);
    }
}
