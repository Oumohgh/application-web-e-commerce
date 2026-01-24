<?php

namespace App\Controller;

use App\Service\CartService;
use App\Service\ProductService;

class CartController {
    private CartService $cartService;
    private ProductService $productService;

    public function __construct() {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $this->checkClientAccess();
        $this->cartService = new CartService();
        $this->productService = new ProductService();
    }

    private function checkClientAccess(): void {
        if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'client') {
            header('Location: /auth/login');
            exit();
        }
    }

    public function show(): void {
        $cartItems = $this->cartService->getCartItems();
        $total = $this->cartService->getTotal();
        require_once __DIR__ . '/../View/Cart.php';
    }

    public function add(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /home/catalogue');
            exit();
        }

        $productId = (int) ($_POST['product_id'] ?? 0);
        $quantity = (int) ($_POST['quantity'] ?? 1);

        if ($productId <= 0) {
            header('Location: /home/catalogue?error=' . urlencode('Produit invalide'));
            exit();
        }

        $product = $this->productService->getProductById($productId);
        if (!$product) {
            header('Location: /home/catalogue?error=' . urlencode('Produit introuvable'));
            exit();
        }

        if ($this->cartService->add($productId, $quantity)) {
            header('Location: /cart?success=' . urlencode('Produit ajouté au panier'));
        } else {
            header('Location: /home/catalogue?error=' . urlencode('Erreur lors de l\'ajout'));
        }
        exit();
    }

    public function update(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /cart');
            exit();
        }

        $productId = $_POST['product_id'] ;
        $quantity = $_POST['quantity'] ;

        $this->cartService->update($productId, $quantity);
        header('Location: /cart');
        exit();
    }

    public function remove(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /cart');
            exit();
        }

        $productId = $_POST['product_id'] ;
        $this->cartService->remove($productId);
        header('Location: /cart?success=' . urlencode('Produit retire du panier'));
        exit();
    }

    public function clear(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /cart');
            exit();
        }

        $this->cartService->clear();
        header('Location: /cart?success=' . urlencode('Panier vide'));
        exit();
    }
}
