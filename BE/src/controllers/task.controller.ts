import { NextFunction, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getTasks = async (req:Request ,res:Response , next:NextFunction) => {
    const userId = req.user!.id;
    const tasks = await prisma.task.findMany({where: {userId}});
    res.json(tasks);
};

export const createTask = async (req:Request , res:Response) => {
    const userId = req.user!.id;
    const {title} = req.body;

    const task = await prisma.task.create({
        data: {title , userId}
    });

    res.status(201).json(task);
};


export const updateTask = async (req:Request , res: Response) => {
    const userId = req.user!.id;
    const {id} = req.params;
    const {title , completed} = req.body;

    const existing = await prisma.task.findUnique({where: {id: Number(id)}});

    if(!existing || existing.userId !==userId)
        return res.status(403).json({message:'Forbidden'});

    const updated = await prisma.task.updateManyAndReturn({
        where: {id:Number(id)},
        data: {title , completed}
    });

    res.json(updated);
}


export const deleteTask = async (req:Request , res:Response) => {
    const userId = req.user!.id;
    const {id} = req.params;

    const existing = await prisma.task.findUnique({where: {id: Number(id)}});

    if(!existing || existing.userId !== userId)
        return res.status(403).json({message:'Forbidden'});

    await prisma.task.delete({where: {id: Number(id)}});
    res.status(204).send();
}

