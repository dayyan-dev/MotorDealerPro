<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Setting;
use App\Http\Resources\Admin\SettingResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingController
{
    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $settings = Setting::paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($settings);
    }

    public function show(int $id): SettingResource
    {
        return new SettingResource(Setting::findOrFail($id));
    }

    public function store(Request $request): SettingResource
    {
        $data = $request->validate([
            'key' => 'required|string|unique:settings,key',
            'value' => 'nullable|string',
            'type' => 'nullable|string',
        ]);

        $setting = Setting::create($data);

        return new SettingResource($setting);
    }

    public function update(Request $request, int $id): SettingResource
    {
        $setting = Setting::findOrFail($id);

        $data = $request->validate([
            'value' => 'nullable|string',
            'type' => 'nullable|string',
        ]);

        $setting->update($data);

        return new SettingResource($setting->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $setting = Setting::findOrFail($id);
        $setting->delete();

        return response()->json(['message' => 'Setting deleted successfully.']);
    }
}
