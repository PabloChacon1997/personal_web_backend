import { Router } from "express";

import { UserController } from '../controllers/user.controller';
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { UserService } from "../services/user.service";
import { upload } from "../middlewares/upload.middleware";


export class UserRoutes {
  static get routes():  Router {
    const router = Router();
    const userService = new UserService()
    const userController = new UserController(userService);

    router.get('/me',[AuthMiddleware.authenticate], userController.getMe);
    router.get('/',[AuthMiddleware.authenticate], userController.getUsers);
    router.post('/',[AuthMiddleware.authenticate, upload('avatar')], userController.createUser);
    router.put('/:id',[AuthMiddleware.authenticate, upload('avatar')], userController.updateUser);
    router.delete('/:id',[AuthMiddleware.authenticate, upload('avatar')], userController.deleteUser);

    return router;
  }
}