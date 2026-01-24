<?php

namespace App\Model;

use App\Model\User;


class Administrator extends User {
    public function __construct(){
        $this->role = 'admin';
    }
}