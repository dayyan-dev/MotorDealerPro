<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class WishlistCollection extends ResourceCollection
{
    public function toArray(Request $request): array
    {
        return WishlistResource::collection($this->collection)->toArray($request);
    }
}
