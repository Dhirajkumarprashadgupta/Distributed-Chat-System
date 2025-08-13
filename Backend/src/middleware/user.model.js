import mongoose from "mongoose";
import { Profiler } from "react";

const userSchema = new mongoose.Schema(
    {
        email:{
            type: String,
            required: true,
            unique :true,
        },

        fullname:{
            type: String,
            required :true,
        },
        
        password:{
            typr: String,
            required : true,
            minlength: 6,
        },

        profilePic:{
            type: String,
            default: "",
        },
    },
    {
        timestamps: true
    }


);
const User = mongoose.model("User", userSchema);
export default User;