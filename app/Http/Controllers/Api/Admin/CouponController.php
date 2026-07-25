<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Coupon;
use App\Http\Requests\Admin\CouponRequest;
use App\Http\Resources\Admin\CouponResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CouponController
{
    public function index(Request $request): \Illuminate\Http\Resources\Json\JsonResource
    {
        $coupons = Coupon::query()->paginate(20);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($coupons);
    }

    public function store(CouponRequest $request): CouponResource
    {
        $coupon = Coupon::create($request->validated());

        return new CouponResource($coupon);
    }

    public function show(int $id): CouponResource
    {
        return new CouponResource(Coupon::findOrFail($id));
    }

    public function update(CouponRequest $request, int $id): CouponResource
    {
        $coupon = Coupon::findOrFail($id);

        $coupon->update($request->validated());

        return new CouponResource($coupon->fresh());
    }

    public function destroy(int $id): JsonResponse
    {
        $coupon = Coupon::findOrFail($id);
        $coupon->delete();

        return response()->json(['message' => 'Coupon deleted successfully.']);
    }

    public function restore(int $id): JsonResponse
    {
        $coupon = Coupon::withTrashed()->findOrFail($id);
        $coupon->restore();

        return response()->json(['message' => 'Coupon restored successfully.']);
    }

    public function forceDelete(int $id): JsonResponse
    {
        $coupon = Coupon::withTrashed()->findOrFail($id);
        $coupon->forceDelete();

        return response()->json(['message' => 'Coupon permanently deleted.']);
    }
}
