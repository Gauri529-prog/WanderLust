const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  image: {
    filename: { type: String },
    url: {
      type: String,
      default: "https://plus.unsplash.com/premium_photo-1666265073747-c23325339d06"
    },

},
   
    price:{
      type:Number,
      min:0
    },

    location:String,
    country:String

});
const Listing = mongoose.model("Listing",listingSchema);
module.exports=Listing;