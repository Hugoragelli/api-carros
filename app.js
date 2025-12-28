const express = require('express');
const app = express();
const bodyParser = require('body-parser');

//Configura para ler dados do POST por form-urlencoded e application/json
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//Rota na raiz
app.use('/api/v1/carros', require('./Routes/carros'));

const server = app.listen(3000, function () {
    const host = server.address().address;
    const port = server.address().port;

    console.log("Servidor iniciado em http://%s:%s", host, port);
});

