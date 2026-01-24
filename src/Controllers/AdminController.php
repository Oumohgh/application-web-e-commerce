<?php

namespace App\Controller;

use App\Service\ProductService;
use App\Service\CategoryService;
use App\Service\AuthService;
use App\Service\CartService;

class AdminController{
private ProductService $productService;
    private CategoryService $categoryService;
    private AuthService $authService;

    public function __construct() {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        $this->checkAdminAccess();
        $this->productService = new ProductService();
        $this->categoryService = new CategoryService();
        $this->authService = new AuthService();
    }
     private function checkAdminAccess(): void {
        if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
            header('Location: /auth/login');
            exit();
        }
    }

     public function dashboard(): void {
        $productCount = $this->productService->getProductCount();
        $products = $this->productService->getAllProducts();
        $totalUsers = $this->authService->getUserCount();

        require_once __DIR__ . '/../View/Admin/AdminDashbord.php';
    }
    public function listProducts(): void {
        $products = $this->productService->getAllProducts();
        require_once __DIR__ . '/../View/Admin/AdminDashbord.php';
    }

     public function addProduct(): void {
        $categories = $this->categoryService->getAllCategories();
        require_once __DIR__ . '/../View/AddProduct.php';
    }

    public function createProduct(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /admin/products/add');
            exit();
        }

        $name = $_POST['name'] ?? '';
        $price = (float) ($_POST['price'] ?? 0);
        $stock = (int) ($_POST['stock'] ?? 0);
        $categoryId = (int) ($_POST['categoryId'] ?? 0);

        if ($this->productService->createProduct($name, $price, $stock, $categoryId)) {
            header('Location: /admin/dashboard');
        } else {
            header('Location: /admin/products/add?error=' . urlencode('Erreur lors de la création du produit'));
        }
        exit();
    }

    
    public function deleteProduct(int $id): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /admin/dashboard');
            exit();
        }
        
        if ($this->productService->deleteProduct($id)) {
            header('Location: /admin/dashboard?success=' . urlencode('Produit supprimé'));
        } else {
            header('Location: /admin/dashboard?error=' . urlencode('Erreur lors de la suppression'));
        }
        exit();
    }

        public function categories(): void {
        $categories = $this->categoryService->getAllCategories();
        require_once __DIR__ . '/../View/Admin/GestionCategories.php';
    }

      public function createCategory(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /admin/categories');
            exit();
        }

        $name = $_POST['categoryName'] ?? '';

        if ($this->categoryService->createCategory($name)) {
            header('Location: /admin/categories?success=' . urlencode('Catégorie créée'));
        } else {
            header('Location: /admin/categories?error=' . urlencode('Erreur lors de la création'));
        }
        exit();
    }


    public function getUsers(): void {
        $users = $this->authService->getAllUsers();
        require_once __DIR__ . '/../View/Admin/GestionUsers.php';
    }


}