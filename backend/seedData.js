import mongoose from 'mongoose';
import foodModel from './models/foodModel.js';
import dotenv from 'dotenv';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/food_delivery");
        
        // Clear existing data
        await foodModel.deleteMany({});
        console.log('Cleared existing food items');

        const foods = [
            {
                name: "Butter Chicken",
                description: "Tender chicken cooked in creamy tomato-based sauce with aromatic spices",
                price: 280,
                image: "header_img.png",
                category: "Rolls",
                isVeg: false,
                spiceLevel: "medium"
            },
            {
                name: "Paneer Tikka Masala",
                description: "Soft paneer cubes in a rich tomato and cream sauce with Indian spices",
                price: 250,
                image: "header_img.png",
                category: "Deserts",
                isVeg: true,
                spiceLevel: "hot"
            },
            {
                name: "Vegetable Fried Rice",
                description: "Fluffy basmati rice with mixed vegetables and Asian seasonings",
                price: 180,
                image: "vite.svg",
                category: "Pure Veg",
                isVeg: true,
                spiceLevel: "mild"
            },
            {
                name: "Tandoori Chicken",
                description: "Grilled chicken marinated in yogurt and tandoori spices",
                price: 300,
                image: "header_img.png",
                category: "Rolls",
                isVeg: false,
                spiceLevel: "medium"
            },
            {
                name: "Chole Bhature",
                description: "Fluffy fried bread served with spiced chickpea curry",
                price: 150,
                image: "vite.svg",
                category: "Salad",
                isVeg: true,
                spiceLevel: "hot"
            },
            {
                name: "Biryani - Chicken",
                description: "Fragrant basmati rice layered with tender chicken and spices",
                price: 320,
                image: "header_img.png",
                category: "Noodles",
                isVeg: false,
                spiceLevel: "medium"
            },
            {
                name: "Dal Makhani",
                description: "Black lentils slow-cooked in a creamy butter sauce",
                price: 180,
                image: "vite.svg",
                category: "Pure Veg",
                isVeg: true,
                spiceLevel: "mild"
            },
            {
                name: "Lamb Kebab",
                description: "Grilled minced lamb patties with herbs and spices",
                price: 350,
                image: "header_img.png",
                category: "Sandwich",
                isVeg: false,
                spiceLevel: "hot"
            },
            {
                name: "Aloo Gobi",
                description: "Spiced potato and cauliflower curry",
                price: 140,
                image: "vite.svg",
                category: "Pure Veg",
                isVeg: true,
                spiceLevel: "medium"
            },
            {
                name: "Fish Curry",
                description: "Fresh fish in coconut-based spiced curry",
                price: 320,
                image: "header_img.png",
                category: "Rolls",
                isVeg: false,
                spiceLevel: "hot"
            },
            {
                name: "Vegetable Samosa",
                description: "Crispy pastry filled with spiced potatoes and peas",
                price: 80,
                image: "vite.svg",
                category: "Salad",
                isVeg: true,
                spiceLevel: "mild"
            },
            {
                name: "Nihari - Chicken",
                description: "Slow-cooked chicken stew with rice",
                price: 290,
                image: "header_img.png",
                category: "Noodles",
                isVeg: false,
                spiceLevel: "medium"
            }
        ];

        await foodModel.insertMany(foods);
        console.log('✅ Successfully added 12 test food items to the database');
        console.log('\n📋 Test Data Summary:');
        console.log('- 5 Vegetarian items');
        console.log('- 7 Non-Vegetarian items');
        console.log('- Various spice levels: Mild, Medium, Hot');
        console.log('- Multiple categories: Rolls, Deserts, Pure Veg, Salad, Noodles, Sandwich');
        
        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
