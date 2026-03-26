import { Router } from "express"
import AuthController from "./controller/AuthController"
import { check } from "express-validator"
const router = new Router()
router.post("/register",[
     check("username","имя пользователя не должно быть пустым").notEmpty(),
     check("password","пароль должен быть больше 4 символов и меньше 10").isLength({min:4,max:10})
    ] ,AuthController.register)
router.post("/login", AuthController.login)
router.get("/getAllUser", AuthController.getAll)
export default router