<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework. You can also check out [Laravel Learn](https://laravel.com/learn), where you will be guided through building a modern Laravel application.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

- **[Vehikl](https://vehikl.com)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Redberry](https://redberry.international/laravel-development)**
- **[Active Logic](https://activelogic.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

# MotorDealerPro — Project Guide

## 🚗 About the Project

**MotorDealerPro** is a full-stack vehicle dealership/e-commerce platform built with **Laravel REST API** on the backend and **React + Vite** on the frontend.

The system includes customer authentication, products, categories, brands, shopping cart, wishlist, comparison, checkout, orders, reviews, admin dashboard, shipping zones, taxes, coupons, banners, sliders, and settings management.

---

## 🛠️ Technologies Used

### Backend

* Laravel
* PHP
* MySQL
* Laravel REST API
* Eloquent ORM
* Authentication & Authorization
* Repository Pattern
* Service Layer Architecture
* API Resources
* Form Requests
* Policies & Middleware

### Frontend

* React.js
* Vite
* JavaScript
* CSS
* React Router
* Context API / State Management

---

## 📁 Project Structure

```text
MotorDealerPro/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   ├── Requests/
│   │   └── Resources/
│   ├── Models/
│   ├── Notifications/
│   ├── Policies/
│   ├── Repositories/
│   ├── Services/
│   └── Providers/
│
├── database/
│   ├── factories/
│   ├── migrations/
│   └── seeders/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── contexts/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── store/
│       ├── styles/
│       └── utils/
│
├── routes/
│   ├── api.php
│   ├── web.php
│   └── console.php
│
├── resources/
├── public/
├── config/
└── composer.json
```

---

## ⚙️ Installation Guide

### 1. Clone the Repository

```bash
git clone https://github.com/dayyan-dev/MotorDealerPro.git
cd MotorDealerPro
```

### 2. Install Laravel Dependencies

```bash
composer install
```

### 3. Create Environment File

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 4. Generate Application Key

```bash
php artisan key:generate
```

### 5. Configure Database

Open `.env` and configure your database:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=motor_dealer
DB_USERNAME=root
DB_PASSWORD=
```

Create the database in MySQL/phpMyAdmin before running migrations.

### 6. Run Migrations

```bash
php artisan migrate
```

### 7. Seed Database

```bash
php artisan db:seed
```

Or:

```bash
php artisan migrate:fresh --seed
```

> ⚠️ `migrate:fresh --seed` deletes existing database tables, so use it only during development.

---

## ▶️ Run Laravel Backend

```bash
php artisan serve
```

Backend will normally run at:

```text
http://127.0.0.1:8000
```

---

## 🎨 Run React Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will provide the frontend development URL in the terminal.

---

## 🔗 Backend & Frontend

The React frontend communicates with the Laravel backend through REST APIs.

Main API route:

```text
/api
```

Examples of API modules include:

```text
Authentication
Products
Categories
Brands
Cart
Wishlist
Compare
Orders
Reviews
Addresses
Coupons
Shipping
Taxes
Admin
Settings
```

---

## 👤 Main Features

### Customer Features

* User Registration
* Login / Logout
* Password Reset
* Customer Profile
* Product Browsing
* Product Search
* Categories
* Brands
* Product Reviews
* Shopping Cart
* Wishlist
* Product Comparison
* Address Management
* Checkout
* Order Management
* Order Status
* Notifications

### Admin Features

* Admin Authentication
* Dashboard
* Product Management
* Category Management
* Brand Management
* Order Management
* Customer Management
* Review Management
* Coupon Management
* Banner Management
* Slider Management
* Shipping Zone Management
* Tax Management
* Website Settings

---

## 🗄️ Database

The application contains database tables for:

* Users
* Roles
* Permissions
* Products
* Product Images
* Product Variants
* Categories
* Brands
* Addresses
* Carts
* Orders
* Order Items
* Reviews
* Wishlists
* Comparisons
* Coupons
* Shipping Zones
* Shipping Rates
* Taxes
* Banners
* Sliders
* Notifications
* Settings

---

## 🔐 Environment Variables

Never upload your real `.env` file to GitHub.

The project should use:

```text
.env
```

for local/private configuration.

The repository contains:

```text
.env.example
```

as a template.

---

## 📦 Useful Commands

### Laravel

```bash
php artisan serve
php artisan migrate
php artisan db:seed
php artisan migrate:fresh --seed
php artisan route:list
php artisan cache:clear
php artisan config:clear
php artisan optimize:clear
```

### React

```bash
cd frontend
npm install
npm run dev
npm run build
```

### Git

```bash
git add .
git commit -m "Update project"
git push
```

---

## 🚀 Production Build

### Frontend

```bash
cd frontend
npm install
npm run build
```

### Laravel

```bash
composer install --no-dev --optimize-autoloader
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Make sure production `.env` contains the correct database, application URL, mail, storage, and API configuration.

---

## 📌 Development Notes

Before starting development:

1. Pull the latest changes.
2. Install dependencies if required.
3. Configure `.env`.
4. Make sure the database is running.
5. Run Laravel backend.
6. Run React frontend.
7. Test API endpoints before modifying related frontend functionality.

For future updates:

```bash
git pull origin main
```

After making changes:

```bash
git add .
git commit -m "Describe your changes"
git push
```

---

## 👨‍💻 Developer

**Dayyan Asif**

GitHub Repository:

https://github.com/dayyan-dev/MotorDealerPro


If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
