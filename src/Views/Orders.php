<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mes Commandes - ElectroMo</title>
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
        <div class="flex items-center space-x-4">
            <a href="/home/catalogue" class="text-slate-600 hover:text-orange-600 transition">Catalogue</a>
            <a href="/cart" class="text-slate-600 hover:text-orange-600 transition">Panier</a>
        </div>
    </div>
</nav>

<main class="container mx-auto px-6 py-12">
    <h1 class="text-4xl font-black text-slate-900 mb-8">Mes Commandes</h1>

    <?php if (isset($_GET['success'])): ?>
        <div class="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 flex items-center rounded-xl">
            <i class="fa-solid fa-circle-check mr-3"></i>
            <p class="text-sm font-medium"><?= htmlspecialchars($_GET['success']) ?></p>
        </div>
    <?php endif; ?>

    <?php if (empty($orders)): ?>
        <div class="bg-white rounded-3xl shadow-lg p-12 text-center">
            <i class="fa-solid fa-box-open text-6xl text-slate-300 mb-4"></i>
            <h2 class="text-2xl font-bold text-slate-800 mb-2">Aucune commande</h2>
            <p class="text-slate-500 mb-6">Vous n'avez pas encore passé de commande</p>
            <a href="/home/catalogue" class="inline-block bg-orange-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 transition">
                Voir le catalogue
            </a>
        </div>
    <?php else: ?>
        <div class="space-y-4">
            <?php foreach ($orders as $order): ?>
                <div class="bg-white rounded-2xl shadow-lg p-6">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h3 class="text-lg font-bold text-slate-900">Commande #<?= $order['id'] ?></h3>
                            <p class="text-sm text-slate-500"><?= date('d/m/Y H:i', strtotime($order['date'])) ?></p>
                        </div>
                        <div class="text-right">
                            <span class="px-4 py-2 rounded-full text-xs font-bold uppercase
                                <?php 
                                switch($order['status']) {
                                    case 'pending': echo 'bg-yellow-100 text-yellow-700'; break;
                                    case 'paid': echo 'bg-blue-100 text-blue-700'; break;
                                    case 'shipped': echo 'bg-green-100 text-green-700'; break;
                                    case 'cancelled': echo 'bg-red-100 text-red-700'; break;
                                    default: echo 'bg-slate-100 text-slate-700';
                                }
                                ?>">
                                <?php 
                                $statusLabels = [
                                    'pending' => 'En attente',
                                    'paid' => 'Payée',
                                    'shipped' => 'Expédiée',
                                    'cancelled' => 'Annulée'
                                ];
                                echo $statusLabels[$order['status']] ?? $order['status'];
                                ?>
                            </span>
                            <p class="text-xl font-black text-orange-600 mt-2"><?= number_format($order['total'], 2) ?> €</p>
                        </div>
                    </div>
                    <div class="border-t border-slate-100 pt-4">
                        <p class="text-sm text-slate-600">
                            <i class="fa-solid fa-box mr-2"></i>
                            <?= $order['item_count'] ?> article(s)
                        </p>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</main>

</body>
</html>
