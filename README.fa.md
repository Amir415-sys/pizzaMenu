<div dir="rtl">

# 🍕 فست ری‌اکت پیتزا (pizzaMenu)

[بازگشت به نسخه انگلیسی](./README.md) • [ساختار پروژه](./README.md#project-structure)

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

---

## 📝 درباره پروژه
پروژه **Fast React Pizza** یک وب‌اپلیکیشن سفارش آنلاین و پیگیری پیتزا با معماری Feature-based است که با **React**، **Vite**، **React Router v6+**، **Redux Toolkit** و **Tailwind CSS** ساخته شده است. در این پروژه از لودرها (`loader`) و اکشن‌ها (`action`) در سطح روت، مدیریت وضعیت سبد خرید و کاربر با Redux و کامپوننت‌های مشترک UI استفاده شده است.

## ✨ ویژگی‌های کلیدی
- **منوی پیتزا:** دریافت و نمایش لیست پیتزاها با استفاده از `loader` در `Menu.jsx` و آیتم‌های `MenuItem.jsx`.
- **مدیریت سبد خرید:** افزودن، حذف، پاک کردن و تغییر تعداد آیتم‌ها با `CartSlice.js` و `CartOverview.jsx`.
- **پروفایل کاربر:** ذخیره و نمایش نام کاربر در استور با `UserSlice.js` و `Username.jsx`.
- **ثبت، جستجو و آپدیت سفارش:** ایجاد سفارش همراه با اعتبارسنجی شماره تلفن در `CreateOrder.jsx`، جستجو با `SearchOrder.jsx` و ارتقا یا به‌روزرسانی وضعیت سفارش در `UpdateOrder.jsx`.
- **کامپوننت‌های مشترک UI:** شامل چیدمان اصلی (`AppLayout.jsx`)، هدر، دکمه‌ها، لودر و مدیریت خطا (`Error.jsx`).

## 🚀 نحوه اجرا
```bash
git clone [https://github.com/Amir415-sys/pizzaMenu.git](https://github.com/Amir415-sys/pizzaMenu.git)
cd pizzaMenu
npm install
npm run dev
