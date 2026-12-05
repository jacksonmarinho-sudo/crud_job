import db from "../config/database.js"; 

db.run(`CREATE TABLE IF NOT EXISTS cursos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    area TEXT NOT NULL,
    nivel TEXT NOT NULL,
    modalidade TEXT NOT NULL
)
`);

function createcursorepository(novocurso) {
    return new Promise((resolve, reject) => {
         const { nome, area, nivel, modalidade } = novocurso;

        db.run(`INSERT INTO cursos (nome, area, nivel, modalidade) VALUES (?, ?, ?, ?)`,
             [nome, area, nivel, modalidade],
              function(err) {
            if (err) {
                reject(err);
            } else {
            resolve( novocurso);
            }
        });
    });
}

function readAllcursorepository() {
    return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM cursos`, [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }

        
    });
    });    
}

function deletecursorepository(id) {
         new Promise((resolve, reject) => {  
db.run(
        `DELETE FROM cursos WHERE id = ?`,[id], 
        (error) => {
            if (error) {
                reject(error);
            } else {
                resolve({ message: "Curso deletado com sucesso !" });
            }
        }
         );
})}

function updatecursorepository(id, cursoAtualizado) {
    return new Promise((resolve, reject) => {
        const { nome, area, nivel, modalidade } = cursoAtualizado;

        db.run(
            `UPDATE cursos SET nome = ?, area = ?, nivel = ?, modalidade = ? WHERE id = ?`,
            [nome, area, nivel, modalidade, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(cursoAtualizado);
                }
            }
        );
    });
}

export default {    
    createcursorepository,
    readAllcursorepository,
    deletecursorepository,
    updatecursorepository
}


