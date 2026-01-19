import { Post } from "../../../generated/prisma/client";
import { prisma } from "../../../lib/prisma";

const createPost =async (data:Omit<Post,"id"|"createAt"|"updateAt"|"authorid">,userid:string)=>{
    const result = await prisma.post.create({
        data:{
            ...data,
        authorid:userid
        }
    })

    return result

}
export const postService = {
    createPost
}