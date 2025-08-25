import { Request ,Response } from "express";
import { PrismaClient } from "@prisma/client";
import { hashPassword , comparePasswords } from "../utils/hash";
import { generateToken } from "../utils/jwt";


const prisma = new PrismaClient();

export const register = async (req: Request ,res:Response) => {
    const {email ,password} = req.body;

    const existingUser = await prisma.user.findUnique({where: {email}});
   
    if(existingUser) return res.status(400).json({message: "user already exists"});

    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
        data: {email , password: hashedPassword}
    });

    res.status(201).json({message:"user registered successfully"});  
};

export const login  = async (req:Request , res: Response) => {
    console.log(" login controller called");
    const {email ,password} = req.body;

    const user = await prisma.user.findUnique({where: {email}});
    if (!user) return res.status(400).json({message:"Invalid Credentials"});

    const isMatch = await comparePasswords(password , user.password);
    if(!isMatch) return res.status(400).json({message : "invalid Credentials"});

    const token = generateToken(user.id);
    res.json({token});

};