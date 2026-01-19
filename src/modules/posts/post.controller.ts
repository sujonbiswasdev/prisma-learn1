import { Request, Response } from "express";
import { postService } from "./post.service";

const createPost = async (req:Request,res:Response)=>{
    try {
        const user=req.users
        console.log(req.users)
        if(!user){
           return res.status(401).json({error:"unauthorize"})
        }
        const result = await postService.createPost(req.body,user.id as string)
        res.status(201).json({message:"post sucessfully",result})
    } catch (error:any) {
         res.status(400).json({message:"post failed",E:error.message})
    }

}

export const postController={
    createPost
}