import { Request, Response } from "express";
import { postService } from "./post.service";
import { PostStatus } from "../../../generated/prisma/enums";
import paginationSortingHelper from "../../helpers/paginationSortingHelper";
import { UserRole } from "../../middleware/auth";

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

const getAllPost = async (req: Request, res: Response) => {
    try {
        const { search } = req.query
        const searchString = typeof search === 'string' ? search : undefined

        const tags = req.query.tags ? (req.query.tags as string).split(",") : [];


        // true or false
        const isFeatured = req.query.isFeatured
            ? req.query.isFeatured === 'true'
                ? true
                : req.query.isFeatured === 'false'
                    ? false
                    : undefined
            : undefined

        const status = req.query.status as PostStatus | undefined

        const authorId = req.query.authorId as string | undefined

        const { page, limit, skip, sortBy, sortOrder } = paginationSortingHelper(req.query)
        console.log(page,limit,skip)

        const result = await postService.getAllPost({ search: searchString, tags, isFeatured, status, authorId, page, limit, skip, sortBy, sortOrder })
        res.status(200).json(result)
    } catch (e) {
        res.status(400).json({
            error: "Post creation failed",
            details: e
        })
    }
}

const getPostById = async (req: Request, res: Response) => {
    try {
        const { postId } = req.params;
        if (!postId || Array.isArray(postId)) {
            throw new Error("Post Id is required!")
        }
        const result = await postService.getPostById(postId);
        res.status(200).json(result)
    } catch (e) {
        res.status(400).json({
            error: "Post creation failed d",
            details: e
        })
    }
}

const getMyPosts = async (req: Request, res: Response) => {
    console.log(req)
    try {
        const user = req.users;
        if (!user) {
            throw new Error("You are unauthorized!")
        }
        console.log("User data: ", user)
        const result = await postService.getMyPosts(user.id);
        res.status(200).json(result)
    } catch (e) {
        console.log(e)
        res.status(400).json({
            error: "Post fetched failed",
            details: e
        })
    }
}

const updatePost = async (req: Request, res: Response) => {
    try {
        const user = req.users;
        if (!user) {
            throw new Error("You are unauthorized!")
        }

        const { postId } = req.params;
        const isAdmin = user.role === UserRole.ADMIN
        const result = await postService.updatePost(postId as string, req.body, user.id, isAdmin);
        res.status(200).json(result)
    } catch (e) {
        const errorMessage = (e instanceof Error) ? e.message : "Post update failed!"
        res.status(400).json({
            error: errorMessage,
            details: e
        })
    }
}

const deletePost = async (req: Request, res: Response) => {
    try {
        const user = req.users;
        if (!user) {
            throw new Error("You are unauthorized!")
        }

        const { postId } = req.params;
        const isAdmin = user.role === UserRole.ADMIN
        const result = await postService.deletePost(postId as string, user.id, isAdmin);
        res.status(200).json(result)
    } catch (e) {
        const errorMessage = (e instanceof Error) ? e.message : "Post delete failed!"
        res.status(400).json({
            error: errorMessage,
            details: e
        })
    }
}

const getStats = async (req: Request, res: Response) => {
    try {
        console.log('data')
        const result = await postService.getStats();
        res.status(200).json(result)
    } catch (e) {
        const errorMessage = (e instanceof Error) ? e.message : "Stats fetched failed!"
        res.status(400).json({
            error: errorMessage,
            details: e
        })
    }
}


export const postController={
    createPost,
    getAllPost,
    getPostById,
    getMyPosts,
    updatePost,
    deletePost,
    getStats
}