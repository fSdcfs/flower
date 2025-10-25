const express=require("express");
const detailsRouter=express.Router();

const{ getDetails }=require("../controller/storeController");

detailsRouter.get('/details/:productId',getDetails);

module.exports=detailsRouter;