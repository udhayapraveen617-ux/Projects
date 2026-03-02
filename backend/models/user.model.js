import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    name: String,
    phone: {
        type: String,
        unique: true
    },
       user_id: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
        required: true
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String
    },
    balance: {
        type: Number,
        default: 0
    }
}); 
const User = mongoose.model('User', userSchema);
export default User;


