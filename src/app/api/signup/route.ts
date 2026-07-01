import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
export async function POST(request:Request) {
    const body=await request.json();

    const user=await prisma.user.create({
        data:{username:body.username,
        email:body.email,
        password:body.password},

    })
    return NextResponse.json(
        {
            message:"user created successfully",
            data:user

        });
}