<?php

namespace App\Model;

class Category {
    public ?int $id = null;
    public string $name = '';

    public function getId(): ?int {
        return $this->id;
    }

    public function getName(): string {
        return $this->name;
    }
}
