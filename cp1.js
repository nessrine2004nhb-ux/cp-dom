// On récupère le conteneur du panier et les éléments d'affichage
const cartItems = document.getElementById('cartItems');
const totalPriceEl = document.getElementById('totalPrice');
const emptyMessage = document.getElementById('emptyMessage');

// ---- 1. Fonction pour recalculer et afficher le prix total ----
function updateTotal() {
  let total = 0;

  // On parcourt chaque article encore présent dans le panier
  document.querySelectorAll('.cart-item').forEach(item => {
    const unitPrice = parseFloat(item.dataset.price);
    const qty = parseInt(item.querySelector('.qty-value').textContent, 10);
    const itemTotal = unitPrice * qty;

    // On met à jour le prix affiché pour cet article
    item.querySelector('.item-price').textContent = itemTotal.toFixed(2) + ' €';

    total += itemTotal;
  });

  totalPriceEl.textContent = total.toFixed(2) + ' €';

  // Affiche le message "panier vide" si plus aucun article
  const remaining = document.querySelectorAll('.cart-item').length;
  emptyMessage.style.display = remaining === 0 ? 'block' : 'none';
}

// ---- 2. Gestion des clics via délégation d'événements ----
// On écoute les clics sur le conteneur plutôt que sur chaque bouton individuellement,
// ce qui fonctionne même si des articles sont supprimés dynamiquement.
cartItems.addEventListener('click', (e) => {
  const target = e.target;
  const item = target.closest('.cart-item');
  if (!item) return;

  // -- Bouton "+" : augmente la quantité --
  if (target.classList.contains('plus')) {
    const qtyEl = item.querySelector('.qty-value');
    qtyEl.textContent = parseInt(qtyEl.textContent, 10) + 1;
    updateTotal();
  }

  // -- Bouton "-" : diminue la quantité (minimum 1) --
  if (target.classList.contains('minus')) {
    const qtyEl = item.querySelector('.qty-value');
    let qty = parseInt(qtyEl.textContent, 10);
    if (qty > 1) {
      qty -= 1;
      qtyEl.textContent = qty;
      updateTotal();
    }
  }

  // -- Bouton like (cœur) : bascule la classe "liked" pour changer la couleur --
  if (target.classList.contains('like-btn')) {
    target.classList.toggle('liked');
  }

  // -- Bouton supprimer : retire l'article du DOM --
  if (target.classList.contains('delete-btn')) {
    item.remove();
    updateTotal();
  }
});

// ---- 3. Calcul initial du total au chargement de la page ----
updateTotal();