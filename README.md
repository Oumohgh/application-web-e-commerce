ElectroMo - Application Web E-commerce

Description du projet:

ElectroMo est une application de e-commerce web dediee a la vente de produits electroniques tels que les ordinateurs, smartphones, accessoires et composants.

Ce projet a ete développe dans le cadre d’une mission academique pour pratiquer PHP OOP, architecture MVC, routage.

L’application permet aux visiteurs de parcourir les produits, aux clients de gerer un panier et passer des commandes, et aux administrateurs de gerer l’ensemble du systeme.

 
  Project Objectives:

Apply MVC architecture correctly

Use Object-Oriented Programming (OOP) in PHP

Implement secure authentication (hashed passwords)

Manage a session-based shopping cart

Create a clean routing system

Deploy the application using Docker

Produce clear technical documentation

 
 Architecture:

The project follows a strict MVC structure:

Controllers: handle HTTP requests

Services: contain business logic and database access

Models: represent application entities

Views: display HTML/CSS 

Core: Router, Database (Singleton)

All requests are redirected to index.php, which acts as a Front Controller and initializes the router.

User Roles:
Visitor

View product catalog

View product details

Filter products by category

Register

Login

Client

Add products to cart (stored in session)

Modify or remove products from cart

Place orders

View order history

Logout

Administrator

Manage products (CRUD)

Manage categories

Manage users (roles, activation)

View all orders and order details

 Shopping Cart

The cart is stored only in PHP sessions

No cart data is saved in the database

The cart is cleared after order validation

Accessible only to authenticated clients

 Security

Passwords are hashed using password_hash()

Login uses password_verify()

Sessions are used for authentication

Routes are protected based on user roles
 
Database:

MySQL relational database

PDO for database access

Database connection implemented using the Singleton pattern

Entities  using PDO::FETCH_CLASS
