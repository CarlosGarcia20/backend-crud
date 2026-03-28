import jwt from 'jsonwebtoken';
import { Router } from "express";
import bcrypt from 'bcryptjs';
import pool from '../config/db.js';

export const authRouter = Router();

authRouter.post('/login', async(req, res) => {
    const { correo, contraseña } = req.body;

    try {
        const result = await pool.query('SELECT * FROM usuarios WHERE correo = $1', [correo]);
        const user = result.rows[0];
        const userPassword = user.contraseña

        if (!user || !bcrypt.compareSync(contraseña, userPassword)) {
            return res.status(401).json({ mensaje: 'Credenciales incorrectas' });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );
        
        res.json({ mensaje: 'Login exitoso', token });
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});