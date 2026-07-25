<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class AddressCollection extends ResourceCollection
{
    public function toArray(Request $request): array
    {
        return AddressResource::collection($this->collection)->toArray($request);
    }
}
