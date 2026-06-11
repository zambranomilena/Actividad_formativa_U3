const express = require('express');
const sequelize = require('./config/database');
const Equipo = require('./models/equipo'); 
const equipoRoutes = require('./routes/equipoRoutes'); // <-- 1. IMPORTAR RUTAS

const app = express();

app.use(express.json());

// 2. VINCULAR RUTAS (Todas nuestras rutas empezarán con /api/equipos)
app.use('/api/equipos', equipoRoutes); 

const PORT = process.env.PORT || 3000;

sequelize.sync({ force: false })
  .then(() => {
    console.log('¡Conexión exitosa a la base de datos y tablas sincronizadas!');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar con la base de datos:', error);
  });