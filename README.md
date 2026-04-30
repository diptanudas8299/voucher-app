# 💼 Voucher Management App

A role-based voucher management system built using React.
Users can create and manage vouchers with different permissions based on their role.

---

## 🚀 Live Demo

👉 https://your-app.vercel.app

---

## ✨ Features

* 🔐 Role-based authentication (Admin / Staff)
* ➕ Create vouchers
* 📋 View voucher list
* ✏️ Edit vouchers (Admin only)
* ❌ Delete vouchers (Admin only)
* 🔍 Search vouchers
* 💾 Persistent data using localStorage
* ⚡ Fast UI with Vite

---

## 👤 User Roles

### 🛠 Admin

* Create voucher
* View voucher list
* Edit voucher
* Delete voucher

### 👨‍💼 Staff

* Create voucher
* View voucher list

---

## 🧱 Tech Stack

* React (Vite)
* Zustand (State Management)
* React Router DOM
* React Hot Toast
* LocalStorage (No backend)

---

## 📦 Installation & Setup

```bash
git clone https://github.com/YOUR_USERNAME/voucher-app.git
cd voucher-app
npm install
npm run dev
```

---

## 🏗 Build for Production

```bash
npm run build
npm run preview
```

---

## 🌐 Deployment

This project is deployed on Vercel.

Steps:

1. Push code to GitHub
2. Import project into Vercel
3. Select:

   * Framework: Vite
   * Build Command: npm run build
   * Output Directory: dist
4. Deploy

---

## 🔑 Test Credentials

### Admin

```
username: admin
password: admin123
```

### Staff

```
username: staff
password: staff123
```

---

## ⚠️ Important Notes

* This app uses **localStorage**, not a real database
* Data is stored per browser only
* Clearing browser storage will delete all vouchers

---

## 🧠 Learnings

* Role-based UI control
* State management with Zustand
* React routing and protected routes
* Production deployment using Vercel

---

## 📁 Project Structure

```
src/
 ├── components/
 ├── features/
 │   ├── auth/
 │   ├── vouchers/
 ├── pages/
 ├── routes/
 ├── utils/
```

---

## 📌 Future Improvements

* Backend integration (Node.js / MongoDB)
* Authentication with JWT
* Pagination & sorting
* Better UI (Tailwind / Material UI)

---

## 👨‍💻 Author

Diptanu Das
