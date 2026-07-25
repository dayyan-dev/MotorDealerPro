<?php

namespace App\Http\Controllers\Api;

use App\Models\Category;
use App\Models\Brand;
use App\Models\Product;
use App\Models\Banner;
use App\Models\Slider;
use App\Models\Coupon;
use App\Services\ProductService;
use App\Services\CategoryService;
use App\Services\CouponService;
use App\Http\Resources\CategoryCollection;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\BrandCollection;
use App\Http\Resources\ProductCollection;
use App\Http\Resources\ProductResource;
use App\Http\Resources\BannerResource;
use App\Http\Resources\SliderResource;
use App\Http\Resources\CouponResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicController
{
    public function __construct(
        protected ProductService $productService,
        protected CategoryService $categoryService,
        protected CouponService $couponService,
    ) {}

    public function categories(): CategoryCollection
    {
        return new CategoryCollection(Category::active()->get());
    }

    public function category(int $id): CategoryResource
    {
        $category = Category::with('children')->findOrFail($id);

        return new CategoryResource($category);
    }

    public function brands(): BrandCollection
    {
        return new BrandCollection(\App\Models\Brand::all());
    }

    public function brand(int $id): \App\Http\Resources\BrandResource
    {
        return new \App\Http\Resources\BrandResource(\App\Models\Brand::findOrFail($id));
    }

    public function products(Request $request): ProductCollection
    {
        $paginator = $this->productService->list($request->all());

        return new ProductCollection($paginator);
    }

    public function product(int $id): ProductResource
    {
        return new ProductResource($this->productService->show($id));
    }

    public function featuredProducts(): \Illuminate\Http\Resources\Json\JsonResource
    {
        return \Illuminate\Http\Resources\Json\JsonResource::collection($this->productService->featured());
    }

    public function bestSellers(): \Illuminate\Http\Resources\Json\JsonResource
    {
        return \Illuminate\Http\Resources\Json\JsonResource::collection($this->productService->bestSellers());
    }

    public function relatedProducts(int $id): \Illuminate\Http\Resources\Json\JsonResource
    {
        $product = Product::findOrFail($id);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($this->productService->related($product));
    }

    public function recommendedProducts(int $id): \Illuminate\Http\Resources\Json\JsonResource
    {
        $product = Product::findOrFail($id);

        return \Illuminate\Http\Resources\Json\JsonResource::collection($this->productService->recommended($product));
    }

    public function banners(): \Illuminate\Http\Resources\Json\JsonResource
    {
        return \Illuminate\Http\Resources\Json\JsonResource::collection(Banner::where('status', 1)->get());
    }

    public function sliders(): \Illuminate\Http\Resources\Json\JsonResource
    {
        return \Illuminate\Http\Resources\Json\JsonResource::collection(Slider::where('status', 1)->orderBy('sort_order', 'asc')->get());
    }

    public function validateCoupon(Request $request): JsonResponse
    {
        $request->validate([
            'code' => 'required|string',
            'order_amount' => 'required|numeric|min:0',
        ]);

        try {
            $result = $this->couponService->validate(
                $request->input('code'),
                (float) $request->input('order_amount'),
                auth()->user()
            );

            return response()->json($result);
        } catch (\Exception $e) {
            return response()->json(['valid' => false, 'message' => $e->getMessage()], 422);
        }
    }

    public function verifyCoupon(Request $request): JsonResponse
    {
        $request->validate([
            'code' => 'required|string',
            'order_amount' => 'required|numeric|min:0',
        ]);

        try {
            $result = $this->couponService->apply(
                $request->input('code'),
                (float) $request->input('order_amount'),
                auth()->user()
            );

            return response()->json($result);
        } catch (\Exception $e) {
            return response()->json(['valid' => false, 'message' => $e->getMessage()], 422);
        }
    }

    public function settings(): \Illuminate\Http\Resources\Json\JsonResource
    {
        return \App\Http\Resources\SettingResource::collection(\App\Models\Setting::all());
    }
}
