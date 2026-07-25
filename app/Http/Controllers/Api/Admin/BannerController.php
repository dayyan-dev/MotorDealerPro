<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Banner;
use App\Http\Requests\Admin\BannerRequest;
use App\Services\UploadService;
use App\Http\Resources\Admin\BannerResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BannerController
{
    public function __construct(protected UploadService $uploadService) {}

    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $banners = Banner::query()->paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($banners);
    }

    public function store(BannerRequest $request): BannerResource
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $this->uploadService->upload($request->file('image'), 'banners');
        }

        $banner = Banner::create($data);

        return new BannerResource($banner);
    }

    public function show(int $id): BannerResource
    {
        return new BannerResource(Banner::findOrFail($id));
    }

    public function update(BannerRequest $request, int $id): BannerResource
    {
        $banner = Banner::findOrFail($id);

        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $this->uploadService->upload($request->file('image'), 'banners');
        }

        $banner->update($data);

        return new BannerResource($banner->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $banner = Banner::findOrFail($id);
        $banner->delete();

        return response()->json(['message' => 'Banner deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $banner = Banner::withTrashed()->findOrFail($id);
        $banner->restore();

        return response()->json(['message' => 'Banner restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $banner = Banner::withTrashed()->findOrFail($id);
        $banner->forceDelete();

        return response()->json(['message' => 'Banner permanently deleted.']);
    }
}
