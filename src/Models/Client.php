<?php

namespace App\Model;

use App\Model\User;

class Client extends User {
    public function __construct() {
        $this->role = 'client';
    }
}
