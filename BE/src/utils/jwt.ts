import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET!;

export const generateToken = (userId: number) => {
    return jwt.sign({userId} , secret, {expiresIn: '1d'});
};