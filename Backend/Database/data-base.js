import mongoose from 'mongoose';
export const connectdb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/form-db");
        console.log("✅ MongoDB Connected");
    } catch (err) {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    }
};
let formschema = mongoose.Schema({
    firstname: {
        type: String,
    },
    lastname: {
        type: String
    },
    rollno:{
     type: String,
     unique: true
    },
    department:{
        type: String,
    },
    cgpa:{
        type: Number
    },
    filename:{
        type:String
    }
})

const formdata = mongoose.model('forminfo', formschema);
export default formdata;
