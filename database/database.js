//Legger til at dne bruker pakken mysql2 og hvor fra.
const mysql = require('mysql2/promise');

//Her lages funksjon som skal tilkalle en database i mysql, ved å bruke lagd til passord og navnet på databasen den skal ta i bruk.
async function createConnection() {
    return await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "WAdmin123",
        database: "smashpunkt_as",
    });
}

//Dette er for å eksportere funksjonen, så den kan bli koblet sammen med app.js filen min
module.exports = { createConnection };
