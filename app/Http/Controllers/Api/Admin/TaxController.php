<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Tax;
use App\Http\Resources\Admin\SettingResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TaxController
{
    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $taxes = Tax::paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($taxes);
    }

    public function show(int $id): \App\Http\Resources\Admin\SettingResource
    {
        return new \App\Http\Resources\Admin\SettingResource(Tax::findOrFail($id));
    }

    public function store(Request $request): \App\Http\Resources\Admin\SettingResource
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'rate' => 'required|numeric|min:0|max:100',
            'type' => 'required|string|in:percentage,fixed',
            'country' => 'nullable|string|max:255',
            'state' => 'nullable|string|max:255',
            'status' => 'required|in:0,1',
        ]);

        $tax = Tax::create($data);

        return new \App\Http\Resources\Admin\SettingResource($tax);
    }

    public function update(Request $request, int $id): \App\Http\Resources\Admin\SettingResource
    {
        $tax = Tax::findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'rate' => 'sometimes|numeric|min:0|max:100',
            'type' => 'sometimes|string|in:percentage,fixed',
            'country' => 'nullable|string|max:255',
            'state' => 'nullable|string|max:255',
            'status' => 'sometimes|in:0,1',
        ]);

        $tax->update($data);

        return new \App\Http\Resources\Admin\SettingResource($tax->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $tax = Tax::findOrFail($id);
        $tax->delete();

        return response()->json(['message' => 'Tax deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $tax = Tax::withTrashed()->findOrFail($id);
        $tax->restore();

        return response()->json(['message' => 'Tax restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $tax = Tax::withTrashed()->findOrFail($id);
        $tax->forceDelete();

        return response()->json(['message' => 'Tax permanently deleted.']);
    }
}
