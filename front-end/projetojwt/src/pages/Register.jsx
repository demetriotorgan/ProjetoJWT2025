import React, { useState } from 'react'
import api from '../services/api'

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try {
            await api.post('/auth/register', {email, password});
            setMsg('Usuário cadastrado com sucesso');
        } catch (err) {
            setMsg('Erro ao registrar: ' + err.response?.data.msg);
        }
    };

  return (
    <div>
        <h2>Registro</h2>
        <form onSubmit={handleSubmit}>
            <input placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input type='password' placeholder='Senha' value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button type='submit'>Cadastrar</button>
        </form>
        <p>{msg}</p>
    </div>
  )
}


export default Register