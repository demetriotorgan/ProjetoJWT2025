import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [msg, setMsg] = useState('');
const navigate = useNavigate();
const {login} = useAuth();

const handleSubmit = async(e)=>{
    e.preventDefault();
    try {
        const res = await api.post('/auth/login', {email, password});
        login(res.data.token);
        navigate('/profile');
    } catch (err) {
        setMsg('Login falhou: ' + err.response?.data?.msg);
    }
}

  return (
    <div>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
            <input palceholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type='password' palceholder="Senha" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button type='submit'>Entrar</button>
        </form>
        <p>{msg}</p>
    </div>
  )
}

export default Login