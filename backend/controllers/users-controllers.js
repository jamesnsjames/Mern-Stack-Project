const {v4:uuid}=require('uuid')
const HttpError=require('../modals/http-error')
const {validationResult}= require('express-validator')
const User=require('../modals/user')
const bcrypt= require('bcryptjs')
const jwt = require('jsonwebtoken')

const getUsers= async (req,res,next)=>{

    let users
    try{
users= await User.find({},'-password')}
catch(err){
    const error= new HttpError('failed',500)
    return next(error)
}

return res.json({users:users.map(user => user.toObject({getters:true}))})
}

const login= async (req,res,next)=>{
const {email,password}=req.body

let existingUser
try{
    existingUser= await User.findOne({email:email})
}catch(err){
    const error=new HttpError('failed',404)
    return next(error)
}


if(!existingUser )
{const error=new HttpError('failed',401)

    return next(error)

}


let isValidPassword=false
try{
isValidPassword=await bcrypt.compare(password,existingUser.password)
}
catch(err){
    const error=new HttpError('failed',500)
    return next(error)
}

if(!isValidPassword){
    const error=new HttpError('failed',401)

    return next(error)
}


let token

try{

token =  jwt.sign({userId:existingUser.id,email:existingUser.email},process.env.JWT_KEY,{'expiresIn':'1h'})
}

catch(err){
    const error=new HttpError('failed',500)
}







res.json({userId:existingUser.id,email:existingUser.email,token:token})






}


const signup= async (req,res,next)=>{

 const errors= validationResult(req)

    if(!errors.isEmpty()){
        console.log(errors)
        return next(new HttpError('invalid email or password',422))
    }


const {name,email,password}=req.body
let existingUser
try{
    existingUser= await User.findOne({email:email})
}catch(err){
    const error=new HttpError('failed',404)
    return next(error)
}
if(existingUser){
    const error= new HttpError('user already exists',404)
    return next(error)
}

let hashedPassword
try{
hashedPassword= await bcrypt.hash(password,12)
}
catch(err){
    const error=new HttpError('failed',500)


    return next(error)
}
const createdUser= new User({
    name,
    email,
    image:req.file.path,
    password:hashedPassword,
    places:[]
})


try{
await createdUser.save()}
catch(err){
    const error = new HttpError('failed',500)

    return next(error)
}




let token

try{

token =  jwt.sign({userId:createdUser.id,email:createdUser.email},process.env.JWT_KEY,{'expiresIn':'1h'})
}

catch(err){
    const error=new HttpError('failed',500)
}


res.status(201).json({userId:createdUser.id,email:createdUser.email,token:token})
}

exports.getUsers=getUsers

exports.login=login

exports.signup=signup
