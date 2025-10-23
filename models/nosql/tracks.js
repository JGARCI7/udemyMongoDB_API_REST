import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const TracksScheme = new mongoose.Schema({
        name : {
            type: String
        },
        album: {
            type: String
        },
        cover:{
            type: String,
            validate: {
                validator: (req) => {
                    return true;
                },
                message: "ERROR_URL",
            },
        },
        artist:{
            name:{
                type: String,
            },
            nickname:{
                type: String,
            },
            nacionality:{
                type: String,
            },
        },
        duration:{
            start:{
                type: Number,
            },
            end:{
                type: Number,
            },
            mediaId:{
                type: mongoose.Types.ObjectId,
            },
        },
    }
    ,
    {
        timestamps: true,      //crea createAt , updateAt
        versionKey: false
    }

)
/**
 * Impplementar método propio
 */

TracksScheme.statics.findOneData = function (id) {
  const joinData = this.aggregate([
    {
      $match: {
        _id: mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "storages", //TODO Tracks --> storages
        localField: "mediaId", //TODO Tracks.mediaId
        foreignField: "_id", //TODO Straoges._id
        as: "audio", //TODO Alias!
      },
    },
    {
      $unwind: "$audio",
    }
  ]);
  return joinData;
};

TracksScheme.plugin(mongooseDelete, { overrideMethods: "all" });


export default mongoose.model("tracks", TracksScheme);