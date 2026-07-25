<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Brand;
use App\Http\Requests\Admin\BrandRequest;
use App\Services\UploadService;
use App\Http\Resources\Admin\BrandResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BrandController
{
    public function __construct(protected UploadService $uploadService) {}

    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $brands = Brand::query()->paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($brands);
    }

    public function store(BrandRequest $request): BrandResource
    {
        $data = $request->validated();

        if ($request->hasFile('logo')) {
            $data['logo'] = $this->uploadService->upload($request->file('logo'), 'brands');
        }

        $brand = Brand::create($data);

        return new BrandResource($brand);
    }

    public function show(int $id): BrandResource
    {
        return new BrandResource(Brand::findOrFail($id));
    }

    public function update(BrandRequest $request, int $id): BrandResource
    {
        $brand = Brand::findOrFail($id);

        $data = $request->validated();

        if ($request->hasFile('logo')) {
            $data['logo'] = $this->uploadService->upload($request->file('logo'), 'brands');
        }

        $brand->update($data);

        return new BrandResource($brand->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $brand = Brand::findOrFail($id);
        $brand->delete();

        return response()->json(['message' => 'Brand deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $brand = Brand::withTrashed()->findOrFail($id);
        $brand->restore();

        return response()->json(['message' => 'Brand restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $brand = Brand::withTrashed()->findOrFail($id);
        $brand->forceDelete();

        return response()->json(['message' => 'Brand permanently deleted.']);
    }
}
