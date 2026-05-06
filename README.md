# 📦 SmartStock — Smart Inventory Management System

A full-stack web application that helps small businesses manage their inventory efficiently without the need for expensive ERP systems.

---

## 🚀 Features

- 🔐 **Authentication** — Secure login system with role-based access (Owner & Employee)
- 📦 **Product Management** — Add, view, and delete products with categories and pricing
- ⚠️ **Low Stock Alerts** — Automatic alerts when stock falls below threshold
- 💰 **Sales Tracking** — Record sales and automatically update stock levels
- 📊 **Dashboard** — Real-time overview of products, sales, revenue and alerts
- 📥 **Export CSV** — Export product inventory to Excel-compatible CSV file
- 📱 **Responsive Design** — Works on desktop, tablet and mobile

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (Atlas) |
| Auth | JWT + bcryptjs |

---

## 📁 Project Structure
Smart-Stock-System/
│
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── Sale.js
│   │   └── User.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── sales.js
│   │   └── users.js
│   └── server.js
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── dashboard.js
│   │   ├── login.js
│   │   ├── products.js
│   │   └── sales.js
│   ├── dashboard.html
│   ├── index.html
│   ├── products.html
│   └── sales.html
│
├── .env
├── .gitignore
├── package.json
└── README.md

---

## ⚙️ How to Run

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Steps

1. Clone the repository:
```bash
git clone https://github.com/medguirat/Smart-Stock-System-.git
cd Smart-Stock-System-
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

4. Start the server:
```bash
node backend/server.js
```

5. Open your browser at:
http://localhost:5000

---

## 👤 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Owner | mohamed@smartstock.com | 123456 |

---

## 👨‍💻 Author

**Mohamed Guirat**
- GitHub: [@medguirat](https://github.com/medguirat)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).