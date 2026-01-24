<?php

namespace App\Service;

use App\Core\Database;
use PDO;

class OrderService {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function createOrder(int $userId, array $cartItems): ?int {
        if (empty($cartItems)) {
            return null;
        }

     
        $total = 0.0;
        foreach ($cartItems as $item) {
            $total += $item['subtotal'];
        }

        try {
            $this->db->beginTransaction();

           
            $query = 'INSERT INTO commandes (user_id, total, status) 
                      VALUES (:user_id, :total, "pending")';
            $stmt = $this->db->prepare($query);
            $stmt->execute([
                'user_id' => $userId,
                'total' => $total
            ]);

            $orderId = (int) $this->db->lastInsertId();

            // order creee + modife stock
            $productService = new ProductService();
            
            foreach ($cartItems as $item) {
                $product = $item['product'];
                $quantity = $item['quantity'];

             
                if (!$productService->updateStock($product->getId(), $quantity)) {
                    throw new \Exception("Insuffic stock for product {$product->getId()}");
                }

                
                $itemQuery = 'INSERT INTO commande_items (commande_id, product_id, quantity, price) 
                              VALUES (:commande_id, :product_id, :quantity, :price)';
                $itemStmt = $this->db->prepare($itemQuery);
                $itemStmt->execute([
                    'commande_id' => $orderId,
                    'product_id' => $product->getId(),
                    'quantity' => $quantity,
                    'price' => $product->getPrice()
                ]);
            }

            $this->db->commit();
            return $orderId;

        } catch (\Exception $e) {
            $this->db->rollBack();
            return null;
        }
    }

    public function getUserOrders(int $userId): array {
        $query = 'SELECT c.*, 
                         COUNT(ci.id) as item_count
                  FROM commandes c
                  LEFT JOIN commande_items ci ON c.id = ci.commande_id
                  WHERE c.user_id = :user_id
                  GROUP BY c.id
                  ORDER BY c.date DESC';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['user_id' => $userId]);
        
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getOrderDetails(int $orderId): ?array {
        $query = 'SELECT c.*, u.Firstname, u.Lastname, u.email
                  FROM commandes c
                  JOIN users u ON c.user_id = u.id
                  WHERE c.id = :order_id LIMIT 1';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['order_id' => $orderId]);
        
        $order = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$order) {
            return null;
        }

        
        $itemsQuery = 'SELECT ci.*, p.nom as product_name
                       FROM commande_items ci
                       JOIN produits p ON ci.product_id = p.id
                       WHERE ci.commande_id = :order_id';
        $itemsStmt = $this->db->prepare($itemsQuery);
        $itemsStmt->execute(['order_id' => $orderId]);
        $order['items'] = $itemsStmt->fetchAll(PDO::FETCH_ASSOC);

        return $order;
    }

    public function getAllOrders(): array {
        $query = 'SELECT c.*, u.Firstname, u.Lastname, u.email,
                         COUNT(ci.id) as item_count
                  FROM commandes c
                  JOIN users u ON c.user_id = u.id
                  LEFT JOIN commande_items ci ON c.id = ci.commande_id
                  GROUP BY c.id
                  ORDER BY c.date DESC';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
