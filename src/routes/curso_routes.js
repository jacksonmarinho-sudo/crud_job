import cursocontroller from "../controller/curso_controller.js";
import { Router } from 'express';

const cursoRoutes = Router();
cursoRoutes.post("/curso", cursocontroller.createcursocontroller);

cursoRoutes.get("/curso", cursocontroller.readAllcursocontroller);

cursoRoutes.delete("/curso/:id", cursocontroller.deletecursocontroller);

cursoRoutes.put("/curso/:id", cursocontroller.updatecursocontroller);

export default cursoRoutes;