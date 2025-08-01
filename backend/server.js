const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const cors = require('cors');   

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors({
    origin:'*',
}));
app.use((req,res, next)=>{
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, PUT, POST, DELETE');
    next();    
  });

//Conexão
mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>console.log(`Conectado ao mongoDB`))
    .catch((err)=>console.log(err));

//Rotas
app.use('/api/auth', authRoutes);

app.listen(PORT, ()=>console.log(`Rodando na porta ${PORT}`))