<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\ShippingZone;
use App\Http\Resources\Admin\SettingResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ShippingZoneController
{
    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $zones = ShippingZone::paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($zones);
    }

    public function show(int $id): \App\Http\Resources\Admin\SettingResource
    {
        return new \App\Http\Resources\Admin\SettingResource(ShippingZone::findOrFail($id));
    }

    public function store(Request $request): \App\Http\Resources\Admin\SettingResource
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'countries' => 'required|array',
            'states' => 'nullable|array',
            'status' => 'required|in:0,1',
        ]);

        $zone = ShippingZone::create($data);

        return new \App\Http\Resources\Admin\SettingResource($zone);
    }

    public function update(Request $request, int $id): \App\Http\Resources\Admin\SettingResource
    {
        $zone = ShippingZone::findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'countries' => 'sometimes|array',
            'states' => 'nullable|array',
            'status' => 'sometimes|in:0,1',
        ]);

        $zone->update($data);

        return new \App\Http\Resources\Admin\SettingResource($zone->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $zone = ShippingZone::findOrFail($id);
        $zone->delete();

        return response()->json(['message' => 'Shipping zone deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $zone = ShippingZone::withTrashed()->findOrFail($id);
        $zone->restore();

        return response()->json(['message' => 'Shipping zone restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $zone = ShippingZone::withTrashed()->findOrFail($id);
        $zone->forceDelete();

        return response()->json(['message' => 'Shipping zone permanently deleted.']);
    }
}
