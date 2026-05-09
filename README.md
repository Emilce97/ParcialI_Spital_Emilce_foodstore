# 🍽️ Food Store

Aplicación frontend de tienda de comida desarrollada como parte del 
Parcial 1 de Programación III — Tecnicatura Universitaria en Programación 
a Distancia (UTN).

---

## 📋 Descripción

Food Store es una tienda online de comida que permite a los usuarios 
explorar un catálogo de productos, buscarlos por nombre, filtrarlos 
por categoría y agregarlos a un carrito de compras persistente.

Todo el desarrollo está realizado exclusivamente con tecnologías frontend 
vanilla: HTML5, CSS3, JavaScript y TypeScript, sin el uso de frameworks.

---

## ✅ Funcionalidades implementadas

- **Catálogo de productos** renderizado dinámicamente desde un array de datos
- **Búsqueda por nombre** en tiempo real mientras el usuario escribe
- **Filtrado por categoría** desde el menú lateral
- **Carrito de compras** con persistencia en `localStorage`
  - Agregar productos al carrito
  - Actualizar cantidad si el producto ya existe (sin duplicados)
  - Quitar productos individuales
  - Vaciar el carrito completo
  - Cálculo automático del total y subtotales
- **Navegación** entre catálogo y carrito

---

## 🗂️ Estructura del proyecto
src/
├── pages/
│   └── store/
│       ├── home/
│       │   ├── home.html      ← catálogo de productos
│       │   └── home.ts        ← lógica: render, búsqueda, filtros
│       └── cart/
│           ├── cart.html      ← vista del carrito
│           └── cart.ts        ← lógica: render, cantidades, total
├── types/
│   ├── product.ts             ← interfaces Product y CartItem
│   └── categoria.ts           ← interface Icategoria
└── data/
└── data.ts                ← PRODUCTS y getCategories()
---

## 🚀 Cómo ejecutarlo

### Requisitos previos
- Node.js instalado
- pnpm instalado (`npm install -g pnpm`)

### Pasos

1. Clonar el repositorio:
```bash
git clone <URL-de-tu-repo>
cd proteger_rutas
```

2. Instalar dependencias:
```bash
pnpm install
```

3. Levantar el servidor de desarrollo:
```bash
pnpm dev
```

4. Abrir en el navegador:
http://localhost:5173/src/pages/auth/login/login.html
---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de las páginas |
| CSS3 | Estilos y layout responsivo |
| TypeScript | Lógica e interfaces tipadas |
| Vite | Bundler y servidor de desarrollo |
| localStorage | Persistencia del carrito |

---

## 👩‍💻 Autora

**Emilce Spital**  
Tecnicatura Universitaria en Programación — UTN