import mongoose, { Schema, model } from "mongoose";
const UserSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    address: {
        type: String,
        required: true
    },
    pin: {
        type: Number,
        required: true
    }
}, { timestamps: true });
export const User = mongoose.models.User || model('User', UserSchema);
