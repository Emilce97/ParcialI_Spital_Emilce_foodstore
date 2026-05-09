import type { Product } from "../types/product";
import type { Icategoria } from "../types/categoria";

export const PRODUCTS: Product[] = [
  { id: 1, name: "Pizza Napolitana", price: 18000, category: "Pizzas", image: "/images/pizza napolitana.jpg", description: "Tomate, mozzarella y ajo" },
  { id: 2, name: "Pizza Especial", price: 20000, category: "Pizzas", image: "/images/pizzaespecial.jpg", description: "Tomate, mozzarella, morrones asados y jamón" },
  { id: 3, name: "Hamburguesa Clásica", price: 15000, category: "Hamburguesas", image: "/images/hamburguesa.jpg", description: "Carne, lechuga, tomate y cheddar" },
  { id: 4, name: "Hamburguesa Doble", price: 19000, category: "Hamburguesas", image: "/images/hamburguesadoble.jpg", description: "Doble medallón de Carne, panceta, cheddar y cebolla caramelizada " },
  { id: 5, name: "Hamburguesa Vegetariana", price: 12000, category: "Hamburguesas", image: "/images/hamburguesavegetariana.jpg", description: "Quinoa, repollo morado, Lentejas y Nueces " },
  { id: 6, name: "Pizza Margarita", price: 17500, category: "Pizzas", image: "/images/pizzamargarita.jpg", description: "Tomate, Mozzarella, albahaca " },
  { id: 7, name: "7up", price: 1500, category: "Bebidas", image: "/images/bebidas.jpg", description: "354ml" },
  { id: 8, name: "Pepsi", price: 1500, category: "Bebidas", image: "/images/bebidas.jpg", description: "354ml" },
  { id: 9, name: "Pepsi Black", price: 1500, category: "Bebidas", image: "/images/bebidas.jpg", description: "354ml" },
  { id: 10, name: "Mirinda", price: 1500, category: "Bebidas", image: "/images/bebidas.jpg", description: "354ml" },
  { id: 11, name: "Agua con Gas", price: 1200, category: "Bebidas", image: "/images/agua.jpg", description: "500ml" },
  { id: 12, name: "Agua sin Gas", price: 1200, category: "Bebidas", image: "/images/agua.jpg", description: "500ml" },
];

export const getCategories = (): Icategoria[] => {
  const names = [...new Set(PRODUCTS.map((p) => p.category))];
  return names.map((name, index) => ({ id: index + 1, name }));
};

