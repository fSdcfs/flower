
const Product=require("../model/Product");
const Cart=require("../model/Cart");


//store

exports.getStore=(req,res,next)=>{
console.log("get store")
Product.find()
.then(Product=>{
  res.render("store/store",{
    Product,
    isLoggedIn:req.isLoggedIn
  })
})
};



//cart
exports.getCart = (req, res, next) => {
  console.log("get cart");
  Cart.find()
    .populate("productId")
    .then(cart => {
      const gotCart = cart.map(entry => entry.productId);
      res.render("store/cart", {
        cart: gotCart,
        isLoggedIn: req.isLoggedIn
      });
    })
    .catch(err => {
      console.error("❌ Error loading cart:", err);
      res.redirect("/store");
    });
};


//post cart

exports.postCart = (req, res, next) => {
  console.log("post cart");

  const productId = req.body.productId;
  

  

  Cart.findOne({ productId: productId})
    .then(cart => {
      if (cart) {
        console.log("already in cart");
        return res.redirect("/cart");
      } else {
        const newCart = new Cart({ productId:productId});
        return newCart.save().then(() => {
          res.redirect("/store");
        });
      }
    })
    .catch(err => {
      console.error("❌ Error saving to cart:", err);
      res.redirect("/store");
    });
};




// cart details


exports.getDetails=(req,res,next)=>{
console.log("details get")
const productId=req.params.productId;
console.log("came to details:",productId)
Product.findById(productId)
.then(product=>{
  if(!product){
    console.log("error in finding product ")
    res.redirect("/store")
  }else{
    res.render("store/details",{
      item:product,
      isLoggedIn:req.isLoggedIn
    })
  }
})
};



////cart delete

exports.postCartDelete=(req,res,next)=>{
console.log("cart delete")
const itemId=req.params.itemId;
console.log("came to remove cart",itemId)
Cart.findOneAndDelete({productId:itemId})
.then(product=>{
  if(!product){
    console.log("delete  not done in cart")
  }else{
    res.redirect("/cart")
  }
})
};