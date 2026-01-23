<?php

namespace App\controllers;

use App\core\Application;
use App\core\Controler;

class UserController extends  Controler
{
    public function __construct()
    {
     
            Application::$app->response->redirect('/home');
        
    }

    public function dashboard()
    {
        return $this->render('user/dashboard', []);
    }


}