import mongoose, {Schema} from "mongoose";

const todoSchema = new Schema({
    title: String,
    description: String,
    isCompleted: Boolean
}, { timestamps: true });



export default  mongoose.model('Todos', todoSchema);
