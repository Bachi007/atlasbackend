var express = require('express');
var router = express.Router();
var User=require('../models/user');
var bcrypt=require('bcrypt');
var jwt=require('jsonwebtoken');
var nodemailer=require('nodemailer')
router.post("/registration",(req,res)=>{

  User.findOne({username:req.body.username})
  .then(async(data)=>{
    if(data){
      res.send({"status":"user already existed"})
    }
    else{
        User.create(
        {
          ...req.body,
          password:await bcrypt.hash(req.body.password,10)
        }
      )
      .then(()=>res.send({"status":"user registration successful"}))
      .catch((err)=>console.log(err))

        var transporter=nodemailer.createTransport({
          service:'gmail',
          auth:{
            user:'chitturi.bhaskarasai@gmail.com',
            pass:process.env.passkey
          }
        })
        var mailOptions={
          from:'chitturi.bhaskarasai@gmail.com',
          to:req.body.email,
          subject:'Registration successful',
          text:`Hey ${req.body.username} your registration with DRF is successful and
            with password : ${req.body.password}`
        }
        transporter.sendMail(mailOptions,(err)=>{
          if(err){
            console.log(err)
          }
          else{
            console.log("Email Sent :)");
          }
        })

    }
  })

})

router.post("/login",(req,res)=>{

  User.findOne({username:req.body.username})
  .then(async(dbuser)=>{
    if(dbuser){
        if(await bcrypt.compare(req.body.password,dbuser.password)){
          
          const jwttoken=jwt.sign({userId:dbuser._id},process.env.SECRET,{expiresIn:'1h'});

          res.send({"status":"Login Success",
                    "token":jwttoken,"userId":dbuser._id,
                    "role":dbuser.role})
        }
        else{
          res.send({"status":"Incorrect username/password"})
        }
    }
    else{
      res.send({"status":"user not found"})
    }
  })

})











module.exports = router;
