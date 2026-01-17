import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    name: {type: String,required: true},
    description: {type: String,required: true},
    price: {type: Number,required: true},
    image: {type: String,required: true},
    category: {type: String,required: true},
    isVeg: {type: Boolean, default: true},
    spiceLevel: {type: String, enum: ['mild', 'medium', 'hot'], default: 'medium'}
})

const foodModel = mongoose.model.food || mongoose.model("food",foodSchema);

export default foodModel;