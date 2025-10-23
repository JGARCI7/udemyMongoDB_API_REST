import express from 'express';
import { readdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import "dotenv/config";
import cors from 'cors';
import connectToMongo from "./config/mongo.js";
import swaggerUI from 'swagger-ui-express';
import openApiConfiguration from './docs/swagger.js';


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('storage'));

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function cargarRutas() {
  const archivos = await readdir(path.join(__dirname, 'routes'));

  for (const archivo of archivos) {
    if (archivo.endsWith('.js')) {
      const ruta = `/${archivo.replace('.js', '')}`;
      //console.log('Ruta '+'/api'+ruta);
      const modulo = await import(`./routes/${archivo}`);
      app.use('/api'+ruta, modulo.default);
    }
  }
}

/**
 * Definir rutas de documentacion
 */

app.use('/api/documentation', swaggerUI.serve, swaggerUI.setup(openApiConfiguration));

await cargarRutas();

app.listen(process.env.APP_PORT, () => {
  console.log('Servidor en http://localhost:3000');
});

//Conecto con la BBDD
connectToMongo();