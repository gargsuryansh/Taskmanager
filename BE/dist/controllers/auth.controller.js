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
exports.login = exports.register = void 0;
const client_1 = require("@prisma/client");
const hash_1 = require("../utils/hash");
const jwt_1 = require("../utils/jwt");
const prisma = new client_1.PrismaClient();
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    const existingUser = yield prisma.user.findUnique({ where: { email } });
    if (existingUser)
        return res.status(400).json({ message: "user already exists" });
    const hashedPassword = yield (0, hash_1.hashPassword)(password);
    const user = yield prisma.user.create({
        data: { email, password: hashedPassword }
    });
    res.status(201).json({ message: "user registered successfully" });
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log(" login controller called");
    const { email, password } = req.body;
    const user = yield prisma.user.findUnique({ where: { email } });
    if (!user)
        return res.status(400).json({ message: "Invalid Credentials" });
    const isMatch = yield (0, hash_1.comparePasswords)(password, user.password);
    if (!isMatch)
        return res.status(400).json({ message: "invalid Credentials" });
    const token = (0, jwt_1.generateToken)(user.id);
    res.json({ token });
});
exports.login = login;
