const express=require("express");
const hostRouter=express.Router();

const { getHost, postHost, getAdmin, getpannel }=require("../controller/hostController");

hostRouter.get('/host',getHost,);

hostRouter.post('/host',postHost);

hostRouter.get('/admin',getAdmin);

hostRouter.get("/pannel",getpannel);



exports.hostRouter=hostRouter;