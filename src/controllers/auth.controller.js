import * as userServices from "../services/user-services.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const saltrounds=10;

export const register = async(req ,res)=>{
    try{
        const {email,telephone}=req.body;
        const userExist= await userServices.findOneUser({email});

          if (userExist) return res.status(400).json({message:"un utilisateur avec cet email existe deja "});

          const userWithPhone = await userServices.findOneUser({telephone});

        if (userWithPhone) return res.status(400).json({message:"un utilisateur avec ce numero de telephone existe deja"});
                    
        const hashedPassword= await bcrypt.hash(req.body.motdePasse,saltrounds)
        const user= await userServices.createUSer({...req.body,motdePasse:hashedPassword})

        return res.status(201).json({message:"utilisateur creer avec succes", data:user});
    } catch(error){
        return res.status(500).json({message:"une erreur est survenu",error});
    }
};

export const login = async(req,res)=>{
    try {
        const {email,motdePasse}=req.body;
        const user= await userServices.findOneUser({email});
        if (!user)return res.status(400).json({message:"email ou mot de passe invalide"});
        //verification du mot de passe
        const motdePasseValide= await bcrypt.compare(motdePasse,user.motdePasse);
        if(!motdePasseValide)return res.status(400).json({message:"email ou mot de passe invalide"});

        const token=jwt.sign({user},process.env.JWT_TOKEN_KEY,{expiresIn:process.env.JWT_EXPIRE_TIME})
        return res.status(200).json({message:"authentifier avec succes",data:user,token})

    }
     catch(erreur){
        return res.status(500).json({message:"une erreur est survenu",erreur});
    }
}