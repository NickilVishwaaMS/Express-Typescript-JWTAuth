import { NextFunction } from "express"
import jwt from "jsonwebtoken"

export function createToken(username: string)
{
    const user = {name:username}
    return jwt.sign(user,process.env.ACCESS_TOKEN_SECRET as string)
}

export function verifyToken(token: string) {
    try {
        const decoded = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET as string
        );
        return decoded;
    } catch (error) {
        return null;
    }
}
