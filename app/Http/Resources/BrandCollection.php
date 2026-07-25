<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class BrandCollection extends ResourceCollection
{
    public function toArray(Request $request): array
    {
        return BrandResource::collection($this->collection)->toArray($request);
    }
}
