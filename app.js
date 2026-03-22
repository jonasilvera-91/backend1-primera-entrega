const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');

const productsRouter = require('./src/routes/products.router');
const cartsRouter = require('./src/routes/carts.router');
const viewsRouter = require('./src/routes/views.router');
const usersRouter = require('./src/routes/users.router');
const helpers = require('./src/utils/helpers');

const app = express();
const PORT = 8080;

// Middlewares para recibir datos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use(express.static(path.join(__dirname, 'src/public')));

// Configuración de Handlebars
app.engine('handlebars', engine({
  partialsDir: path.join(__dirname, 'src/views/partials'),
  helpers
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'src/views'));

// Ruta base
app.get('/', (req, res) => {
  res.redirect('/home');
});

// Router de vistas
app.use('/', viewsRouter);

// Routers API
app.use('/products', productsRouter);
app.use('/carts', cartsRouter);
app.use('/api/users', usersRouter);


app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});