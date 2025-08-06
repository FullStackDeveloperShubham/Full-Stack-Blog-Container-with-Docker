import mongoose, { model, Schema } from "mongoose";
const BlogSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true
    }
}, { timestamps: true });
export const Blog = mongoose.models.Blog || model('Blog', BlogSchema);
