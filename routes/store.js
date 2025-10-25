const express=require("express");
const storeRouter=express.Router();

const{ getStore }=require("../controller/storeController");

storeRouter.get('/store',getStore);

module.exports=storeRouter;
