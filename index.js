require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth'); // Rutas de autenticación que redirigen a .NET

// Opcional: Si necesitas un middleware de autenticación en Node.js
// const authMiddleware = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 8080;
const DOTNET_API_URL = process.env.DOTNET_API_URL; // Tu API .NET URL

// Verificar que la URL de la API .NET esté definida
if (!DOTNET_API_URL) {
    console.error("ERROR: Variable de entorno DOTNET_API_URL no definida en .env");
    process.exit(1);
}

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de Autenticación
app.use('/api/auth', authRoutes); // Redirige a /api/auth del servicio .NET

// // Ejemplo de cómo podrías redirigir otras rutas a tu API .NET
// // Esto es si quieres que TU Node.js sea un proxy completo para TODAS tus APIs .NET
// app.use('/api', async (req, res) => {
//     const targetUrl = `${DOTNET_API_URL}${req.url}`;
//     try {
//         const headers = { ...req.headers };
//         delete headers.host; // Eliminar el encabezado host para evitar problemas de proxy
//         const response = await axios({
//             method: req.method,
//             url: targetUrl,
//             headers: headers,
//             data: req.body,
//             params: req.query,
//             responseType: 'arraybuffer' // Para manejar todo tipo de respuesta (texto, binario)
//         });

//         // Reenviar todos los headers de la respuesta de .NET
//         for (const key in response.headers) {
//             if (response.headers.hasOwnProperty(key)) {
//                 res.set(key, response.headers[key]);
//             }
//         }
//         res.status(response.status).send(response.data);
//     } catch (error) {
//         console.error('Error al reenviar solicitud:', error.message);
//         if (error.response) {
//             res.status(error.response.status).send(error.response.data);
//         } else {
//             res.status(500).json({ error: 'Error del proxy al conectar con la API .NET.', details: error.message });
//         }
//     }
// });


// Ruta de prueba
app.get('/', (req, res) => {
    res.send('Proxy de Backend Node.js para API .NET funcionando.');
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(` Proxy Node.js corriendo en el puerto ${PORT}`);
    console.log(` Reenviando solicitudes a la API .NET en: ${DOTNET_API_URL}`);
});