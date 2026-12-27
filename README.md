<div align="center">

# 🍕 Fast React Pizza (pizzaMenu)

A pizza ordering and tracking web app built with **React**, **Vite**, **React Router v6+**, **Redux Toolkit**, and **Tailwind CSS**  
یک وب‌اپلیکیشن سفارش و پیگیری پیتزا ساخته شده با **React**، **Vite**، **React Router v6+**، **Redux Toolkit** و **Tailwind CSS**

[English](#-english) • [فارسی](#-فارسی) • [Project Structure](#-project-structure--ساختار-پروژه)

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

### 🚀 Getting Started
```bash
git clone [https://github.com/Amir415-sys/pizzaMenu.git](https://github.com/Amir415-sys/pizzaMenu.git)
cd pizzaMenu
npm install
npm run dev
🇮🇷 فارسی
📝 درباره پروژه

پروژه Fast React Pizza یک وب‌اپلیکیشن سفارش آنلاین و پیگیری پیتزا با معماری Feature-based است که با React، Vite، React Router v6+، Redux Toolkit و Tailwind CSS ساخته شده است. در این پروژه از لودرها (loader) و اکشن‌ها (action) در سطح روت، مدیریت وضعیت سبد خرید و کاربر با Redux و کامپوننت‌های مشترک UI استفاده شده است.

✨ ویژگی‌های کلیدی
منوی پیتزا: دریافت و نمایش لیست پیتزاها با استفاده از loader در Menu.jsx و آیتم‌های MenuItem.jsx.
مدیریت سبد خرید: افزودن، حذف، پاک کردن و تغییر تعداد آیتم‌ها با CartSlice.js و CartOverview.jsx.
پروفایل کاربر: ذخیره و نمایش نام کاربر در استور با UserSlice.js و Username.jsx.
ثبت، جستجو و آپدیت سفارش: ایجاد سفارش همراه با اعتبارسنجی شماره تلفن در CreateOrder.jsx، جستجو با SearchOrder.jsx و ارتقا یا به‌روزرسانی وضعیت سفارش در UpdateOrder.jsx.
کامپوننت‌های مشترک UI: شامل چیدمان اصلی (AppLayout.jsx)، هدر، دکمه‌ها، لودر و مدیریت خطا (Error.jsx).
