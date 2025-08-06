import mongoose,{Schema,Document,model} from "mongoose";

export interface UserDocument extends Document {
    name:string;
    email:string;
    address:string;
    pin:number;
}

const UserSchema = new Schema<UserDocument>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique:true
    },
    address: {
        type: String,
        required: true
    },
    pin: {
        type: Number,
        required: true
    }
},{timestamps:true});

export const User = mongoose.models.User as mongoose.Model<UserDocument> || model<UserDocument>('User', UserSchema);
