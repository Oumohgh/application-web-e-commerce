<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Panier - ElectroMo</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
    </style>
</head>
<body class="bg-slate-50">

<nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
    <div class="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="/" class="text-2xl font-extrabold tracking-tighter text-slate-900">
            <span class="text-orange-600">Electro</span><span class="text-red-600">Mo</span>
        </a>
        <a href="/home/catalogue" class="text-slate-600 hover:text-orange-600 transition">
            <i class="fa-solid fa-arrow-left mr-2"></i> Retour au catalogue
        </a>
    </div>
</nav>

<main class="container mx-auto px-6 py-12">
    <h1 class="text-4xl font-black text-slate-900 mb-8">Mon Panier</h1>

    <?php if (isset($_GET['success'])): ?>
        <div class="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 flex items-center rounded-xl">
            <i class="fa-solid fa-circle-check mr-3"></i>
            <p class="text-sm font-medium"><?= htmlspecialchars($_GET['success']) ?></p>
        </div>
    <?php endif; ?>

    <?php if (isset($_GET['error'])): ?>
        <div class="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center rounded-xl">
            <i class="fa-solid fa-circle-exclamation mr-3"></i>
            <p class="text-sm font-medium"><?= htmlspecialchars($_GET['error']) ?></p>
        </div>
    <?php endif; ?>

    <?php if (empty($cartItems)): ?>
        <div class="bg-white rounded-3xl shadow-lg p-12 text-center">
            <i class="fa-solid fa-cart-shopping text-6xl text-slate-300 mb-4"></i>
            <h2 class="text-2xl font-bold text-slate-800 mb-2">Votre panier est vide</h2>
            <p class="text-slate-500 mb-6">Découvrez nos produits électroniques</p>
            <a href="/home/catalogue" class="inline-block bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 transition">
                Voir le catalogue
            </a>
        </div>
    <?php else: ?>
        <div class="grid md:grid-cols-3 gap-8">
            <div class="md:col-span-2 space-y-4">
                <?php foreach ($cartItems as $item): ?>
                    <div class="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-between">
                        <div class="flex items-center space-x-4 flex-1">
                            <div class="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                                <i class="fa-solid fa-microchip text-3xl text-slate-300"></i>
                            </div>
                            <div>
                                <h3 class="font-bold text-slate-900"><?= htmlspecialchars($item['product']->name) ?></h3>
                                <p class="text-sm text-slate-500"><?= htmlspecialchars($item['product']->categoryName ?? 'Tech') ?></p>
                                <p class="text-lg font-black text-orange-600 mt-1"><?= number_format($item['product']->price, 2) ?> €</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-4">
                            <form action="/cart/update" method="POST" class="flex items-center space-x-2">
                                <input type="hidden" name="product_id" value="<?= $item['product']->id ?>">
                                <input type="number" name="quantity" value="<?= $item['quantity'] ?>" min="1" max="<?= $item['product']->stock ?>"
                                    class="w-16 px-2 py-2 border border-slate-200 rounded-lg text-center">
                                <button type="submit" class="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-orange-100 hover:text-orange-600 transition">
                                    <i class="fa-solid fa-check"></i>
                                </button>
                            </form>
                            <form action="/cart/remove" method="POST" class="inline">
                                <input type="hidden" name="product_id" value="<?= $item['product']->id ?>">
                                <button type="submit" class="bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </form>
                        </div>
                        <div class="text-right ml-6">
                            <p class="text-xl font-black text-slate-900"><?= number_format($item['subtotal'], 2) ?> €</p>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>

            <div class="md:col-span-1">
                <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                    <h2 class="text-xl font-bold text-slate-900 mb-6">Résumé</h2>
                    <div class="space-y-4 mb-6">
                        <div class="flex justify-between text-slate-600">
                            <span>Sous-total</span>
                            <span><?= number_format($total, 2) ?> €</span>
                        </div>
                        <div class="flex justify-between text-slate-600">
                            <span>Livraison</span>
                            <span class="text-green-600 font-bold">Gratuite</span>
                        </div>
                        <div class="border-t border-slate-200 pt-4 flex justify-between">
                            <span class="font-bold text-slate-900">Total</span>
                            <span class="text-2xl font-black text-orange-600"><?= number_format($total, 2) ?> €</span>
                        </div>
                    </div>
                    <form action="/orders/create" method="POST">
                        <button type="submit" class="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-red-600 transition shadow-lg">
                            Passer la commande
                        </button>
                    </form>
                    <form action="/cart/clear" method="POST" class="mt-3">
                        <button type="submit" class="w-full bg-slate-100 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-200 transition">
                            Vider le panier
                        </button>
                    </form>
                </div>
            </div>
        </div>
    <?php endif; ?>
</main>

</body>
</html>
