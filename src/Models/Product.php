<?php

namespace App\Model;

class Product {
    public ?int $id = null;
    public string $name = '';
    public int $stock = 0;
    public int $categoryId = 0;
    public float $price = 0;
    public ?string $categoryName = null;

    public function getId(): ?int {
        return $this->id;
    }

    public function getName(): string {
        return $this->name;
    }

    public function getStock(): int {
        return $this->stock;
    }

    public function getCategoryId(): int {
        return $this->categoryId;
    }

    public function getPrice(): float {
        return $this->price;
    }

    public function getCategoryName(): ?string {
        return $this->categoryName;
    }
}
