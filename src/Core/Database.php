<?php

namespace App\Core;

use PDO;
use PDOException;

class Database {
    private static ?PDO $connection = null;

   
    public static function getConnection(): PDO {
      
        if (self::$connection === null) {
          
            $host = 'localhost';
            $dbname = 'ecommerce';
            $username = 'root';
            $password = '';

            try {
                self::$connection = new PDO(
                    "mysql:host={$host};dbname={$dbname};charset=utf8mb4",
                    $username,
                    $password,
                    [
                        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                        PDO::ATTR_EMULATE_PREPARES => false
                    ]
                );
            } catch (PDOException $e) {
                die("Erreur de connexion à la base de données: " . $e->getMessage());
            }
        }

       
        return self::$connection;
    }

   
    public static function dbConnect(): PDO {
        return self::getConnection();
    }
}
