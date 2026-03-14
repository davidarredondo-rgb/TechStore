import{Router} from "express";

export default function phoneRoutes(controller){
    const router = Router();

    router.post("/phones", (req ,res) => controller.create(req ,res));
    router.get("/phones", (req , res) => controller.getAll(req ,res));

    return router;
}