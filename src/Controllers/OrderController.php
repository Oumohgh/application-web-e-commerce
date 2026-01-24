<?php

namespace App\Controller;

use App\Service\OrderService;
use App\Service\CartService;

class OrderController {
    private OrderService $orderService;
    private CartService $cartService;

    public function __construct() {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $this->checkClientAccess();
        $this->orderService = new OrderService();
        $this->cartService = new CartService();
    }

    private function checkClientAccess(): void {
        if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'client') {
            header('Location: /auth/login');
            exit();
        }
    }

    public function list(): void {
        $userId = $_SESSION['user']['id'];
        $orders = $this->orderService->getUserOrders($userId);
        require_once __DIR__ . '/../View/Orders.php';
    }

    public function create(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /cart');
            exit();
        }

        if ($this->cartService->isEmpty()) {
            header('Location: /cart?error=' . urlencode('Le panier est vide'));
            exit();
        }

        $userId = $_SESSION['user']['id'];
        $cartItems = $this->cartService->getCartItems();

        $orderId = $this->orderService->createOrder($userId, $cartItems);

        if ($orderId) {
            $this->cartService->clear();
            header('Location: /orders?success=' . urlencode('Commande creee avec succes'));
        } else {
            header('Location: /cart?error=' . urlencode('Erreur de  la creation de la commande'));
        }
        exit();
    }
}
