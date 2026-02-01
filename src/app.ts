import express, { Application } from 'express'
import { postRouter } from './modules/posts/post.router'
import { toNodeHandler } from "better-auth/node";
import { auth } from './lib/auth';
import cors from 'cors'
import { commentRouter } from './modules/comments/comment.router';
import errorHandler from './middleware/globalErrorHandler';
import { notFound } from './middleware/notFound';
const app:Application = express()

// middleware
app.use(express.json())
app.use(cors({
    origin:process.env.APP_URL || 'http://localhost:4000',
    credentials:true
}))

//better auth
app.all('/api/auth/*splat', toNodeHandler(auth));

app.use("/posts",postRouter.router)
app.use("/comments",commentRouter.router)

app.use(errorHandler)
app.use(notFound)

export default app