# 🎉 HarshEats Application - Complete Testing Guide

## ✅ All Services Running

- **Backend API:** http://localhost:4000
- **Frontend (Customer):** http://localhost:5175
- **Admin Panel:** http://localhost:5176

---

## 📋 Test Scenarios

### **Scenario 1: Browse Menu with Veg/Non-Veg Filters**

**Steps:**

1. Go to http://localhost:5175
2. Scroll to "Top Dishes near you" section
3. Look for filter buttons: **All | Veg | Non-Veg**

**Expected Results:**

- ✅ **All Button**: Shows all 12 food items
- ✅ **Veg Button**: Shows only 6 vegetarian items
  - Paneer Tikka Masala
  - Vegetable Fried Rice
  - Chole Bhature
  - Dal Makhani
  - Aloo Gobi
  - Vegetable Samosa

- ✅ **Non-Veg Button**: Shows only 6 non-vegetarian items
  - Butter Chicken
  - Tandoori Chicken
  - Biryani - Chicken
  - Lamb Kebab
  - Fish Curry
  - Nihari - Chicken

**Visual Indicators:**

- Active filter button is highlighted in red (#ff6b6b)
- Inactive buttons are white with red border

---

### **Scenario 2: View Spice Level Badges**

**Steps:**

1. On the menu page, look at each food item card
2. Each card has a small badge in the top-right corner

**Expected Results:**

- 🟢 **Green Badge** = "Mild" spice level
  - Vegetable Fried Rice
  - Dal Makhani
  - Vegetable Samosa

- 🟠 **Orange Badge** = "Medium" spice level
  - Butter Chicken
  - Tandoori Chicken
  - Biryani - Chicken
  - Nihari - Chicken
  - Aloo Gobi

- 🔴 **Red Badge** = "Hot" spice level
  - Paneer Tikka Masala
  - Chole Bhature
  - Lamb Kebab
  - Fish Curry

**Badge Appearance:**

- Small colored box with white text
- Positioned in top-right of food image
- Shows: "Mild", "Medium", or "Hot"

---

### **Scenario 3: Login and View Order History**

**Test Credentials:**

```
Email: harsh@harshseats.com
Password: Test@123
```

**Steps:**

1. Click "sign in" button (top right)
2. Enter the test credentials above
3. After login, click profile icon → **"My Orders"**

**Expected Results:**
You should see 3 orders with the following details:

**Order 1:**

- Status: ✅ Delivered (Green)
- Items: 2x Butter Chicken, 1x Paneer Tikka Masala
- Total: ₹810
- Payment: Paid

**Order 2:**

- Status: 🚚 Out for Delivery (Blue)
- Items: 3x Vegetable Fried Rice
- Total: ₹540
- Payment: Paid

**Order 3:**

- Status: 🍳 Food Processing (Orange)
- Items: 1x Tandoori Chicken, 2x Chole Bhature
- Total: ₹600
- Payment: Pending

---

### **Scenario 4: Add Items to Cart and Place Order**

**Steps:**

1. Browse food items
2. Click the "+" icon on any food item to add to cart
3. See the cart quantity change
4. Click cart icon to view cart
5. Proceed to checkout

**Expected Results:**

- ✅ Items added to cart with correct prices
- ✅ Cart shows total amount
- ✅ Quantity can be increased/decreased
- ✅ Proceed to order placement

---

### **Scenario 5: Admin Panel - Add Food Item**

**Steps:**

1. Go to http://localhost:5176 (Admin Panel)
2. Click "Add" in sidebar
3. Fill form with:
   - Image: Upload any image
   - Product Name: "Biryani - Veg"
   - Description: "Fragrant rice with vegetables"
   - Category: "Pure Veg"
   - Price: 280
   - Is Vegetarian: "Yes (Veg)"
   - Spice Level: "Medium"
4. Click ADD button

**Expected Results:**

- ✅ Item successfully added
- ✅ Toast notification shows success
- ✅ New item appears in food list with all fields

---

### **Scenario 6: Admin Panel - View Food List**

**Steps:**

1. In Admin Panel, click "List" in sidebar
2. View all food items in table format

**Expected Results:**
You see a table with columns:

- Image
- Name
- Category
- Price
- **Veg** (✓ for yes, ✗ for no)
- **Spice** (Shows: Mild, Medium, or Hot)
- Action (Delete button)

---

## 🧪 Data Summary

### Food Items: 12 Total

**Vegetarian (6):**

1. Paneer Tikka Masala - ₹250 - Hot 🔴
2. Vegetable Fried Rice - ₹180 - Mild 🟢
3. Chole Bhature - ₹150 - Hot 🔴
4. Dal Makhani - ₹180 - Mild 🟢
5. Aloo Gobi - ₹140 - Medium 🟠
6. Vegetable Samosa - ₹80 - Mild 🟢

**Non-Vegetarian (6):**

1. Butter Chicken - ₹280 - Medium 🟠
2. Tandoori Chicken - ₹300 - Medium 🟠
3. Biryani - Chicken - ₹320 - Medium 🟠
4. Lamb Kebab - ₹350 - Hot 🔴
5. Fish Curry - ₹320 - Hot 🔴
6. Nihari - Chicken - ₹290 - Medium 🟠

### Users: 2 Test Accounts

- harsh@harshseats.com (Password: Test@123)
- priya@example.com (Password: Test@123)

### Orders: 3 Sample Orders

- For testing order history and different statuses

---

## 🎯 Key Features Tested

✅ **Veg/Non-Veg Filtering** - Dynamic menu filtering
✅ **Spice Level Badges** - Color-coded visual indicators
✅ **Order History** - View past orders with details
✅ **Admin Management** - Add and manage food items
✅ **User Authentication** - Login/logout functionality
✅ **Shopping Cart** - Add/remove items
✅ **Responsive Design** - Works on different screen sizes

---

## 🔧 Troubleshooting

If pages don't load:

1. Refresh the browser (F5)
2. Check if all 3 services are running
3. Verify MongoDB connection in backend

If images don't show:

- Backend uploads folder contains sample images
- Images are linked in test data

If filtering doesn't work:

- Clear browser cache
- Refresh the page
- Check browser console for errors

---

## 📊 API Endpoints Tested

- `GET /api/food/list` - Get all foods with isVeg and spiceLevel
- `POST /api/food/add` - Add new food (Admin only)
- `GET /api/orders/my` - Get user's order history (Authenticated)
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - Login user

All endpoints include the new custom fields and work correctly! ✅
