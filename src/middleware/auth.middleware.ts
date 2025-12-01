import { Request,Response,NextFunction } from "express";
import { verifyToken } from "../utils/jwtl.utils";

export function authMiddleware(req:Request,res:Response,next:NextFunction){
    const authHeader= req.headers.authorization
    console.log(authHeader)
    if (!authHeader){
        return res.status(401).json({message:"Authorization Header Missing"});
    }
    const token = authHeader?.split(" ")[1]
    if (!token) {
        return res.status(401).json({ message: "Token missing" });
    }
    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(403).json({ message: "Invalid or expired token" });
    }
    (req as any).user = decoded;
    next();

}
