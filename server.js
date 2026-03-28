import express from 'express';
import morgan from 'morgan'
import 'dotenv/config';
import cors from 'cors';

import { authRouter } from './routes/auth.js';
import { empleadosRouter } from './routes/empleados.js';

const PORT = process.env.PORT || 2000;

const app = express();
app.use(cors());
app.use(morgan('dev'))
app.use(express.json());

app.use('/api/auth', authRouter)
app.use('/api/empleados', empleadosRouter)

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
})