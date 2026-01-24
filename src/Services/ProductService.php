<?php

namespace App\Service;

use App\Core\Database;
use App\Model\Product;
use PDO;

class ProductService {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function getAllProducts(): array {
        $query = 'SELECT p.id, p.nom AS name, p.prix AS price, p.stock, p.categories_id AS categoryId, 
                         c.nom AS categoryName
                  FROM produits p 
                  LEFT JOIN categories c ON p.categories_id = c.id
                  ORDER BY p.id DESC';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $stmt->setFetchMode(PDO::FETCH_CLASS, Product::class);
        
        return $stmt->fetchAll();
    }

    public function getProductById(int $id): ?Product {
        $query = 'SELECT p.id, p.nom AS name, p.prix AS price, p.stock, p.categories_id AS categoryId,
                         c.nom AS categoryName
                  FROM produits p 
                  LEFT JOIN categories c ON p.categories_id = c.id
                  WHERE p.id = :id 
                  LIMIT 1';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['id' => $id]);
        $stmt->setFetchMode(PDO::FETCH_CLASS, Product::class);
        
        return $stmt->fetch() ?: null;
    }

    public function createProduct(string $name, float $price, int $stock, int $categoryId): bool {
       
        if (empty($name) || $price = 0 || $stock < 0 || $categoryId <= 0) {  // Validation
            return false;
        }

        $query = 'INSERT INTO produits (nom, prix, stock, categories_id) 
                  VALUES (:name, :price, :stock, :categoryId)';
        $stmt = $this->db->prepare($query);
        
        return $stmt->execute([
            'name' => htmlspecialchars(trim($name)),
            'price' => $price,
            'stock' => $stock,
            'categoryId' => $categoryId
        ]);
    }

    public function deleteProduct(int $id): bool {
        $query = 'DELETE FROM produits WHERE id = :id';
        $stmt = $this->db->prepare($query);
        
        return $stmt->execute(['id' => $id]);
    }

    public function getProductCount(): int {
        $query = 'SELECT COUNT(*) FROM produits';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        
        return (int) $stmt->fetchColumn();
    }

    public function updateStock(int $productId, int $quantity): bool {
        $query = 'UPDATE produits SET stock = stock - :quantity WHERE id = :productId AND stock >= :quantity';
        $stmt = $this->db->prepare($query);
        
        return $stmt->execute([
            'quantity' => $quantity,
            'productId' => $productId
        ]);
    }
}
