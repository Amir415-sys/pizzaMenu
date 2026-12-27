<<<<<<< HEAD

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- # [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
<div align="center">

# 🍕 Fast React Pizza (pizzaMenu)

A pizza ordering and tracking web app built with **React**, **Vite**, **React Router v6+**, **Redux Toolkit**, and **Tailwind CSS**  
یک وب‌اپلیکیشن سفارش و پیگیری پیتزا ساخته شده با **React**، **Vite**، **React Router v6+**، **Redux Toolkit** و **Tailwind CSS**

[English](#english) • [فارسی](./README.fa.md) • [Project Structure](./STRUCTURE.md)

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 🇬🇧 English

### 📝 About the Project

**Fast React Pizza** is a feature-based pizza ordering and tracking web application built with **React**, **Vite**, **React Router v6+**, **Redux Toolkit**, and **Tailwind CSS**. It demonstrates route-level data loading (`loader`), form validation and submissions (`action`), global state management with Redux slices, and a clean modular UI layer.

### ✨ Key Features

- **Menu Browsing:** Fetches and renders menu items using React Router loaders (`Menu.jsx`, `MenuItem.jsx`).
- **Cart State Management:** Add, remove, clear, and update item quantities using `CartSlice.js` and `CartOverview.jsx`.
- **User State:** Stores and displays the customer's name via `UserSlice.js` and `Username.jsx`.
- **Order Lifecycle:** Create orders with phone validation (`CreateOrder.jsx`), search existing orders (`SearchOrder.jsx`), and update priority/status (`UpdateOrder.jsx`).
- **Reusable UI Layer:** Includes layout shell (`AppLayout.jsx`), header, buttons, loading indicator, and route error boundaries under `src/ui/`.

> > > > > > > 16cb62384d3f77b4deeb6781df7254d4d7877175
