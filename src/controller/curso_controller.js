
import cursoservice from "../service/curso_service.js";


async function createcursocontroller(request, response){
    const novocurso = request.body;

    try {
const cursosalvo =  await cursoservice.createcursoservice(novocurso);

     response.status(201).send(cursosalvo);
    } catch (error) {
        response.status(400).send( error.message );

    }
}

async function readAllcursocontroller(request, response) {
    try {
        const curso = await cursoservice.readAllcursosService();
        response.status(200).send(curso);
    } catch (error) {
        response.status(404).send(error.message);
    }
}

async function deletecursocontroller(request, response) {
    const { id } = request.params;  

     try { 
            const mensagemRetorno = await cursoservice.deletecursoservice(id);
            response.status(200).send(mensagemRetorno);

         } catch (error) {
        response.status(400).send(error.message);
    }
}

async function updatecursocontroller(request, response) {
    const { id } = request.params;
    const cursoAtualizado = request.body;

    try {
        const cursoAtualizado = await cursoservice.updatecursoservice(id, cursoAtualizado);
        response.status(200).send(cursoAtualizado);
    } catch (error) {
        response.status(400).send( error.message);
    }
}

export default {
    createcursocontroller,
    readAllcursocontroller,
    deletecursocontroller,
    updatecursocontroller
}
    
