const mongoose=require("mongoose");
const Cart=require("../model/Cart");

const productSchema=new mongoose.Schema({
eventName:{type:String,required:true},
location:{type:String,required:true},
imageUrl:{type:String},
price:{type:Number,required:true},
notes:{type:String}

});
productSchema.pre("findOneAndDelete",async function (next) {
  const productId=this.getQuery()._id
  await Cart.deleteMany({productId:productId})
  next()
  
});



module.exports=mongoose.model("Product",productSchema);


