"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTasks = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getTasks = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.user.id;
    const tasks = yield prisma.task.findMany({ where: { userId } });
    res.json(tasks);
});
exports.getTasks = getTasks;
const createTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.user.id;
    const { title } = req.body;
    const task = yield prisma.task.create({
        data: { title, userId }
    });
    res.status(201).json(task);
});
exports.createTask = createTask;
const updateTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.user.id;
    const { id } = req.params;
    const { title, completed } = req.body;
    const existing = yield prisma.task.findUnique({ where: { id: Number(id) } });
    if (!existing || existing.userId !== userId)
        return res.status(403).json({ message: 'Forbidden' });
    const updated = yield prisma.task.updateManyAndReturn({
        where: { id: Number(id) },
        data: { title, completed }
    });
    res.json(updated);
});
exports.updateTask = updateTask;
const deleteTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.user.id;
    const { id } = req.params;
    const existing = yield prisma.task.findUnique({ where: { id: Number(id) } });
    if (!existing || existing.userId !== userId)
        return res.status(403).json({ message: 'Forbidden' });
    yield prisma.task.delete({ where: { id: Number(id) } });
    res.status(204).send();
});
exports.deleteTask = deleteTask;
