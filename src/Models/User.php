<?php

namespace App\Model;

class User {
    public ?int $id = null;
    public string $firstName = '';
    public string $lastName = '';
    public string $email = '';
    public string $password = '';
    public string $role = 'client';
    public ?string $createdAt = null;

    public function getId(): ?int {
        return $this->id;
    }

    public function getFirstName(): string {
        return $this->firstName;
    }

    public function getLastName(): string {
        return $this->lastName;
    }

    public function getEmail(): string {
        return $this->email;
    }

    public function getPassword(): string {
        return $this->password;
    }

    public function getRole(): string {
        return $this->role;
    }

    public function getCreatedAt(): ?string {
        return $this->createdAt;
    }

    public function getFullName(): string {
        return $this->firstName . ' ' . $this->lastName;
    }
}
