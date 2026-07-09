const path = require('path');
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const { engine } = require('express-handlebars');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(morgan('tiny'));
app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');
app.use('/', studentRoutes);

// middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Something went wrong');
});


module.exports = app;
