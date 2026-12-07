# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


# Paradise Nursery 🌱

## Project Overview

Paradise Nursery is an online plant shopping application that allows customers to explore houseplants, add products to a shopping cart and manage their purchases.

## Features

- Responsive landing page with a Get Started button.
- Company information section.
- Plant catalogue with three categories.
- Six unique plants per category.
- Plant images, names and prices.
- Add to Cart functionality.
- Dynamic shopping cart quantity indicator.
- Increase and decrease product quantities.
- Remove products from the cart.
- Automatic item subtotal and cart total calculations.
- Checkout button with a Coming Soon message.
- Continue Shopping navigation.

## Technologies Used

- React.js
- JavaScript
- Redux Toolkit
- React Redux
- CSS
- Vite

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd paradise-nursery
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Project Structure

```text
src/
├── components/
│   ├── AboutUs.jsx
│   ├── Navbar.jsx
│   ├── ProductList.jsx
│   └── CartItem.jsx
├── redux/
│   └── CartSlice.jsx
├── App.jsx
├── App.css
├── main.jsx
└── store.js
```

## Author

Mfanelo Knoward Sibanda
