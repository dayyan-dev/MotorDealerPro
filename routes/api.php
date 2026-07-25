<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\Customer\AddressController;
use App\Http\Controllers\Api\Customer\CartController;
use App\Http\Controllers\Api\Customer\CompareController;
use App\Http\Controllers\Api\Customer\OrderController as CustomerOrderController;
use App\Http\Controllers\Api\Customer\ReviewController as CustomerReviewController;
use App\Http\Controllers\Api\Customer\WishlistController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Admin\CategoryController;
use App\Http\Controllers\Api\Admin\ProductController;
use App\Http\Controllers\Api\Admin\BrandController;
use App\Http\Controllers\Api\Admin\CouponController;
use App\Http\Controllers\Api\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Api\Admin\ReviewController as AdminReviewController;
use App\Http\Controllers\Api\Admin\BannerController;
use App\Http\Controllers\Api\Admin\SliderController;
use App\Http\Controllers\Api\Admin\SettingController;
use App\Http\Controllers\Api\Admin\ShippingZoneController;
use App\Http\Controllers\Api\Admin\TaxController;
use App\Http\Controllers\Api\PublicController;

/*
|--------------------------------------------------------------------------
| API Health Check
|--------------------------------------------------------------------------
*/
Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});

/*
|--------------------------------------------------------------------------
| Public API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('public')->group(function () {
    Route::get('/categories', [PublicController::class, 'categories']);
    Route::get('/categories/{id}', [PublicController::class, 'category']);
    Route::get('/brands', [PublicController::class, 'brands']);
    Route::get('/brands/{id}', [PublicController::class, 'brand']);
    Route::get('/products', [PublicController::class, 'products']);
    Route::get('/products/{id}', [PublicController::class, 'product']);
    Route::get('/products/featured', [PublicController::class, 'featuredProducts']);
    Route::get('/products/best-sellers', [PublicController::class, 'bestSellers']);
    Route::get('/products/related/{id}', [PublicController::class, 'relatedProducts']);
    Route::get('/products/recommended/{id}', [PublicController::class, 'recommendedProducts']);
    Route::get('/banners', [PublicController::class, 'banners']);
    Route::get('/sliders', [PublicController::class, 'sliders']);
    Route::get('/coupons/validate', [PublicController::class, 'validateCoupon']);
    Route::post('/coupons/verify', [PublicController::class, 'verifyCoupon']);
    Route::get('/settings', [PublicController::class, 'settings']);
});

/*
|--------------------------------------------------------------------------
| Authentication API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/profile', [AuthController::class, 'profile']);
        Route::put('/profile', [AuthController::class, 'updateProfile']);
        Route::post('/change-password', [AuthController::class, 'changePassword']);
    });
});

/*
|--------------------------------------------------------------------------
| Customer API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('customer')->middleware(['auth:sanctum'])->group(function () {
    Route::get('/wishlist', [WishlistController::class, 'index']);
    Route::post('/wishlist', [WishlistController::class, 'store']);
    Route::delete('/wishlist/{id}', [WishlistController::class, 'destroy']);

    Route::get('/compare', [CompareController::class, 'index']);
    Route::post('/compare', [CompareController::class, 'store']);
    Route::delete('/compare/{id}', [CompareController::class, 'destroy']);
    Route::delete('/compare', [CompareController::class, 'clear']);

    Route::get('/addresses', [AddressController::class, 'index']);
    Route::post('/addresses', [AddressController::class, 'store']);
    Route::get('/addresses/{id}', [AddressController::class, 'show']);
    Route::put('/addresses/{id}', [AddressController::class, 'update']);
    Route::delete('/addresses/{id}', [AddressController::class, 'destroy']);

    Route::get('/orders', [CustomerOrderController::class, 'index']);
    Route::post('/orders', [CustomerOrderController::class, 'store']);
    Route::get('/orders/{id}', [CustomerOrderController::class, 'show']);
    Route::put('/orders/{id}/cancel', [CustomerOrderController::class, 'cancel']);

    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart', [CartController::class, 'store']);
    Route::put('/cart/{itemId}', [CartController::class, 'update']);
    Route::delete('/cart/{itemId}', [CartController::class, 'destroy']);
    Route::delete('/cart', [CartController::class, 'clear']);

    Route::get('/reviews', [CustomerReviewController::class, 'index']);
    Route::post('/reviews', [CustomerReviewController::class, 'store']);
    Route::put('/reviews/{id}', [CustomerReviewController::class, 'update']);
    Route::delete('/reviews/{id}', [CustomerReviewController::class, 'destroy']);
});

/*
|--------------------------------------------------------------------------
| Admin API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('admin')->middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);

    Route::apiResource('users', UserController::class)->only(['index', 'show', 'store', 'update', 'destroy']);
    Route::post('/users/{id}/restore', [UserController::class, 'restore']);
    Route::delete('/users/{id}/force-delete', [UserController::class, 'forceDelete']);

    Route::apiResource('categories', CategoryController::class);
    Route::post('/categories/{id}/restore', [CategoryController::class, 'restore']);
    Route::delete('/categories/{id}/force-delete', [CategoryController::class, 'forceDelete']);

    Route::apiResource('products', ProductController::class)->except(['show']);
    Route::get('/products/{id}', [ProductController::class, 'show']);
    Route::post('/products/{id}/restore', [ProductController::class, 'restore']);
    Route::delete('/products/{id}/force-delete', [ProductController::class, 'forceDelete']);

    Route::apiResource('brands', BrandController::class);
    Route::post('/brands/{id}/restore', [BrandController::class, 'restore']);
    Route::delete('/brands/{id}/force-delete', [BrandController::class, 'forceDelete']);

    Route::apiResource('coupons', CouponController::class);
    Route::post('/coupons/{id}/restore', [CouponController::class, 'restore']);
    Route::delete('/coupons/{id}/force-delete', [CouponController::class, 'forceDelete']);

    Route::apiResource('orders', AdminOrderController::class)->only(['index', 'show', 'update', 'destroy']);
    Route::put('/orders/{id}/status', [AdminOrderController::class, 'updateStatus']);

    Route::apiResource('reviews', AdminReviewController::class)->only(['index', 'show', 'update', 'destroy']);
    Route::post('/reviews/{id}/approve', [AdminReviewController::class, 'approve']);
    Route::post('/reviews/{id}/restore', [AdminReviewController::class, 'restore']);
    Route::delete('/reviews/{id}/force-delete', [AdminReviewController::class, 'forceDelete']);

    Route::apiResource('banners', BannerController::class);
    Route::post('/banners/{id}/restore', [BannerController::class, 'restore']);
    Route::delete('/banners/{id}/force-delete', [BannerController::class, 'forceDelete']);

    Route::apiResource('sliders', SliderController::class);
    Route::post('/sliders/{id}/restore', [SliderController::class, 'restore']);
    Route::delete('/sliders/{id}/force-delete', [SliderController::class, 'forceDelete']);

    Route::apiResource('settings', SettingController::class)->only(['index', 'show', 'store', 'update', 'destroy']);

    Route::apiResource('shipping-zones', ShippingZoneController::class);
    Route::post('/shipping-zones/{id}/restore', [ShippingZoneController::class, 'restore']);
    Route::delete('/shipping-zones/{id}/force-delete', [ShippingZoneController::class, 'forceDelete']);

    Route::apiResource('taxes', TaxController::class);
    Route::post('/taxes/{id}/restore', [TaxController::class, 'restore']);
    Route::delete('/taxes/{id}/force-delete', [TaxController::class, 'forceDelete']);
});
