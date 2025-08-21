const express = require('express');
const router = express.Router();
const axios = require('axios'); // Para hacer peticiones HTTP al servicio .NET

// Obtener la URL de la API .NET desde las variables de entorno
const DOTNET_API_URL = process.env.DOTNET_API_URL;

// Middleware para verificar que la URL de la API .NET esté configurada
router.use((req, res, next) => {
    if (!DOTNET_API_URL) {
        return res.status(500).json({ error: 'DOTNET_API_URL no configurada en las variables de entorno.' });
    }
    next();
});

// --- Ruta de Registro (Reenvía al servicio .NET) ---
router.post('/register', async (req, res) => {
    try {
        // Reenvía la solicitud POST al endpoint de registro de tu API .NET
        const response = await axios.post(`${DOTNET_API_URL}/auth/register`, req.body);
        // Devuelve la respuesta tal cual la recibes del servicio .NET
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error('Error al reenviar registro a la API .NET:', error.message);
        if (error.response) {
            // Si la API .NET respondió con un error, reenvíalo
            res.status(error.response.status).json(error.response.data);
        } else {
            // Error de conexión o Axios
            res.status(500).json({ error: 'Error del servidor al conectar con la API .NET.', details: error.message });
        }
    }
});

// --- Ruta de Inicio de Sesión (Login) (Reenvía al servicio .NET) ---
router.post('/login', async (req, res) => {
    try {
        // Reenvía la solicitud POST al endpoint de login de tu API .NET
        // Asume que tu API .NET tiene un endpoint como /api/auth/login
        const response = await axios.post(`${DOTNET_API_URL}/auth/login`, req.body);
        // console.log('Respuesta de la API .NET para login:', response.data); // Para depuración

        // Devuelve la respuesta tal cual la recibes del servicio .NET
        // Esto incluirá el JWT generado por tu servicio .NET
        res.status(response.status).json(response.data);
    } catch (error) {
        console.error('Error al reenviar login a la API .NET:', error.message);
        if (error.response) {
            // Si la API .NET respondió con un error (ej. 401 Credenciales inválidas), reenvíalo
            res.status(error.response.status).json(error.response.data);
        } else {
            // Error de conexión o Axios (ej. la API .NET no está corriendo)
            res.status(500).json({ error: 'Error del servidor al conectar con la API .NET.', details: error.message });
        }
    }
});

module.exports = router;