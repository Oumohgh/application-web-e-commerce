<?php

session_start();

require_once __DIR__ . '/../vendor/autoload.php';

use App\Core\Router;

$router = new Router();

$router->add('GET', '/', [\App\Controller\HomeController::class, 'catalogue']);
$router->add('GET', '/home/catalogue', [\App\Controller\HomeController::class, 'catalogue']);
$router->add('GET', '/auth/login', [\App\Controller\AuthController::class, 'renderLogin']);
$router->add('POST', '/auth/login', [\App\Controller\AuthController::class, 'login']);
$router->add('GET', '/auth/signup', [\App\Controller\AuthController::class, 'renderSignUp']);
$router->add('POST', '/auth/signup', [\App\Controller\AuthController::class, 'signUp']);
$router->add('GET', '/auth/logout', [\App\Controller\AuthController::class, 'logout']);

// routes dial cart
$router->add('GET', '/cart', [\App\Controller\CartController::class, 'show']);
$router->add('POST', '/cart/add', [\App\Controller\CartController::class, 'add']);
$router->add('POST', '/cart/update', [\App\Controller\CartController::class, 'update']);
$router->add('POST', '/cart/remove', [\App\Controller\CartController::class, 'remove']);
$router->add('POST', '/cart/clear', [\App\Controller\CartController::class, 'clear']);

//Routes dial orders(client)
$router->add('GET', '/orders', [\App\Controller\OrderController::class, 'list']);
$router->add('POST', '/orders/create', [\App\Controller\OrderController::class, 'create']);

// Routes dial Admin
$router->add('GET', '/admin/dashboard', [\App\Controller\AdminController::class, 'dashboard']);
$router->add('GET', '/admin/products', [\App\Controller\AdminController::class, 'listProducts']);
$router->add('GET', '/admin/products/add', [\App\Controller\AdminController::class, 'addProduct']);
$router->add('POST', '/admin/products/add', [\App\Controller\AdminController::class, 'createProduct']);
$router->add('POST', '/admin/products/delete/{id}', [\App\Controller\AdminController::class, 'deleteProduct']);
$router->add('GET', '/admin/categories', [\App\Controller\AdminController::class, 'categories']);
$router->add('POST', '/admin/categories', [\App\Controller\AdminController::class, 'createCategory']);
$router->add('GET', '/admin/users', [\App\Controller\AdminController::class, 'getUsers']);


$router->dispatch($_SERVER['REQUEST_URI'], $_SERVER['REQUEST_METHOD']);
