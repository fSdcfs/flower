const express=require("express");
const cartRouter=express.Router();

const{ getCart, postCart, postCartDelete }=require("../controller/storeController");


cartRouter.get('/cart',getCart);


cartRouter.post('/cart',postCart);



//cart delete router 

cartRouter.post('/cart/delete/:itemId',postCartDelete);


module.exports=cartRouter;