// Importerer nødvendige moduler og setter opp Express-applikasjonen
const express = require('express');
const app = express();
const bodyParser = require('body-parser')
app.set('view engine', 'ejs');

// Middleware for å håndtere URL-kodede data og JSON-data
app.use(bodyParser.urlencoded({extended: true }));
app.use(bodyParser.json());

// Setter opp statiske filer fra 'public'-mappen
app.use(express.static('public'))

// Importerer funksjoner fra database-modulen
const { createConnection } = require("./database/database.js");

// Rute for å sende en GET-forespørsel til "/index" og hente antall klienter fra databasen via av å tele klient_id kolonnen i "klienter" tabellen.
app.get("/index", async (req, res) => { 
  const connection = await createConnection();
  const [numberKlient] = await connection.execute(
    "SELECT COUNT(klient_id) AS klientCount FROM klienter"
  );
  res.render("index", { klientCount: numberKlient[0].klientCount });
}); 


// Starter serveren på port 3000 og logger en melding når serveren kjører
const port = 8000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})