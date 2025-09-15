const mongoose = require('mongoose');
const otpSchema=new mongoose.Schema({
  otpCode:{
    type:String,
  },
  expiresIn:{
    type:Number,
    default:0,
  }
},{
  timestamps:true,
})
const userSchema=new mongoose.Schema({
  fullName:{
    type:String,
    minLength:3,
    maxLength:25,
    trim:true
  },
  email:{
    type:String,
    minLength:9,
    maxLength:150,
    trim:true,
  },
  mobile:{
    type:String,
    required:true,
    minLength:11,
    trim:true,
    unique:true
  },
  OTP:{
    type: otpSchema,
  },
  verification:{
    type:Boolean,
    default:false,
  }
},{
  timestamps: true,
  versionKey: false
})

const Users=mongoose.model('Users',userSchema);
module.exports= Users;