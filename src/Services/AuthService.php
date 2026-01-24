<?php

namespace App\Service;

use App\Core\Database;
use App\Model\User;
use PDO;

class AuthService {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function register(string $firstName, string $lastName, string $email, string $password): bool {
       
        if (empty($firstName) || empty($lastName) || empty($email) || empty($password)) {
            return false;
        }

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return false;
        }

        if (strlen($password) < 6) {
            return false;
        }

        if ($this->emailExists($email)) {
            return false;
        }

      
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

      
        $query = 'INSERT INTO users (Firstname, Lastname, email, password, role) 
                  VALUES (:firstName, :lastName, :email, :password, "client")';
        $stmt = $this->db->prepare($query);
        
        return $stmt->execute([
            'firstName' => htmlspecialchars(trim($firstName)),
            'lastName' => htmlspecialchars(trim($lastName)),
            'email' => filter_var($email, FILTER_SANITIZE_EMAIL),
            'password' => $hashedPassword
        ]);
    }

    public function login(string $email, string $password): ?User {
        $user = $this->findUserByEmail($email);

        if (!$user || !password_verify($password, $user->password)) {
            return null;
        }

        return $user;
    }

    public function findUserByEmail(string $email): ?User {
        $query = 'SELECT id, Firstname AS firstName, Lastname AS lastName, email, password, role, created_at AS createdAt
                  FROM users 
                  WHERE email = :email 
                  LIMIT 1';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['email' => filter_var($email, FILTER_SANITIZE_EMAIL)]);
        $stmt->setFetchMode(PDO::FETCH_CLASS, User::class);
        
        $user = $stmt->fetch();
        return $user ?: null;
    }

    public function findUserById(int $id): ?User {
        $query = 'SELECT id, Firstname AS firstName, Lastname AS lastName, email, password, role, created_at AS createdAt
                  FROM users 
                  WHERE id = :id 
                  LIMIT 1';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['id' => $id]);
        $stmt->setFetchMode(PDO::FETCH_CLASS, User::class);
        
        return $stmt->fetch() ?: null;
    }

    private function emailExists(string $email): bool {
        $query = 'SELECT COUNT(*) FROM users WHERE email = :email';
        $stmt = $this->db->prepare($query);
        $stmt->execute(['email' => filter_var($email, FILTER_SANITIZE_EMAIL)]);
        
        return $stmt->fetchColumn() >0;
    }

    public function getAllUsers(): array {
        $query = 'SELECT id, Firstname AS firstName, Lastname AS lastName, email, password, role, created_at AS createdAt
                  FROM users 
                  ORDER BY created_at DESC';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $stmt->setFetchMode(PDO::FETCH_CLASS, User::class);
        
        return $stmt->fetchAll();
    }

    public function getUserCount(): int {
        $query = 'SELECT COUNT(*) FROM users';
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        
        return (int) $stmt->fetchColumn();
    }
}
