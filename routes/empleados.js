import { Router } from 'express';
import pool from '../config/db.js';
import { verifyToken } from '../middleware/auth.js';
export const empleadosRouter = Router();

empleadosRouter.use(verifyToken);

empleadosRouter.get('/', async(req, res) => {
    try {
        const result = await pool.query('SELECT * FROM empleados ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener empleados' });
    }
});

empleadosRouter.post('/', async (req, res) => {
    const { nombre, correo, contraseña } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO empleados (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING *',
            [nombre, correo, contraseña]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear empleado' });
    }
});

empleadosRouter.put('/:id', async (req, res) => {
    console.log(req.params);
    console.log(req.body)

    const { id } = req.params;
    const { nombre, correo, contraseña } = req.body;
    try {
        const result = await pool.query(
            'UPDATE empleados SET nombre = $1, correo = $2, contraseña = $3 WHERE id = $4 RETURNING *',
            [nombre, correo, contraseña, id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ mensaje: 'Empleado no encontrado' });
        }
        
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar empleado' });
    }
});

empleadosRouter.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM empleados WHERE id = $1 RETURNING *', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ mensaje: 'Empleado no encontrado' });
        }
        
        res.json({ mensaje: 'Empleado eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar empleado' });
    }
});