import { Router } from "express";
import { userController } from "../controllers/userController";

const router = Router();

router.post("/users", userController.create);
router.get("/users", userController.list);
router.delete("/users", userController.del);

export default router;