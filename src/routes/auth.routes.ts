import  express, {Request,Response} from "express";
import { createToken, verifyToken } from "../utils/jwtl.utils";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router()

router.post('/login', (req: Request, res:Response )=>{
     const username = req.body.username as string
     const accessToken = createToken(username)
     res.json({accessToken:accessToken})
})


router.get('/login',authMiddleware,(req: Request, res:Response )=>{
    res.send((req as any).user)
})

export default router;