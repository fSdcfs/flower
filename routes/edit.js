const express=require("express");
const editRouter=express.Router();

const { postEdit, getEdit }=require("../controller/hostController");

editRouter.get('/edit/:itemId',getEdit);


editRouter.post('/edit',postEdit)

module.exports=editRouter;
