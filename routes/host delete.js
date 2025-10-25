const express=require("express");
const deleteRouter=express.Router();

const { postAdmindelete }=require("../controller/hostController");

deleteRouter.post('/delete/:itemId',postAdmindelete);

module.exports=deleteRouter;