//login
exports.getlogin=(req,res,next)=>{
console.log("get login")
res.render("login/login",{
  isLoggedIn:false
})
}




exports.postLogin=(req,res,next)=>{
  console.log("came to postlogin",req.body)
  
  req.session.isLoggedIn=true
  res.redirect("/")
}




//logout
exports.postLogout=(req,res,next)=>{
console.log("post edit")
req.session.destroy(()=>{
  res.redirect("/login")
})
};