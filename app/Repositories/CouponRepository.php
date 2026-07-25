<?php

namespace App\Repositories;

use App\Models\Coupon;

class CouponRepository extends BaseRepository
{
    public function __construct(Coupon $model)
    {
        parent::__construct($model);
    }

    public function findActive(string $code): ?Coupon
    {
        return $this->model::where('code', strtoupper($code))
            ->where('status', 1)
            ->first();
    }

    public function active(): \Illuminate\Database\Eloquent\Collection
    {
        return $this->model::where('status', 1)->get();
    }
}
