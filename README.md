# 📦 Inventory Intelligence – Backend

This repository contains the **backend service** for the Inventory Intelligence system.  
It provides APIs for authentication, inventory management, sales tracking, and reorder recommendations.

The backend is designed to be **simple, explainable, and production-ready**, focusing on real-world business workflows rather than overengineering.

---

## 🚀 Features

- User authentication (Register / Login with JWT)
- Inventory management (CRUD for products)
- Event-based sales tracking
- Data-driven reorder recommendations
- Explainable reorder logic
- CSV-based bulk inventory import
- RESTful API design
- Cloud-ready deployment

---

## 🧱 Tech Stack

- **Runtime:** Node.js  
- **Framework:** Express.js  
- **Database:** PostgreSQL  
- **ORM:** Prisma  
- **Authentication:** JWT  
- **File Uploads:** Multer (CSV import)  

---

## 🗂️ Project Structure

```
src/
├── controllers/
├── routes/
├── services/
├── middleware/
├── prisma/
├── app.js
└── server.js
```

---

## 🔐 Authentication

Authentication is handled using **JWT-based authentication**.

Endpoints:
- POST /auth/register
- POST /auth/login

---

## 📦 Inventory Management

Each product (SKU) includes:
- sku
- name
- category
- currentStock
- reorderPoint
- leadTimeDays

---

## 🔁 Reorder Logic

Average Daily Sales = Total Units Sold / Number of Days  
Required Stock = Avg Daily Sales × Lead Time  
Reorder Quantity = Required Stock − Current Stock

---

## 📄 CSV Import

Bulk inventory upload supported via CSV.

---

## ⚙️ Environment Variables

```
DATABASE_URL=postgresql://<db-url>
JWT_SECRET=your_secret
```

---

## ▶️ Run Locally

```
npm install
npx prisma migrate dev
npm run dev
```

---

## ☁️ Deployment

Designed for deployment on Render with PostgreSQL.

---

## 📄 License

Built as part of a technical assignment.
