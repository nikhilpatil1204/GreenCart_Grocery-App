# 🛒 GreenCart – Grocery Shopping App

GreenCart is a full-stack grocery shopping web application built using the **MERN Stack**. It provides a complete online grocery shopping experience where users can browse products, manage their cart, place orders, and make payments using **Stripe**.

The application also includes a dedicated **Seller/Admin Dashboard** for managing products, orders, and the grocery store.

## 🚀 Live Demo

### 🌐 Main Application

https://greencart-gs.vercel.app/

### 🎨 Frontend

https://grren-cart-grocery-app.vercel.app/

### ⚙️ Backend

https://greencart-backend-phi-mocha.vercel.app/

---

## ✨ Features

### 👤 User Features

* User registration and login
* JWT-based authentication
* Secure cookie-based authentication
* Browse grocery products
* Search products
* Browse products by category
* View product details
* Add products to cart
* Update cart quantities
* Remove products from cart
* Place orders
* Stripe payment integration
* View order details
* User logout

### 💳 Payment Gateway

GreenCart uses **Stripe** for secure online payments.

Features include:

* Stripe Checkout/payment integration
* Secure payment processing
* Payment confirmation
* Order creation after successful payment
* Stripe webhook integration for payment events

### 🛍️ Seller / Admin Dashboard

GreenCart includes a dedicated **Seller/Admin Dashboard** that allows the administrator to manage the grocery store.

Admin features include:

* Admin/Seller login
* Seller dashboard
* Add new products
* Upload product images
* Manage products
* View product inventory
* View customer orders
* Manage orders
* Monitor store activity

### 📦 Product Management

* Add products
* Product categories
* Product descriptions
* Product pricing
* Product images
* Product quantity/inventory
* Update product information
* Delete products

### 📋 Order Management

* View customer orders
* View order details
* Track order information
* Manage order status
* Payment status

---

## 🛠️ Technologies Used

### Frontend

* React.js
* React Router
* Tailwind CSS
* Axios
* React Hot Toast
* Vite

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Cookie Parser
* Multer
* CORS

### Payment

* Stripe

### Image Storage

* Cloudinary

### Deployment

* Vercel
* MongoDB Atlas
* Cloudinary
* Stripe

---

## 📂 Project Structure

```text
GreenCart/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── configs/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🔐 Environment Variables

### Frontend

Create a `.env` file inside the frontend folder:

```env
VITE_CURRENCY=
VITE_BACKEND_URL=your_backend_url
```

### Backend

Create a `.env` file inside the backend folder:

```env
JWT_SECRET=
NODE_ENV=

# Admin / Seller Credentials
SELLER_EMAIL=
SELLER_PASSWORD=

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# MongoDB Setup
MONGODB_URI=

# Stripe Setup
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRETS=
```

> ⚠️ **Important:** Never upload your `.env` file to GitHub. Keep API keys, passwords, database credentials, JWT secrets, and Stripe secrets private.

Add `.env` to your `.gitignore` file:

```gitignore
.env
.env.local
.env.production
```

---

## 💳 Stripe Payment Integration

GreenCart integrates **Stripe** as its payment gateway.

The payment flow works approximately as follows:

```text
Customer
   │
   ▼
Shopping Cart
   │
   ▼
Checkout
   │
   ▼
Stripe Payment
   │
   ├── Payment Successful
   │          │
   │          ▼
   │      Create Order
   │          │
   │          ▼
   │      Order Dashboard
   │
   └── Payment Failed
              │
              ▼
        Payment Error
```

Stripe webhooks are also used to receive payment-related events from Stripe.

---

## 🔒 Authentication

GreenCart uses **JWT (JSON Web Token)** authentication.

### User Authentication

1. User registers or logs in.
2. Backend verifies the credentials.
3. A JWT token is generated.
4. The token is stored using cookies.
5. Protected API routes verify the JWT.
6. Authorized users can access protected features.

### Seller/Admin Authentication

The application has a separate seller/admin authentication system.

The seller can access the dashboard using the configured seller credentials.

```env
SELLER_EMAIL=
SELLER_PASSWORD=
```

---

## 🛠️ Seller/Admin Dashboard

The Seller/Admin Dashboard provides administrative control over the grocery application.

```text
Seller/Admin
      │
      ▼
Admin Dashboard
      │
      ├── Product Management
      │      ├── Add Product
      │      ├── Update Product
      │      └── Delete Product
      │
      ├── Inventory Management
      │
      └── Order Management
             ├── View Orders
             └── Update Order Status
```

This allows the seller/admin to manage the application's products and customer orders from a centralized dashboard.

---

## ☁️ Cloudinary Image Upload

GreenCart uses **Cloudinary** for product image storage.

The upload process uses:

* **Multer** – handles image/file uploads
* **Cloudinary** – stores and delivers product images

Required environment variables:

```env
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

## 🗄️ Database

The application uses **MongoDB** with **Mongoose** for database management.

MongoDB stores application data such as:

* User information
* Products
* Cart data
* Orders
* Payment/order information

Required environment variable:

```env
MONGODB_URI=
```

---

## 💻 Run the Project Locally

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Go to the Project Directory

```bash
cd GreenCart
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Start Frontend

```bash
npm run dev
```

### 5. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 6. Start Backend

```bash
npm run server
```

The frontend will normally run at:

```text
http://localhost:5173
```

---

## 🔄 Application Architecture

```text
                    ┌──────────────────┐
                    │      User        │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ React Frontend   │
                    │   + Tailwind     │
                    └────────┬─────────┘
                             │
                         Axios API
                             │
                             ▼
                    ┌──────────────────┐
                    │ Express Backend  │
                    │    + Node.js     │
                    └─────┬─────┬──────┘
                          │     │
              ┌───────────┘     └────────────┐
              ▼                              ▼
      ┌──────────────┐               ┌──────────────┐
      │   MongoDB    │               │  Cloudinary  │
      │   Database   │               │    Images    │
      └──────────────┘               └──────────────┘
                          │
                          ▼
                   ┌──────────────┐
                   │    Stripe    │
                   │   Payments   │
                   └──────────────┘
```

---

## 📱 Responsive Design

The application is designed to work across different screen sizes:

* 💻 Desktop
* 📱 Mobile
* 📟 Tablet

---

## 🎯 Future Improvements

* Product reviews and ratings
* Wishlist functionality
* Order tracking
* Email notifications
* Advanced product filtering
* Seller analytics
* Discount and coupon system
* Improved admin dashboard
* Multiple payment options

---

## 👨‍💻 Author

**Nikhil Patil**

Full Stack Developer | MERN Stack

---

## ⭐ Project Links

🌐 **Live Application:**
https://greencart-gs.vercel.app/

🎨 **Frontend:**
https://grren-cart-grocery-app.vercel.app/

⚙️ **Backend:**
https://greencart-backend-phi-mocha.vercel.app/

---

## ⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.
