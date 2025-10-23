import mongoose from "mongoose";

const StorageScheme = new mongoose.Schema({
        url : {
            type: String
        },
        filename: {
            type: String
        }
    }
    ,
    {
        timestamps: true,      //crea createAt , updateAt
        versionKey: false
    }

)

export default mongoose.model("storage", StorageScheme);