const express = require('express');
const mongoose = require('mongoose');
const { notFound, internal } = require('./src/commons/errors/handleErrors');
const cookieParser = require('cookie-parser');
const allRouters = require('./src/index.routes');
const setupSwagger = require('./src/configs/swagger.config');
const app=express();
setupSwagger(app);
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser('secretKeyCookie'));
app.use(allRouters)
app.use(notFound);
app.use(internal)
mongoose.connect(process.env.URI)
.then(
  app.listen(process.env.PORT,
    ()=>{
      console.log(`connect to PORT ${process.env.PORT} - http://localhost:${process.env.PORT}`);
      
    }
  )
)