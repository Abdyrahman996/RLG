import User from "../model/User.js" ;
import bscrypt from "bcrypt"
import { validationResult } from "express-validator";
import jwt from 'jsonwebtoken';
function generateaccesToken(id){
    const secret_key = process.env.secret_key
    return jwt.sign({id},secret_key,{expiresIn:"24h"})
}

class AuthController {

    async register(req,res){
        try{

            const error = validationResult(req) 
            if(!error.isEmpty){
                return res.status(400).json({message:"ошибка при регистрации".error})
            }

            const {username,password} = req.body
            const condidate = await User.findOne({username})
            if(condidate){
               return res.status(400).json({message:"такой пользователь уже существует"})
            }
            const hashpassword = bscrypt.hashSync(password, 3)
            console.log(hashpassword);
            const user = new User({username,password:hashpassword})
            user.save()
            res.json(user).status(200)
        }catch(e){
            console.log(e);
            res.json({message:e})
        }
    }
    async login(req,res){
        try{

            const {username,password} = req.body
            const condidate = await User.findOne({username})
            if(!condidate){
               return res.status(400).json({message:"такой пользователь уже существует"})
            }
            const validPassword = bscrypt.compareSync(password,condidate.password)
            if(!validPassword){
                return res.status(400).json({message:"пароль не совпадает"})
            }
            const token  = generateaccesToken(condidate.id)
            return res.json({token})

        }catch(e){
            console.log(e);
            res.json({message:e})
        }
    }
    async getAll(req,res){
        res.message("fdsfs")
        try{
            const users = await User.find()
            res.json()
        }catch(e){
            console.log(e);
            res.json({message:e})
        }
    }
}

export default new AuthController()