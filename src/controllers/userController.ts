import { Request, Response } from "express";
import { userService } from "../services/userService";

export const userController = {
  create(req: Request, res: Response) {
    try {
      const user = userService.create(req.body);
      return res.status(201).json(user);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  },

  list(req: Request, res: Response) {
    return res.json(userService.list());
  },

  del(req: Request, res: Response){
    return ;
  }
};