<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - ElectroMo</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
    </style>
</head>
<body class="bg-slate-50">

    <div class="min-h-screen flex">
        <aside class="w-72 bg-slate-900 text-white hidden lg:flex flex-col sticky top-0 h-screen">
            <div class="p-8">
                <a href="/" class="text-2xl font-black tracking-tighter">
                    <span class="text-orange-600">Electro</span><span class="text-red-600">Mo</span>
                </a>
                <p class="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Administration Panel</p>
            </div>
            
            <nav class="flex-1 px-6 space-y-2">
                <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4 ml-2">Menu Principal</p>
                
                <a href="/admin/dashboard" class="flex items-center space-x-3 bg-orange-600 text-white p-4 rounded-2xl transition shadow-lg shadow-orange-900/20">
                    <i class="fa-solid fa-chart-pie text-lg"></i>
                    <span class="font-bold">Tableau de bord</span>
                </a>
                
                <a href="/admin/products/add" class="flex items-center space-x-3 text-slate-400 hover:bg-slate-800 hover:text-white p-4 rounded-2xl transition group">
                    <i class="fa-solid fa-box text-lg group-hover:text-orange-400"></i>
                    <span>Gestion Produits</span>
                </a>
                
                <a href="/admin/categories" class="flex items-center space-x-3 text-slate-400 hover:bg-slate-800 hover:text-white p-4 rounded-2xl transition group">
                    <i class="fa-solid fa-layer-group text-lg group-hover:text-orange-400"></i>
                    <span>Catégories</span>
                </a>
                
                <a href="/admin/users" class="flex items-center space-x-3 text-slate-400 hover:bg-slate-800 hover:text-white p-4 rounded-2xl transition group">
                    <i class="fa-solid fa-users-gear text-lg group-hover:text-orange-400"></i>
                    <span>Utilisateurs</span>
                </a>
            </nav>

            <div class="p-6 border-t border-slate-800">
                <a href="/auth/logout" class="flex items-center space-x-3 text-red-400 hover:bg-red-500/10 p-4 rounded-2xl transition font-bold">
                    <i class="fa-solid fa-power-off"></i>
                    <span>Déconnexion</span>
                </a>
            </div>
        </aside>

        <div class="flex-1 flex flex-col">
            
            <header class="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
                <div>
                    <h2 class="text-xl font-extrabold text-slate-800">Vue d'ensemble</h2>
                    <p class="text-xs text-slate-400 font-medium">Bienvenue, <?= htmlspecialchars($_SESSION['user']['firstName'] ?? 'Administrateur') ?></p>
                </div>
                
                <div class="flex items-center space-x-6">
                    <a href="/home/catalogue" class="text-slate-400 hover:text-orange-600 transition">
                        <i class="fa-solid fa-store text-xl"></i>
                    </a>
                </div>
            </header>

            <main class="p-8">
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div class="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-all">
                        <div class="flex justify-between items-start">
                            <div>
                                <p class="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Produits</p>
                                <h3 class="text-3xl font-black text-slate-900 mt-2"><?= $productCount ?></h3>
                                <p class="text-emerald-500 text-xs font-bold mt-2"><i class="fa-solid fa-arrow-up"></i> En stock</p>
                            </div>
                            <div class="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
                                <i class="fa-solid fa-box-open text-xl"></i>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 group hover:shadow-xl transition-all">
                        <div class="flex justify-between items-start">
                            <div>
                                <p class="text-slate-500 text-xs font-bold uppercase tracking-widest">Utilisateurs</p>
                                <h3 class="text-3xl font-black text-slate-900 mt-2"><?= $totalUsers ?></h3>
                                <p class="text-slate-400 text-xs font-bold mt-2">Inscriptions actives</p>
                            </div>
                            <div class="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                                <i class="fa-solid fa-users text-xl"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                    <div class="p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 class="text-xl font-extrabold text-slate-900">Derniers Produits</h3>
                            <p class="text-sm text-slate-400">Gérez votre inventaire en temps réel.</p>
                        </div>
                        <a href="/admin/products/add" class="bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-red-600 transition-all shadow-lg flex items-center justify-center">
                            <i class="fa-solid fa-plus mr-2"></i> Ajouter un produit
                        </a>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-left">
                            <thead class="bg-slate-50/50">
                                <tr class="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-black">
                                    <th class="px-8 py-5">Produit</th>
                                    <th class="px-8 py-5">Catégorie</th>
                                    <th class="px-8 py-5">Prix</th>
                                    <th class="px-8 py-5">Stock</th>
                                    <th class="px-8 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100">
                                <?php if (!empty($products)): ?>
                                    <?php foreach($products as $product): ?>
                                    <tr class="group hover:bg-slate-50/80 transition-all">
                                        <td class="px-8 py-5">
                                            <span class="font-bold text-slate-700"><?= htmlspecialchars($product->name) ?></span>
                                        </td>
                                        <td class="px-8 py-5">
                                            <span class="px-3 py-1 bg-orange-50 text-orange-600 text-[10px] font-black rounded-full uppercase">
                                                <?= htmlspecialchars($product->categoryName ?? 'N/A') ?>
                                            </span>
                                        </td>
                                        <td class="px-8 py-5 font-black text-slate-900"><?= number_format($product->price, 2) ?> €</td>
                                        <td class="px-8 py-5">
                                            <span class="text-sm font-bold text-slate-700"><?= $product->stock ?></span>
                                        </td>
                                        <td class="px-8 py-5 text-right">
                                            <div class="flex justify-end space-x-2">
                                                <form action="/admin/products/delete/<?= $product->id ?>" method="POST" class="inline" onsubmit="return confirm('Êtes-vous sûr de vouloir supprimer ce produit ?');">
                                                    <input type="hidden" name="_method" value="DELETE">
                                                    <button type="submit" title="Supprimer" class="w-9 h-9 flex items-center justify-center bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition">
                                                        <i class="fa-solid fa-trash-can text-xs"></i>
                                                    </button>
                                                </form>
                                            </div>
                                        </td>
                                    </tr>
                                    <?php endforeach; ?>
                                <?php else: ?>
                                    <tr>
                                        <td colspan="5" class="px-8 py-20 text-center text-slate-400 font-medium">
                                            <i class="fa-solid fa-inbox text-4xl mb-4 block"></i>
                                            Aucun produit trouvé dans l'inventaire.
                                        </td>
                                    </tr>
                                <?php endif; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    </div>

</body>
</html>
