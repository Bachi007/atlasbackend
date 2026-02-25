var express = require('express');
var router = express.Router();
var Product=require('../models/product');
var Cart=require('../models/cart');
router.get("/products",(req,res)=>{
  Product.find({})//fetching all data in Product collection
  .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err))
})

router.get("/product/:pid",(req,res)=>{
  Product.findOne({_id:req.params.pid})
   .then((docs)=>res.send(docs))
  .catch((err)=>console.log(err))
})


router.post("/addproduct",(req,res)=>{
  Product.create(req.body)
  .then((docs)=>res.send({"status":"Product added!.."}))
  .catch((err)=>console.log(err));
})

router.post("/insertMany",(req,res)=>{
  Product.insertMany(req.body)
   .then(()=>res.send({"status":"Products added!.."}))
  .catch((err)=>console.log(err));
})

router.delete("/deleteProduct/:pid",(req,res)=>{
  var pid=req.params.pid;
  Product.deleteOne({_id:pid})
   .then(()=>res.send({"status":"Product Deleted!.."}))
  .catch((err)=>console.log(err));
})
//http://localhost:4300/lessthan?min=20000&max=70000
router.get("/lessthan",(req,res)=>{
    var maxprice=req.query.price;
    Product.find({productPrice:{$lt:maxprice}})
    .then((docs)=>res.send(docs))
    .catch((err)=>console.log(err));
})

router.get("/sort",(req,res)=>{
 
  var {orderby,order}=req.query;
  var sortObj={[orderby]:order=="asc"?1:-1};
  
  Product.find().sort(sortObj)
  .then((docs)=>res.send(docs))
    .catch((err)=>console.log(err));

})

router.patch("/update",(req,res)=>{
  Product.findOneAndUpdate({_id:req.body._id},{...req.body})
  .then(()=>res.send({"status":"updated successfully"}))
  .catch((err)=>console.log(err))
})

//Cart APIS

router.get("/mycart/:uid",(req,res)=>{
  Cart.find({userId:req.params.uid})
  .then((docs)=>res.send(docs))
  .catch(err=>console.log(err));
})

router.post("/addtocart",(req,res)=>{
  Cart.create(req.body)
   .then(()=>res.send({"status":"add to cart successfully"}))
  .catch((err)=>console.log(err))
})

router.delete("/deleteItem/:cid",(req,res)=>{
    Cart.deleteOne({_id:req.params.cid})
     .then(()=>res.send({"status":"deleted successfully"}))
  .catch((err)=>console.log(err))
})

router.get("/productanalysis/:pid",(req,res)=>{
  Cart.find({productId:req.params.id})
  .then((data)=>res.send(data))
  .catch(err=>console.log(err));
})






module.exports = router;
