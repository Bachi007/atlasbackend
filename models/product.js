var mongoose=require('mongoose');

var productSchema=mongoose.Schema({
    productName:{type:String,required:true},
    productPrice:{type:Number,required:true},
    productDescription:{type:String,required:true},
    productImage:{type:String,required:true}
})

module.exports=mongoose.model('Product',productSchema);