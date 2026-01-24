<?php

namespace App\Service;

use App\Core\Database;
use App\Model\Category;
use PDO;

class CategoryService {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function getAllCategories(): array {
        $query = 'SELECT id, nom AS name FROM categories ORDER BY name ASC';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $stmt->setFetchMode(PDO::FETCH_CLASS, Category::class);
        
        return $stmt->fetchAll();
    }

    public function getCategoryById(int $id): ?Category {
        $query = 'SELECT id, nom AS name FROM categories WHERE id = :id LIMIT 1';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['id' => $id]);
        $stmt->setFetchMode(PDO::FETCH_CLASS, Category::class);
        
        return $stmt->fetch() ?: null;
    }

    public function createCategory(string $name): bool {
        if (empty($name)) {
            return false;
        }

        $query = 'INSERT INTO categories (nom) VALUES (:name)';
        $stmt = $this->db->prepare($query);
        
        return $stmt->execute([
            'name' => htmlspecialchars(trim($name))
        ]);
    }
}
