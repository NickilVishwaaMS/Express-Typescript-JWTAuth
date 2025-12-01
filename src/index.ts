import express, { Request, Response} from "express";
import router from "./routes/auth.routes"
import dotenv from "dotenv";

dotenv.config();


const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from Express + TypeScript!");
});

const authRouter = router


app.use('/auth',authRouter)

app.listen(3000)