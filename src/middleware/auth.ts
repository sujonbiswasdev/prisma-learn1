import { NextFunction, Request, Response } from "express"
import {auth as betterAuth}  from "../lib/auth"

export enum UserRole{
    USER="USER",
    ADMIN="ADMIN"
}
declare global {
    namespace Express{
        interface Request{
            users?:{
                id:string,
                email:string,
                name:string,
                role:string,
                emailVerified:boolean
            }
        }
    }
}

export const auth=(...roles:UserRole[])=>{
   return async (req:Request,res:Response,next:NextFunction)=>{
        console.log("middleware")
        console.log(roles)
    try {
            // get user session
        const session = await betterAuth.api.getSession({
          headers: req.headers as any
       });
       if(!session){
        return res.json(401).json({sucess:false,message:"you are not authorize"})
       }
       if(!session.user.emailVerified){
        return res.json(403).json({sucess:false,message:"email verification require. please verify your email"})
       }
       req.users={
        id:session.user.id,
        email:session.user.email,
        name:session.user.name,
        role:session.user.role as string,
        emailVerified:session.user.emailVerified
       }
       if(roles.length && !roles.includes(req.users.role as UserRole)){
        return res.status(401).json({sucess:false,message:"your permission not allow"})
       }
        next()
    } catch (error) {
        console.log(error)
        
    }
     }
}