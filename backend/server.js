const express = require('express');
const bodyParser = require('body-parser');
const helmet = require('helmet'); // se instalo con npm para mejorar la seguridad
const cors = require('cors');     // se instalo con npm para manejar CORS de forma sencilla
const zonesRoutes = require('./routes/zones');
const spacesRoutes = require('./routes/spaces');

const app = express();
const port = 3000;

// Se usa Helmet para proteger cabeceras HTTP
app.use(helmet());

app.disable('x-powered-by'); 

// se reemplaza del bloque manual de headers por la libreria estandar
app.use(cors());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/zones', zonesRoutes);
app.use('/spaces', spacesRoutes);

// manejo de errores centralizado
app.use((err, req, res, next) => {
  console.error(err.stack); // el log se queda en el servidor 
  
  // no se envía el error real ni el stack al usuario porque podria revelar estructura de carpetas y librerias
  res.status(500).send('Internal Server Error - Contact Admin');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});