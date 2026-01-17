# 🚚 HarshEats – Food Delivery Web App (MERN Stack)

## ✨ Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Credits](#credits)
- [Contributing](#contributing)
- [Contact](#contact)

## 📊 Introduction

**HarshEats** is a food delivery web application built on top of an open-source MERN starter. It includes user authentication, menu browsing, cart management, Stripe payments, order tracking, and a comprehensive admin panel. This customized version is extended with veg/non-veg filters, spice-level tagging for each food item, and a user order history page for better food ordering experience in Amravati, India.

## 🚀 Features

- User authentication and authorization
- Browse food items with category filtering
- **Veg/Non-Veg Filters:** Filter menu items by vegetarian or non-vegetarian options
- **Spice Level Badges:** Each food item displays a color-coded spice level indicator (Mild, Medium, Hot)
- Add items to the cart and place orders
- Stripe Payment Integration: Secure and reliable payment processing
- Order tracking and order history
- User Order History Page: View all past orders with details
- Admin panel to manage menu items, orders, and spice levels

## 🛠️ Technologies Used

- **Frontend:** React.js, React Context API, React Router
- **Backend:** Node.js, Express.js
- **Payment Gateway:** Stripe
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Styling:** CSS

## Installation

### Prerequisites

- Node.js
- MongoDB

## 🚀 Run Locally — Step-by-step

Make sure you have Node.js (v20+ recommended) and npm installed.

### Clone the Repository

```sh
git clone https://github.com/harshinchurkar10/HarshEats-Food-Delivery-Mern.git
cd HarshEats-Food-Delivery-Mern
```

## Backend Setup

Navigate to the backend directory:

```sh
cd backend

```

Install dependencies:

```sh
npm install
```

Create a .env file in the backend directory and add the following:

```sh
JWT_SECRET = "random#secret"
STRIPE_SECRET_KEY = "your_stripe_secret_key_here"
⚠️ Note: Do not commit your .env file. Create your own keys from Stripe Dashboard and use them locally.

```

Start the backend server:

```sh
npm run server
```

## Frontend Setup

Navigate to the frontend directory:

```sh

cd frontend
```

Install dependencies:

```sh

npm install
```

Start the frontend server:

```sh

npm run dev
```

## Admin App Setup

Navigate to the admin directory:

```sh

cd admin
```

Install dependencies:

```sh
npm install
```

Start the admin app :

```sh
npm run dev
```

## Usage

### 🏃 Quick Start (Run All 3 Services)

Open 3 separate terminal windows and run:

**Terminal 1 - Backend Server:**

```sh
cd backend
npm install
npm run server
```

Backend runs on: **http://localhost:4000**

**Terminal 2 - Frontend App:**

```sh
cd frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5175**

**Terminal 3 - Admin Panel:**

```sh
cd admin
npm install
npm run dev
```

Admin Panel runs on: **http://localhost:5176**

### 👤 Test Credentials

- **Email:** harsh@harshseats.com
- **Password:** Test@123

### 🛠️ How to Use

1. **Customer App (http://localhost:5175):**
   - Register as a new user or login with test credentials
   - Browse food items with veg/non-veg filters
   - Check spice level badges (Mild, Medium, Hot)
   - Add items to cart and place orders
   - View your order history

2. **Admin Panel (http://localhost:5176):**
   - Login with admin credentials
   - Add/Edit/Delete food items with veg/non-veg and spice-level settings
   - Manage customer orders and delivery status

3. **Payment:**
   - Use Stripe test card: **4242 4242 4242 4242**
   - Use any future expiry date and any 3-digit CVC

## 📸 Screenshots

# 🏠 Home :

![1](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/b3d604f0-ae0e-4e29-9b95-51f6327c3952)

# 🔐 Login :

![2](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/0cb56d94-a715-48bd-9a7d-05c876a05b2c)

# 🔐 Signup :

![3](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/f5dd216a-dc8d-4042-9a96-4884cdb17aef)

# 🍔 Menu :

![Capture2](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/22fc6a58-b713-4ab7-babb-cff5844e7c55)

# 🍱 Menu Food :

![Capture3](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/0f7fe1ab-8c29-4fa2-bdb2-7212994cdf80)

# ℹ️ App Download :

![Capture4](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/f41881c6-e148-4215-9953-458bbe602007)

# 🍱 Menu Food :

![Capture5](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/34e366fa-8ee5-4f77-a5e0-d5d4ea294672)

# 🛒 Cart :

![Capture6](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/1894f642-ea89-42de-ad74-de173c6c42aa)

# 📞 Contact :

![Capture7](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/1a94b8aa-aa4e-4991-9d45-f6548f793b47)

# ❤️ Payment :

![Capture8](https://github.com/DulanjaliSenarathna/mern-food-delivery-app/assets/59603716/c85e4c11-7ebf-4e45-8678-4000abde835d)

## 📜 API Documentation

The API endpoints for the backend can be documented using tools like Postman or Swagger. Include endpoints for user authentication, menu items, orders, and more.

## 📝 Credits

This project is built upon the open-source **MERN Food Delivery App** originally created by [Dulanjali Senarathna](https://github.com/DulanjaliSenarathna).

**Original Repository:** https://github.com/DulanjaliSenarathna/mern-food-delivery-app

**HarshEats Customizations:**

- Added veg/non-veg food filtering system
- Implemented spice-level tagging for menu items
- Created user order history page
- Updated branding to HarshEats – Food Delivery Service

Thank you to the original author for creating this excellent open-source foundation!

## 🤝 Contributing

Contributions are welcome! Please fork the repository and create a pull request with your changes. Make sure to follow the code style and include relevant tests.

👨‍💻 Contributors

[Dulanjali Senarathna](https://github.com/DulanjaliSenarathna)
— Project Owner

[prem2621](https://github.com/prem2621)
— Bug fixes, secure env handling, image display improvement

## 📫 Contact

For any questions or suggestions, feel free to contact me.

Happy coding!

Feel free to customize this template according to your specific project details and requirements.
