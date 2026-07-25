<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\User;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use App\Models\Coupon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Carbon\Carbon;

class DashboardController
{
    public function index(Request $request): JsonResponse
    {
        $today = Carbon::today();
        $monthStart = Carbon::now()->startOfMonth();

        $totalSales = Order::where('payment_status', 'paid')->sum('total');
        $monthlySales = Order::where('payment_status', 'paid')
            ->where('created_at', '>=', $monthStart)
            ->sum('total');
        $todaySales = Order::where('payment_status', 'paid')
            ->whereDate('created_at', $today)
            ->sum('total');

        $totalOrders = Order::count();
        $pendingOrders = Order::where('status', 'pending')->count();
        $processingOrders = Order::where('status', 'processing')->count();
        $completedOrders = Order::whereIn('status', ['shipped', 'delivered'])->count();
        $cancelledOrders = Order::where('status', 'cancelled')->count();

        $totalCustomers = User::where('role', 'customer')->count();
        $newCustomers = User::where('role', 'customer')
            ->whereMonth('created_at', $today->month)
            ->whereYear('created_at', $today->year)
            ->count();

        $totalProducts = Product::count();
        $activeProducts = Product::where('status', 1)->count();
        $lowStockProducts = Product::whereColumn('stock_quantity', '<=', 'low_stock_threshold')->count();

        $totalReviews = Review::count();
        $pendingReviews = Review::where('status', 0)->count();
        $averageRating = (float) Review::where('status', 1)->avg('rating');

        $activeCoupons = Coupon::where('status', 1)->count();

        $latestOrders = Order::latest()->limit(5)->get(['id', 'order_number', 'status', 'total', 'customer_name', 'created_at']);
        $latestCustomers = User::where('role', 'customer')->latest()->limit(5)->get(['id', 'name', 'email', 'created_at']);

        return response()->json([
            'sales' => [
                'total_sales' => (float) $totalSales,
                'monthly_sales' => (float) $monthlySales,
                'today_sales' => (float) $todaySales,
            ],
            'orders' => [
                'total_orders' => $totalOrders,
                'pending_orders' => $pendingOrders,
                'processing_orders' => $processingOrders,
                'completed_orders' => $completedOrders,
                'cancelled_orders' => $cancelledOrders,
                'latest_orders' => $latestOrders,
            ],
            'customers' => [
                'total_customers' => $totalCustomers,
                'new_customers' => $newCustomers,
                'latest_customers' => $latestCustomers,
            ],
            'products' => [
                'total_products' => $totalProducts,
                'active_products' => $activeProducts,
                'low_stock_products' => $lowStockProducts,
            ],
            'reviews' => [
                'total_reviews' => $totalReviews,
                'pending_reviews' => $pendingReviews,
                'average_rating' => $averageRating,
            ],
            'coupons' => [
                'active_coupons' => $activeCoupons,
            ],
        ]);
    }
}
