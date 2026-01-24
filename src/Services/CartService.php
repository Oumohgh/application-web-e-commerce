<?php

namespace App\Service;

class CartService {
    
    public function __construct() {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        if (!isset($_SESSION['cart'])) {
            $_SESSION['cart'] = [];
        }
    }

    public function add(int $productId, int $quantity = 1): bool {


        if (isset($_SESSION['cart'][$productId])) {
            $_SESSION['cart'][$productId] += $quantity;
        } else {
            $_SESSION['cart'][$productId] = $quantity;
        }

        return true;
    }

    public function update(int $productId, int $quantity): bool {
        if ($quantity <= 0) {
            $this->remove($productId);
            return true;
        }

        if (isset($_SESSION['cart'][$productId])) {
            $_SESSION['cart'][$productId] = $quantity;
            return true;
        }

        return false;
    }

    public function remove(int $productId): bool {
        if (isset($_SESSION['cart'][$productId])) {
            unset($_SESSION['cart'][$productId]);
            return true;
        }

        return false;
    }

    public function clear(): void {
        $_SESSION['cart'] = [];
    }

    public function getCart(): array {
        return $_SESSION['cart'] ?? [];
    }

    public function getCartItems(): array {
        $cart = $this->getCart();
        if (empty($cart)) {
            return [];
        }

        $productService = new \App\Service\ProductService();
        $items = [];

        foreach ($cart as $productId => $quantity) {
            $product = $productService->getProductById($productId);
            if ($product) {
                $items[] = [
                    'product' => $product,
                    'quantity' => $quantity,
                    'total' => $product->getPrice() * $quantity //taman *ch7al mn produits
                ];
            }
        }

        return $items;
    }

    public function getTotal(): float {
        $items = $this->getCartItems();
        $total = 0;

        foreach ($items as $item) {
            $total += $item['total'];
        }

        return $total;
    }

    public function getItemCount(): int {
        return array_sum($this->getCart());
    }

    public function isEmpty(): bool {
        return empty($_SESSION['cart']);
    }
}
