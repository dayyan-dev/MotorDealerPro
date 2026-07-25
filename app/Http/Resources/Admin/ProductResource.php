<?php

namespace App\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'sku' => $this->sku,
            'barcode' => $this->barcode,
            'description' => $this->description,
            'short_description' => $this->short_description,
            'price' => number_format((float) $this->price, 2),
            'compare_price' => $this->compare_price ? number_format((float) $this->compare_price, 2) : null,
            'cost_price' => $this->cost_price ? number_format((float) $this->cost_price, 2) : null,
            'weight' => $this->weight ? number_format((float) $this->weight, 2) : null,
            'dimensions' => $this->dimensions,
            'category_id' => $this->category_id,
            'category' => \App\Http\Resources\CategoryResource::make($this->whenLoaded('category')),
            'brand_id' => $this->brand_id,
            'brand' => \App\Http\Resources\BrandResource::make($this->whenLoaded('brand')),
            'status' => (bool) $this->status,
            'featured' => (bool) $this->featured,
            'best_seller' => (bool) $this->best_seller,
            'is_digital' => (bool) $this->is_digital,
            'stock_quantity' => $this->stock_quantity,
            'low_stock_threshold' => $this->low_stock_threshold,
            'track_stock' => (bool) $this->track_stock,
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            'meta_keywords' => $this->meta_keywords,
            'images' => \App\Http\Resources\ProductImageResource::collection($this->whenLoaded('images')),
            'variants' => \App\Http\Resources\ProductVariantResource::collection($this->whenLoaded('variants')),
            'rating' => $this->whenPivotLoadedAs('rating_data', 'rating', fn ($value) => (float) $value, 0),
            'reviews_count' => (int) ($this->reviews_count ?? 0),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
            'deleted_at' => $this->deleted_at?->toIso8601String(),
        ];
    }
}
