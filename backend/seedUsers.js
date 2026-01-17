import mongoose from 'mongoose';
import userModel from './models/userModel.js';
import orderModel from './models/orderModel.js';
import foodModel from './models/foodModel.js';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const seedTestData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/food_delivery");
        
        console.log('🔄 Setting up test users and orders...\n');

        // Create test users
        const hashedPassword = await bcrypt.hash('Test@123', 10);
        
        const users = [
            {
                name: "Harsh Patel",
                email: "harsh@harshseats.com",
                password: hashedPassword,
                address: {
                    firstName: "Harsh",
                    lastName: "Patel",
                    email: "harsh@harshseats.com",
                    street: "MG Road",
                    city: "Amravati",
                    state: "Maharashtra",
                    zipcode: "444601",
                    country: "India",
                    phone: "+91-9999999999"
                }
            },
            {
                name: "Priya Singh",
                email: "priya@example.com",
                password: hashedPassword,
                address: {
                    firstName: "Priya",
                    lastName: "Singh",
                    email: "priya@example.com",
                    street: "Rajendra Nagar",
                    city: "Amravati",
                    state: "Maharashtra",
                    zipcode: "444602",
                    country: "India",
                    phone: "+91-8888888888"
                }
            }
        ];

        await userModel.deleteMany({});
        const createdUsers = await userModel.insertMany(users);
        console.log('✅ Created 2 test users:');
        console.log('   - harsh@harshseats.com');
        console.log('   - priya@example.com');
        console.log('   Password: Test@123\n');

        // Get food items for creating orders
        const foods = await foodModel.find({});
        
        // Create test orders
        const orders = [
            {
                userId: createdUsers[0]._id.toString(),
                items: [
                    {
                        _id: foods[0]._id,
                        name: foods[0].name,
                        quantity: 2,
                        price: foods[0].price,
                        image: foods[0].image
                    },
                    {
                        _id: foods[1]._id,
                        name: foods[1].name,
                        quantity: 1,
                        price: foods[1].price,
                        image: foods[1].image
                    }
                ],
                amount: (foods[0].price * 2) + foods[1].price,
                address: {
                    firstName: "Harsh",
                    lastName: "Patel",
                    email: "harsh@harshseats.com",
                    street: "MG Road",
                    city: "Amravati",
                    state: "Maharashtra",
                    zipcode: "444601",
                    country: "India",
                    phone: "+91-9999999999"
                },
                status: "Delivered",
                date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                payment: true
            },
            {
                userId: createdUsers[0]._id.toString(),
                items: [
                    {
                        _id: foods[2]._id,
                        name: foods[2].name,
                        quantity: 3,
                        price: foods[2].price,
                        image: foods[2].image
                    }
                ],
                amount: foods[2].price * 3,
                address: {
                    firstName: "Harsh",
                    lastName: "Patel",
                    email: "harsh@harshseats.com",
                    street: "MG Road",
                    city: "Amravati",
                    state: "Maharashtra",
                    zipcode: "444601",
                    country: "India",
                    phone: "+91-9999999999"
                },
                status: "Out for Delivery",
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                payment: true
            },
            {
                userId: createdUsers[1]._id.toString(),
                items: [
                    {
                        _id: foods[3]._id,
                        name: foods[3].name,
                        quantity: 1,
                        price: foods[3].price,
                        image: foods[3].image
                    },
                    {
                        _id: foods[4]._id,
                        name: foods[4].name,
                        quantity: 2,
                        price: foods[4].price,
                        image: foods[4].image
                    }
                ],
                amount: foods[3].price + (foods[4].price * 2),
                address: {
                    firstName: "Priya",
                    lastName: "Singh",
                    email: "priya@example.com",
                    street: "Rajendra Nagar",
                    city: "Amravati",
                    state: "Maharashtra",
                    zipcode: "444602",
                    country: "India",
                    phone: "+91-8888888888"
                },
                status: "Food Processing",
                date: new Date(),
                payment: false
            }
        ];

        await orderModel.deleteMany({});
        await orderModel.insertMany(orders);
        console.log('✅ Created 3 test orders:');
        console.log('   - Order 1 (Harsh): 2x Butter Chicken + 1x Paneer Tikka Masala - Delivered');
        console.log('   - Order 2 (Harsh): 3x Vegetable Fried Rice - Out for Delivery');
        console.log('   - Order 3 (Priya): 1x Tandoori Chicken + 2x Chole Bhature - Processing\n');

        console.log('🎉 Test Data Setup Complete!\n');
        console.log('📱 You can now:');
        console.log('   1. Login to the app with harsh@harshseats.com');
        console.log('   2. View order history (3 orders)');
        console.log('   3. Test Veg/Non-Veg filters');
        console.log('   4. See spice level badges on food items\n');

        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedTestData();
