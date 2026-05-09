import { PRODUCTS, getCategories } from "../../../data/data";
import type { Product } from "../../../types/product";
import type { CartItem } from "../../../types/product";

// ── Referencias al DOM ──────────────────────────────────────
const productGrid = document.getElementById("productGrid")!;
const categoryList = document.getElementById("categoryList")!;
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const cartCount = document.getElementById("cartCount")!;

// ── Estado ───────────────────────────────────────────────────
let selectedCategory: string = "Todas";

// ── Carrito ──────────────────────────────────────────────────
const getCart = (): CartItem[] => {
  const raw = localStorage.getItem("cart");
  return raw ? JSON.parse(raw) : [];
};

const saveCart = (cart: CartItem[]): void => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const addToCart = (product: Product): void => {
  const cart = getCart();
  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ product, quantity: 1 });
  }
  saveCart(cart);
  updateCartCount();
  alert(`✅ ${product.name} agregado al carrito`);
};

const updateCartCount = (): void => {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = String(total);
};

// ── Render productos ─────────────────────────────────────────
const renderProducts = (products: Product[]): void => {
  if (products.length === 0) {
    productGrid.innerHTML = "<p>No se encontraron productos.</p>";
    return;
  }
  productGrid.innerHTML = products
    .map(
      (p) => `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p class="price">$${p.price}</p>
        <button onclick="addToCartById(${p.id})">Agregar al carrito</button>
      </div>
    `
    )
    .join("");
};

// ── Render categorías ────────────────────────────────────────
const renderCategories = (): void => {
  const categories = getCategories();
  categoryList.innerHTML = `
    <li><button onclick="filterByCategory('Todas')">Todas</button></li>
    ${categories
      .map(
        (c) =>
          `<li><button onclick="filterByCategory('${c.name}')">${c.name}</button></li>`
      )
      .join("")}
  `;
};

// ── Filtros ──────────────────────────────────────────────────
const getFilteredProducts = (): Product[] => {
  const search = searchInput.value.toLowerCase();
  return PRODUCTS.filter((p) => {
    const matchCategory =
      selectedCategory === "Todas" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(search);
    return matchCategory && matchSearch;
  });
};

// ── Funciones globales (para usar en onclick del HTML) ────────
(window as any).filterByCategory = (category: string): void => {
  selectedCategory = category;
  renderProducts(getFilteredProducts());
};

(window as any).addToCartById = (id: number): void => {
  const product = PRODUCTS.find((p) => p.id === id);
  if (product) addToCart(product);
};

// ── Eventos ───────────────────────────────────────────────────
searchInput.addEventListener("input", () => {
  renderProducts(getFilteredProducts());
});

// ── Inicio ───────────────────────────────────────────────────
renderCategories();
renderProducts(PRODUCTS);
updateCartCount();