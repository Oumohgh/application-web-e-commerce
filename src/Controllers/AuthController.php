<?php

namespace App\Controller;

use App\Service\AuthService;
use App\Service\ProductService;
use App\Service\CategoryService;

class AuthController {
    private AuthService $authService;

    public function __construct() {
        $this->authService = new AuthService();
    }

    // public function renderLogin(): void {
    //     $error = $_GET['error'] ?? null;
    //     require_once __DIR__ . '/../View/Login.php';
    // }

    public function login(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /auth/login');
            exit();
        }

        $email = $_POST['email'] ?? '';
        $password = $_POST['password'] ?? '';

        $user = $this->authService->login($email, $password);

        if (!$user) {
            header('Location: /auth/login?error=' . urlencode('Email ou mot de passe invalide'));
            exit();
        }

        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $_SESSION['user'] = [
            'id' => $user->id,
            'firstName' => $user->firstName,
            'lastName' => $user->lastName,
            'email' => $user->email,
            'role' => $user->role
        ];

        if ($user->role === 'admin') {
            header('Location: /admin/dashboard');
        } else {
            header('Location: /home/catalogue');
        }
        exit();
    }

    // public function renderSignUp(): void {
    //     require_once __DIR__ . '/../View/signUp.php';
    // }

    public function signUp(): void {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            header('Location: /auth/signup');
            exit();
        }

        $firstName = $_POST['firstName'] ?? '';
        $lastName = $_POST['lastName'] ?? '';
        $email = $_POST['email'] ?? '';
        $password = $_POST['password'] ?? '';

        if ($this->authService->register($firstName, $lastName, $email, $password)) {
            header('Location: /auth/login?success=' . urlencode('Compte cree avec succes'));
        } else {
            header('Location: /auth/signup?error=' . urlencode('Erreur lors de la creation du compte'));
        }
        exit();
    }

    public function logout(): void {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        session_destroy();
        header('Location: /home/catalogue');
        exit();
    }
}
