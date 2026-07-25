<?php

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'image' => $this->image,
            'icon' => $this->icon,
            'description' => $this->description,
            'status' => (bool) $this->status,
            'parent_id' => $this->parent_id,
            'parent' => \App\Http\Resources\CategoryResource::make($this->whenLoaded('parent')),
            'children' => \App\Http\Resources\CategoryResource::collection($this->whenLoaded('children')),
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            'meta_keywords' => $this->meta_keywords,
            'products_count' => (int) $this->whenPivotLoadedAs('category_stats', 'products_count', fn ($value) => $value, 0),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
            'deleted_at' => $this->deleted_at?->toIso8601String(),
        ];
    }
}
