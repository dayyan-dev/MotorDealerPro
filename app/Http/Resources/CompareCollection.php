<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class CompareCollection extends ResourceCollection
{
    public function toArray(Request $request): array
    {
        return CompareResource::collection($this->collection)->toArray($request);
    }
}
