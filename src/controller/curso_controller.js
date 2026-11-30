import cursoservice from "../service/curso_service.js";

async function createcursocontroller(request, response){
    const novocurso = request.body;

    try {
const cursosalvo =  await cursoservice.createcursoservice(novocurso);

     response.status(201).send(cursosalvo);
    } catch (error) {
        response.status(400).send( { error: error.message } );

    }
}

async function readAllcursocontroller(request, response) {
    try {
        const cursos = await cursoservice.readAllcursoservice({curso});
        response.status(200).send(cursos);
    } catch (error) {
        response.status(404).send({ error: error.message });
    }
}



export default {
    createcursocontroller,
    readAllcursocontroller
}