import mongoose from "mongoose";
const userschema=new mongoose.Schema ({
  nom: {
    type: String,
    required:true,
  },
  telephone: {
    type: Number,
    required: true,
  },
   groupeSanguin : {
    type: String,
    enum:["A+","A-","B+","B-","AB+","AB-","O+","O-"],
    required: true,
  },
 email: {
    type: String,
    required: true,
  },
 sexe: {
    type: String,
    enum: ["masculin", "feminin"],
    required: true,
  },
 motdePasse: {
    type: String,
    required: true,
  },
   role: {
    type: String,
    enum:["Donneur","Patient","Hopital"],
    default:"donneur",
  },


});

export default mongoose.model("user",userschema);