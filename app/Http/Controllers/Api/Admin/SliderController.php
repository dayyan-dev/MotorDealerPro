<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Slider;
use App\Http\Requests\Admin\SliderRequest;
use App\Services\UploadService;
use App\Http\Resources\Admin\SliderResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SliderController
{
    public function __construct(protected UploadService $uploadService) {}

    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $sliders = Slider::query()->orderBy('sort_order', 'asc')->paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($sliders);
    }

    public function store(SliderRequest $request): SliderResource
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $this->uploadService->upload($request->file('image'), 'sliders');
        }

        $slider = Slider::create($data);

        return new SliderResource($slider);
    }

    public function show(int $id): SliderResource
    {
        return new SliderResource(Slider::findOrFail($id));
    }

    public function update(SliderRequest $request, int $id): SliderResource
    {
        $slider = Slider::findOrFail($id);

        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $this->uploadService->upload($request->file('image'), 'sliders');
        }

        $slider->update($data);

        return new SliderResource($slider->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $slider = Slider::findOrFail($id);
        $slider->delete();

        return response()->json(['message' => 'Slider deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $slider = Slider::withTrashed()->findOrFail($id);
        $slider->restore();

        return response()->json(['message' => 'Slider restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $slider = Slider::withTrashed()->findOrFail($id);
        $slider->forceDelete();

        return response()->json(['message' => 'Slider permanently deleted.']);
    }
}
