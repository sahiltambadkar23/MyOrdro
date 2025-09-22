# 🛒 Mini Ordering App  

A simple mobile-first ordering app (like Swiggy/Zomato lite) built with **React, Vite, Tailwind CSS, and React Router**. Users can browse products, add them to the cart, view total price, and checkout (dummy confirmation).  

---

##  Tech Stack / Libraries Used  
- **React 18** – UI components  
- **Vite** – Fast dev server & bundler  
- **Tailwind CSS** – Utility-first styling  
- **React Router DOM** – Navigation between pages  
- **React Context API** – Cart state management  

---

## ⚡ Setup Steps  

1. **Clone repo & install dependencies**  
   ```bash
   git clone <repo-url>
   cd mini-ordering-app
   npm install
   ```

2. **Run development server**  
   ```bash
   npm run dev
   ```

3. **Build for production**  
   ```bash
   npm run build
   npm run preview
   ```

---

## 📂 Project Structure  

```
src/
 ├─ components/      # Reusable UI (Navbar, ProductCard, etc.)
 ├─ context/         # CartContext (state management)
 ├─ hooks/           # Custom hooks (useCart)
 ├─ pages/           # Products, Cart, Checkout screens
 ├─ App.jsx          # Routes & layout
 └─ main.jsx         # Entry point
```

---

## ✅ Features  
- Product listing with name, price, image & description  
- Add to cart, remove, and update quantity  
- Dynamic total price calculation  
- Cart badge on navbar  
- Simple checkout confirmation screen  
