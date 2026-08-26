# 🛒 GreenCart – Grocery Shopping App

GreenCart is a **full-stack grocery shopping web application** built using the **MERN Stack**.

The application allows users to browse grocery products, add products to their cart, place orders, and make secure online payments using **Stripe**.

It also includes a dedicated **Seller/Admin Dashboard** for managing products, inventory, and customer orders.

---

## 🚀 Live Demo

### 🌐 Main Application

https://greencart-gs.vercel.app/

### 🎨 Frontend Deployment

https://grren-cart-grocery-app.vercel.app/

### ⚙️ Backend Deployment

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
* Stripe online payment
* View order details
* User logout

### 🛍️ Seller / Admin Dashboard

GreenCart includes a dedicated **Seller/Admin Dashboard** for managing the grocery store.

Admin/Seller can:

* Login securely
* Access the seller dashboard
* Add new products
* Upload product images
* Manage products
* Update product information
* Delete products
* Manage product inventory
* View customer orders
* View order details
* Update order status

### 📦 Product Management

* Add products
* Product categories
* Product descriptions
* Product pricing
* Product quantity
* Product images
* Update products
* Delete products

### 📋 Order Management

* View customer orders
* View order details
* Manage order status
* Track payment information
* Manage customer orders

---

## 💳 Stripe Payment Gateway

GreenCart uses **Stripe** as the payment gateway.

The application supports:

* Secure online payments
* Stripe Checkout
* Payment processing
* Payment confirmation
* Stripe webhook integration
* Order creation after successful payment

### Payment Flow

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
├── .gitignore
└── README.md
```

---

## 🔐 Environment Variables

### Frontend

Create a `.env` file inside the frontend folder:

```env
VITE_CURRENCY="your_currency"
VITE_BACKEND_URL="your_backend_url"
```

### Backend

Create a `.env` file inside the backend folder:

```env
JWT_SECRET="your_jwt_secret"
NODE_ENV="your_node_environment"

# Admin / Seller Credentials
SELLER_EMAIL="your_seller_email"
SELLER_PASSWORD="your_seller_password"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your_cloudinary_cloud_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"

# MongoDB Setup
MONGODB_URI="your_mongodb_uri"

# Stripe Setup
STRIPE_PUBLISHABLE_KEY="your_stripe_publishable_key"
STRIPE_SECRET_KEY="your_stripe_secret_key"
STRIPE_WEBHOOK_SECRETS="your_stripe_webhook_secret"
```

> ⚠️ **Important:** Never upload your `.env` file to GitHub. Keep your API keys, passwords, database credentials, JWT secret, Cloudinary credentials, and Stripe secret keys private.

---

## 🚫 Git Ignore

The project uses the following `.gitignore` configuration:

```gitignore
node_modules/
.env
.env.local
dist/
build/
```

This prevents sensitive environment variables and generated files from being uploaded to GitHub.

---

## ☁️ Cloudinary Image Upload

GreenCart uses **Cloudinary** to store product images.

The application uses:

* **Multer** for handling file uploads
* **Cloudinary** for image storage and delivery

Required environment variables:

```env
CLOUDINARY_CLOUD_NAME="your_cloudinary_cloud_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"
```

---

## 🗄️ MongoDB Database

GreenCart uses **MongoDB** with **Mongoose** for database management.

The database stores:

* User information
* Products
* Cart data
* Orders
* Payment/order information

Required environment variable:

```env
MONGODB_URI="your_mongodb_uri"
```

---

## 🔒 Authentication

GreenCart uses **JWT (JSON Web Token)** authentication.

### User Authentication

1. User registers or logs in.
2. Backend verifies the credentials.
3. JWT token is generated.
4. Token is stored using cookies.
5. Protected routes verify the JWT.
6. Authorized users can access protected features.

### Seller/Admin Authentication

The application has a separate seller/admin authentication system.

Seller credentials are configured through environment variables:

```env
SELLER_EMAIL="your_seller_email"
SELLER_PASSWORD="your_seller_password"
```

---

## 🛠️ Seller/Admin Dashboard

The Seller/Admin Dashboard provides centralized control over the grocery application.

```text
Seller / Admin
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

## 📱 Responsive Design

GreenCart is designed to work across different screen sizes:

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
* Multiple payment options
* Enhanced admin dashboard

---

## 👨‍💻 Author

**Nikhil Patil**

Full Stack Developer | MERN Stack

---

## 🔗 Project Links

* 🌐 **Live Application:** https://greencart-gs.vercel.app/
* 🎨 **Frontend:** https://grren-cart-grocery-app.vercel.app/
* ⚙️ **Backend:** https://greencart-backend-phi-mocha.vercel.app/

---

## ⭐ Support

If you like this project, consider giving the repository a ⭐ on GitHub.
