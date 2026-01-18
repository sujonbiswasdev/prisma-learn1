import { prisma } from "./lib/prisma";

async function run() {
    // const createUser = await prisma.user.create({
    //     data:{
    //         name:"sujon biswas",
    //         email:"sujonbiswas@gmail.com"
    //     }
    // })
    // console.log(createUser)

    // create post for user id=1
    // const createpost = await prisma.post.create({
    //     data:{
    //         title:"this is title3",
    //         content:"this is a bit content3",
    //         authorId:1
    //     }
    // })
    // console.log(createpost)

    // create profile
    // const createProfile=await prisma.profile.create({
    //     data:{
    //         bio:"this is bio ",
    //         userId:2
    //     }

    // })
    // console.log(createProfile)

    // retrive all user

    // const users = await prisma.user.findMany({
    //     // include:{
    //     //     posts:true,
    //     //     profile:true
    //     // }

    //     select:{
    //         id:true,
    //         name:true,
    //         email:true,
    //         posts:{
    //             select:{
    //                 id:true,
    //                 title:true,
    //                 content:true
    //             }
    //         },
    //         profile:{
    //             select:{
    //                 id:true,
    //                 bio:true,
    //                 authorId:true
    //             }
    //         }
    //     }
    // })
    // console.dir(users,{depth:Infinity})

    
}
run().then(async(res)=> await prisma.$connect()).catch(async(res)=>{
    await prisma.$disconnect()
     process.exit(1)})