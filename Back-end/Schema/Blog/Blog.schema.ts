import mongoose,{Document, model , Schema} from "mongoose";

export interface BlogDocument extends Document {
    title:string;
    description:string;
    author:string;
}

const BlogSchema = new Schema<BlogDocument>({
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
},{timestamps:true});

export const Blog = mongoose.models.Blog as mongoose.Model<BlogDocument> || model<BlogDocument>('Blog', BlogSchema);
