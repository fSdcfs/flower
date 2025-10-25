const express=require("express");
const logInandlogOutRouter=express.Router();

const { postLogout, getlogin, postLogin }=require("../controller/loginController");


logInandlogOutRouter.get('/login',getlogin);

logInandlogOutRouter.post('/login',postLogin);



//logout
logInandlogOutRouter.post('/logout',postLogout);


module.exports=logInandlogOutRouter;