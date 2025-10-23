import mongoose from "mongoose";

const UserScheme = new mongoose.Schema({
        name : {
            type: String
        },
        age: {
            type: Number
        },
        email:{
            type: String,
            unique: true
        },
        password:{
            type: String
        },
        //dato tipo enum
        role:{
            type: ["user", "admin"],
            default: "user"
        }
    }
    ,
    {
        timestamps: true,      //crea createAt , updateAt
        versionKey: false
    }

)

export default mongoose.model("user", UserScheme);