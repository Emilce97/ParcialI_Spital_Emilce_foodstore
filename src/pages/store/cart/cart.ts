import type { CartItem } from "../../../types/product";

// ── Referencias al DOM ──────────────────────────────────────
const cartItems = document.getElementById("cartItems")!;
const cartTotal = document.getElementById("cartTotal")!;
const clearCartBtn = document.getElementById("clearCart") as HTMLButtonElement;

// ── Carrito ──────────────────────────────────────────────────
const getCart = (): CartItem[] => {
  const raw = localStorage.getItem("cart");
  return raw ? JSON.parse(raw) : [];
};

const saveCart = (cart: CartItem[]): void => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const calculateTotal = (cart: CartItem[]): number => {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};

// ── Render ───────────────────────────────────────────────────
const renderCart = (): void => {
  const cart = getCart();

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Tu carrito está vacío.</p>";
    cartTotal.innerHTML = "";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.product.image}" alt="${item.product.name}">
        <span><strong>${item.product.name}</strong></span>
        <span>$${item.product.price} c/u</span>
        <div class="quantity-controls">
          <button onclick="decreaseItem(${item.product.id})">➖</button>
          <span>${item.quantity}</span>
          <button onclick="increaseItem(${item.product.id})">➕</button>
        </div>
        <span>Subtotal: $${item.product.price * item.quantity}</span>
        <button onclick="removeItem(${item.product.id})">❌ Quitar</button>
      </div>
    `
    )
    .join("");

  cartTotal.innerHTML = `<h3>Total: $${calculateTotal(cart)}</h3>`;
};

// ── Aumentar cantidad ─────────────────────────────────────────
(window as any).increaseItem = (id: number): void => {
  const cart = getCart();
  const item = cart.find((i) => i.product.id === id);
  if (item) item.quantity++;
  saveCart(cart);
  renderCart();
};

// ── Disminuir cantidad ────────────────────────────────────────
(window as any).decreaseItem = (id: number): void => {
  const cart = getCart();
  const item = cart.find((i) => i.product.id === id);
  if (item) {
    item.quantity--;
    if (item.quantity === 0) {
      const updated = cart.filter((i) => i.product.id !== id);
      saveCart(updated);
      renderCart();
      return;
    }
  }
  saveCart(cart);
  renderCart();
};

// ── Quitar un producto ────────────────────────────────────────
(window as any).removeItem = (id: number): void => {
  const cart = getCart();
  const updated = cart.filter((item) => item.product.id !== id);
  saveCart(updated);
  renderCart();
};

// ── Vaciar carrito ────────────────────────────────────────────
clearCartBtn.addEventListener("click", () => {
  saveCart([]);
  renderCart();
});

// ── Inicio ───────────────────────────────────────────────────
renderCart();