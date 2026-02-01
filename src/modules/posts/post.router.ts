import {Router } from "express";
import { postController } from "./post.controller";
import { auth, UserRole } from "../../middleware/auth";


const router = Router()

router.get(
    "/my-stats",
    auth(UserRole.ADMIN),
    postController.getStats
)

router.get(
    "/",
    postController.getAllPost
)


router.get(
    "/my-post",postController.getMyPosts
)


router.post("/",auth(UserRole.ADMIN,UserRole.USER),postController.createPost)

router.get(
    "/my-posts",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.getMyPosts
)

router.put(
    "/:postId",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.updatePost
)

router.delete(
    "/:postId",
    auth(UserRole.USER, UserRole.ADMIN),
    postController.deletePost
)


router.get(
    "/:postId",
    postController.getPostById
)

export const postRouter = {
    router
}