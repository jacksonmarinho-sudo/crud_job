import cursorepository from "../repository/curso_repository.js";
import db from "../config/database.js";

async function createcursoservice(novocurso) {
   const cursosalvo = await cursorepository.createcursorepository(novocurso);
   if (!cursosalvo) {
       throw new Error("Erro ao criar curso!");
   }
   return cursosalvo;
}

async function readAllcursoservice() {
    const curso = await cursorepository.readAllcursorepository();
    return curso;
}


async function deletecursoservice(id) {
    const mensagemRetorno = await cursorepository.deletecursorepository(id);
    
    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar curso!");
    }   
    return mensagemRetorno;

}

async function updatecursoservice(id, cursoAtualizado) {
    const cursoAtualizadoRetorno = await cursorepository.updatecursorepository(id, cursoAtualizado);
    if (!cursoAtualizadoRetorno) {
        throw new Error("Erro ao atualizar curso!");
    }
    return cursoAtualizadoRetorno;
}

export default {
    createcursoservice,
    readAllcursoservice,
    deletecursoservice,
    updatecursoservice
}    
    

   