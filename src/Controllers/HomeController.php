<?php

namespace App\Controller;

use App\Service\ProductService;

class HomeController {
    private ProductService $productService;

    public function __construct() {
        $this->productService = new ProductService();
    }

    public function catalogue(): void {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $products = $this->productService->getAllProducts();
        require_once __DIR__ . '/../View/Home.php';
    }
}