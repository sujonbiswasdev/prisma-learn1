import express from 'express'
import { CommentController } from './comment.controller'
import { auth, UserRole } from '../../middleware/auth'
const router =express.Router()
router.get("/",CommentController.getCommentById)

router.post(
    "/",
    auth(UserRole.USER, UserRole.ADMIN),
    CommentController.createComment
)


export const commentRouter={
    router
}

