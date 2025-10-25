const express=require("express");
const homeRouter=express.Router();

const { getHomePage }=require("../controller/hostController");

homeRouter.get('/',getHomePage);


module.exports=homeRouter;
