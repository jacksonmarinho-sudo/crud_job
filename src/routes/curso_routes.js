import cursocontroller from "../controller/curso_controller.js";
import { Router } from 'express';

const cursoRoutes = Router();
cursoRoutes.post("/curso", cursocontroller.createcursocontroller);

cursoRoutes.get("/curso", cursocontroller.readAllcursocontroller);



export default cursoRoutes;