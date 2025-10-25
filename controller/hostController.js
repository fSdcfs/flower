

const Product=require("../model/Product");

//home-page
exports.getHomePage=(req,res,next)=>{
console.log("home-page",req.session)


Product.find()
.then(Product=>{
  res.render("home",{
    Product,
    isLoggedIn:req.isLoggedIn
  })
})

};


//host page add 

exports.getHost=(req,res,next)=>{
console.log("hos get")
res.render("host/edit",{
  editing:false,
  item:{},
 

})
};


exports.postHost=(req,res,next)=>{
console.log("post host",req.body)
const { eventName, location, imageUrl, price, notes}=req.body;
const newProduct=new Product({eventName, location, imageUrl, price, notes})
newProduct.save()
.then(()=>{
  res.redirect("/store")
})
};


//admin pannel
exports.getAdmin=(req,res,next)=>{
console.log("admin")
Product.find()
.then(Product=>{
  res.render("host/admin",{
    Product,
    isLoggedIn:req.isLoggedIn
  })
})
};



//edit

exports.getEdit=(req,res,next)=>{
console.log("get edit")
const itemId=req.params.itemId;
const editing=req.query.editing ==='true';
console.log("came to edit :",itemId,editing)
Product.findById(itemId)
.then(product=>{
  if(!product){
    console.log("error in edit")
    res.redirect("/admin")
  }else{
    res.render("host/edit",{
      editing:editing,
      item:product,
      isLoggedIn:req.isLoggedIn

    })

  }
})

};

exports.postEdit=(req,res,next)=>{
console.log("post edit")
const { eventName, location, imageUrl, price, notes,_id}=req.body;
Product.findById(_id)
.then((product)=>{
  
    product.eventName=eventName;
    product.location=location;
    product.imageUrl=imageUrl;
    product.price=price;
    product.notes=notes;

    product.save()
    .then((result)=>{
      console.log("done edit post :",result)
      res.redirect("/admin")
    })
    .catch(err=>{
      console.log("error in edit:",err)
    })
    
  
})

};




//admin delete

exports.postAdmindelete=(req,res,next)=>{
console.log("delete for host")
const itemId=req.params.itemId;
console.log("came to host delete",itemId)
Product.findByIdAndDelete(itemId)
.then(()=>{
  console.log("delete don /host")
  res.redirect("/admin")
})
};


// pannle

exports.getpannel=(req,res,next)=>{
console.log("pannel")
res.render("host/pannel",{
  isLoggedIn:req.isLoggedIn
})
};