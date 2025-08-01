const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

//Rota de Registro
router.post('/register', async(req,res)=>{
    const {email, password} = req.body;

    try {
        const userExists = await User.findOne({email});
        if(userExists) return res.status(400).json({msg: 'Usário já existe'});

        const user = new User({email, password});
        await user.save();
        res.status(201).json({msg:'Usário criado com sucesso'});
    } catch (err) {
        res.status(500).json({msg:'Erro ao cadastrar usuário'});
    }
});

    //Rota de login
router.post('/login', async(req,res)=>{
    const {email, password} = req.body;

    try {
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({msg:'Credenciais inválidas'});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({msg:'Credenciais inválidas'});

        const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {
            expiresIn:'1h'
        });
        res.json({token})
    } catch (err) {
        res.status(500).json({msg:'Erro no servidor'});
    }
});

//Rota protegida
router.get('/profile', authMiddleware, async(req,res)=>{
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
});

module.exports = router;