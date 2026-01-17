# 🚚 HarshEats – Food Delivery Web Application

A full-stack MERN (MongoDB, Express, React, Node.js) food delivery platform with advanced filtering, spice-level classification, and comprehensive admin management.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Learning Skills Applied](#learning-skills-applied)
- [Architecture](#architecture)
- [Application Flow](#application-flow)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Run Commands](#run-commands)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)

---

## 🎯 Project Overview

**HarshEats** is a customized food delivery application built on the MERN stack. The project demonstrates advanced web development concepts including:

- Full-stack application development
- Real-time order management
- Role-based access control (Customer & Admin)
- Secure payment integration
- Advanced filtering and search capabilities
- Order history and tracking

**Key Features:**

- User authentication with JWT tokens
- Veg/Non-Veg food filtering system
- Spice-level classification (Mild, Medium, Hot)
- Shopping cart with persistent storage
- Stripe payment gateway integration
- Complete admin dashboard for food & order management
- Order history tracking for users
- Responsive UI design

---

## 🎓 Learning Skills Applied

### Backend Development

- **Node.js & Express.js** - RESTful API design and routing
- **MongoDB & Mongoose** - Database schema design and queries
- **Authentication** - JWT implementation with middleware
- **Password Security** - Bcrypt hashing for secure password storage
- **API Security** - CORS configuration and authorization checks
- **Error Handling** - Centralized error management and validation
- **File Upload** - Multer integration for food image uploads

### Frontend Development

- **React Hooks** - useState, useContext, useEffect for state management
- **React Context API** - Global state management without Redux
- **React Router DOM** - Client-side routing and navigation
- **Axios** - HTTP client for API communication
- **Component Composition** - Reusable components and prop drilling
- **Conditional Rendering** - Dynamic UI based on state
- **Form Handling** - User input validation and submission
- **Responsive Design** - CSS for mobile-friendly layouts

### Full-Stack Concepts

- **MVC Architecture** - Separation of models, views, and controllers
- **RESTful Design** - HTTP methods and status codes
- **Data Validation** - Server-side and client-side validation
- **State Management** - Managing complex application state
- **Environment Configuration** - Using .env files for secrets
- **Payment Integration** - Stripe API for secure transactions
- **Order Workflow** - Complete lifecycle from creation to delivery

---

## 🏗️ Architecture

### Overall System Design

```
┌─────────────────────────────────────────────────────────┐
│                   USER INTERFACES                        │
├─────────────────────┬──────────────────┬────────────────┤
│  Customer Frontend   │   Admin Panel    │  External APIs │
│  (React + Vite)     │  (React + Vite)  │  (Stripe)      │
└──────────┬──────────┴────────┬─────────┴────────────────┘
           │                   │
           │    HTTP/HTTPS     │
           │    (Axios)        │
           └─────────┬─────────┘
                     ▼
┌─────────────────────────────────────────────────────────┐
│           BACKEND API SERVER                             │
│  Node.js + Express.js (http://localhost:4000)           │
├─────────────────────────────────────────────────────────┤
│  Routes Layer:                                           │
│  • /api/auth - User authentication                       │
│  • /api/food - Food CRUD operations                      │
│  • /api/cart - Cart management                           │
│  • /api/orders - Order placement & tracking              │
│  • /api/users - User profile management                  │
│                                                          │
│  Middleware:                                             │
│  • Authentication (JWT verification)                     │
│  • CORS (Cross-Origin Resource Sharing)                  │
│  • Body Parser (JSON parsing)                            │
│  • File Upload (Multer)                                  │
└──────────┬──────────────────────────────────────────────┘
           │
           │  Query/Update
           ▼
┌─────────────────────────────────────────────────────────┐
│              DATABASE LAYER                              │
│  MongoDB (Atlas/Local)                                   │
├─────────────────────────────────────────────────────────┤
│  Collections:                                            │
│  • users - User accounts & profiles                      │
│  • foods - Menu items with attributes                    │
│  • orders - Customer orders & history                    │
│  • carts - Shopping cart items (optional)                │
└─────────────────────────────────────────────────────────┘
```

### Component Architecture

**Backend Structure:**

```
backend/
├── server.js           # Express app initialization
├── config/
│   └── db.js           # MongoDB connection
├── models/             # Mongoose schemas
│   ├── userModel.js    # User schema
│   ├── foodModel.js    # Food item schema
│   └── orderModel.js   # Order schema
├── controllers/        # Business logic
│   ├── userController.js
│   ├── foodController.js
│   ├── orderController.js
│   └── cartController.js
├── routes/             # API endpoints
│   ├── userRoute.js
│   ├── foodRoute.js
│   ├── orderRoute.js
│   └── cartRoute.js
├── middleware/         # Custom middleware
│   └── auth.js         # JWT authentication
└── uploads/            # Food image storage
```

**Frontend Structure:**

```
frontend/
├── src/
│   ├── main.jsx        # React entry point
│   ├── App.jsx         # Main app with routes
│   ├── components/
│   │   ├── Navbar/     # Navigation bar
│   │   ├── Header/     # Hero section
│   │   ├── ExploreMenu/ # Category menu
│   │   ├── FoodDisplay/ # Food list with filters
│   │   ├── FoodItem/   # Individual food card
│   │   ├── Cart/       # Shopping cart view
│   │   ├── Footer/     # Footer section
│   │   └── context/    # Global state management
│   ├── pages/
│   │   ├── Home/       # Home page
│   │   ├── Cart/       # Cart page
│   │   ├── PlaceOrder/ # Order placement
│   │   ├── OrderHistory/ # User orders
│   │   └── Verify/     # Payment verification
│   └── assets/         # Images and static files
```

---

## 🔄 Application Flow

### User Registration & Login Flow

```
1. User visits http://localhost:5175
2. Clicks "Register" → LoginPopup component opens
3. Enters Email, Password, Name
4. Form submitted → POST /api/auth/register
5. Backend validates input → Hashes password → Creates user
6. JWT token returned → Stored in localStorage
7. User redirected to Home page
```

### Food Browsing & Filtering Flow

```
1. Home page loads → Fetches all foods from /api/food/list
2. FoodDisplay component renders with filters
3. User clicks "Veg" filter → isVeg: true filter applied
4. Filtered results update dynamically
5. User selects spice level preference (visual indicator)
6. Clicks "Add to Cart" → Item added to context state
```

### Cart & Order Placement Flow

```
1. User adds items → Cart updates via Context API
2. Cart icon shows item count
3. User navigates to Cart page
4. Reviews items, quantity, total amount
5. Clicks "Place Order" → Navigates to PlaceOrder
6. Enters delivery address → Confirms order
7. Proceeds to payment → Stripe checkout
8. Payment successful → Order created in database
9. Redirected to verification page
10. Order added to user's order history
```

### Admin Management Flow

```
1. Admin navigates to http://localhost:5176
2. Logs in with credentials
3. Sidebar options: Add Food, Food List, Orders
4. To Add Food:
   - Fills form with food details
   - Selects isVeg (Yes/No)
   - Selects spiceLevel (Mild/Medium/Hot)
   - Uploads food image
   - Submits → POST /api/food/add
5. To View Food List:
   - Displays all foods in table
   - Shows veg status and spice level
   - Can edit/delete items
6. To Manage Orders:
   - Views all customer orders
   - Updates delivery status
```

---

## 🛠️ Tech Stack

| Layer                | Technology           | Purpose                          |
| -------------------- | -------------------- | -------------------------------- |
| **Frontend**         | React 18 + Vite      | UI and client-side logic         |
| **State Management** | Context API          | Global state (cart, user, token) |
| **Routing**          | React Router DOM v6  | Client-side navigation           |
| **HTTP Client**      | Axios                | API communication                |
| **Backend**          | Node.js + Express.js | Server and REST API              |
| **Database**         | MongoDB + Mongoose   | Data storage and validation      |
| **Authentication**   | JWT + Bcrypt         | Secure user auth                 |
| **Payment**          | Stripe API           | Payment processing               |
| **File Upload**      | Multer               | Food image handling              |
| **Styling**          | CSS3                 | Component styling                |
| **Build Tool**       | Vite                 | Fast module bundler              |

---

## 📦 Installation & Setup

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB (local or Atlas)
- Stripe account (for payments)

### Clone Repository

```bash
git clone https://github.com/harshinchurkar10/HarshEats-Food-Delivery-Mern.git
cd HarshEats-Food-Delivery-Mern
```

### Backend Configuration

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/harshEats
JWT_SECRET=your_secret_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key
PORT=4000
EOF

# Start server
npm run server
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Access: http://localhost:5175
```

### Admin Panel Setup

```bash
cd admin

# Install dependencies
npm install

# Start development server
npm run dev
# Access: http://localhost:5176
```

---

## 🚀 Run Commands

### Start All Services (Recommended)

Open 3 terminal windows and run:

**Terminal 1 - Backend Server:**

```bash
cd backend
npm run server
```

✅ Backend API: http://localhost:4000

**Terminal 2 - Frontend Application:**

```bash
cd frontend
npm run dev
```

✅ Customer App: http://localhost:5175

**Terminal 3 - Admin Panel:**

```bash
cd admin
npm run dev
```

✅ Admin Dashboard: http://localhost:5176

### Individual Service Commands

**Backend:**

```bash
npm run server    # Start with nodemon (auto-reload)
npm start         # Start without nodemon
```

**Frontend & Admin:**

```bash
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Test Credentials

```
Email:    harsh@harshseats.com
Password: Test@123
```

### Stripe Test Card

```
Card Number: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits
```

---

## 🔌 API Endpoints

### Authentication Routes `/api/auth`

- `POST /register` - Create new user account
- `POST /login` - User login
- `POST /verify` - Verify JWT token

### Food Routes `/api/food`

- `GET /list` - Get all foods
- `POST /add` - Add new food (Admin only)
- `DELETE/:id` - Delete food item (Admin only)

### Order Routes `/api/orders`

- `POST /place` - Create new order
- `POST /verify` - Verify payment
- `GET /my` - Get user's order history (Authenticated)
- `GET /list` - Get all orders (Admin only)
- `POST /status` - Update order status (Admin only)

### Cart Routes `/api/cart`

- `POST /add` - Add item to cart
- `POST /remove` - Remove item from cart
- `GET /get` - Get user's cart items

### User Routes `/api/users`

- `GET /profile` - Get user profile
- `PUT /profile` - Update profile

---

## 📊 Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  address: String,
  phone: String,
  createdAt: Date
}
```

### Foods Collection

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  image: String (filename),
  category: String,
  isVeg: Boolean (default: true),
  spiceLevel: String (enum: ["mild", "medium", "hot"]),
  createdAt: Date
}
```

### Orders Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [
    {
      foodId: ObjectId,
      name: String,
      quantity: Number,
      price: Number,
      isVeg: Boolean,
      spiceLevel: String
    }
  ],
  amount: Number,
  address: Object {
    firstName: String,
    lastName: String,
    email: String,
    street: String,
    city: String,
    state: String,
    zipcode: String,
    country: String,
    phone: String
  },
  status: String (enum: ["Food Being Prepared", "Out for Delivery", "Delivered"]),
  date: Date,
  payment: Boolean,
  stripePaymentId: String
}
```

---

## 📁 Project Structure

```
HarshEats-Food-Delivery-Mern/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── foodController.js
│   │   ├── orderController.js
│   │   └── cartController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── userModel.js
│   │   ├── foodModel.js
│   │   └── orderModel.js
│   ├── routes/
│   │   ├── userRoute.js
│   │   ├── foodRoute.js
│   │   ├── orderRoute.js
│   │   └── cartRoute.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Header/
│   │   │   ├── ExploreMenu/
│   │   │   ├── FoodDisplay/
│   │   │   ├── FoodItem/
│   │   │   ├── Cart/
│   │   │   ├── Footer/
│   │   │   ├── LoginPopup/
│   │   │   ├── AppDownload/
│   │   │   └── context/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Cart/
│   │   │   ├── PlaceOrder/
│   │   │   ├── OrderHistory/
│   │   │   └── Verify/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── admin/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   └── Sidebar/
│   │   ├── pages/
│   │   │   ├── Add/
│   │   │   ├── List/
│   │   │   └── Orders/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── README.md
├── .gitignore
└── package.json
```

---

## 🎯 Key Features Breakdown

### 1. Veg/Non-Veg Filtering

- Each food item has `isVeg` boolean field
- Frontend provides All/Veg/Non-Veg filter buttons
- Real-time filtering without page reload

### 2. Spice Level Classification

- Three levels: Mild (Green), Medium (Orange), Hot (Red)
- Color-coded badges on food items
- Helps users identify food preferences

### 3. JWT Authentication

- Secure token-based authentication
- Tokens stored in localStorage
- Auto-verification on protected routes

### 4. Order History

- Users can view all past orders
- Shows order details, status, and date
- Accessible from user profile menu

### 5. Admin Dashboard

- Complete food management (Add/Edit/Delete)
- Order management with status updates
- Analytics and reporting (basic)

---

## 🔐 Security Features

- **Password Hashing** - Bcrypt for secure storage
- **JWT Tokens** - Stateless authentication
- **CORS Protection** - Controlled resource access
- **Input Validation** - Server-side validation
- **Environment Variables** - Sensitive data protection
- **Authentication Middleware** - Protected routes

---

## 📈 Future Enhancements

- Real-time notifications for order updates
- Payment history and invoices
- User reviews and ratings
- Advanced analytics dashboard
- Mobile app using React Native
- Push notifications
- SMS order updates
- Advanced search and recommendations

---

## 👨‍💻 Development Notes

### Code Quality Best Practices Applied

- **DRY Principle** - Reusable components and functions
- **Separation of Concerns** - Models, controllers, routes
- **Error Handling** - Try-catch blocks and error boundaries
- **Code Organization** - Logical folder structure
- **Naming Conventions** - Clear, descriptive names
- **Comments** - Key sections documented

### Performance Optimizations

- Vite for fast bundling
- Context API for efficient state management
- Lazy loading of routes
- Image optimization
- Minimal dependencies

---

## 📞 Support & Contribution

For questions or improvements, feel free to:

1. Create an issue on GitHub
2. Submit pull requests
3. Fork and customize for your needs

---

## 📝 License

This project is built as a learning exercise based on the original MERN Food Delivery App template.

**Original Repository:** [mern-food-delivery-app](https://github.com/DulanjaliSenarathna/mern-food-delivery-app)

---

**Created with ❤️ for learning MERN Stack Development**
