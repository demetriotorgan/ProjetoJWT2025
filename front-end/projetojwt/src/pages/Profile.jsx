import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const {token, logout} = useAuth();

    useEffect(()=>{
        const fetchProfile = async() =>{
            try {
                const res = await api.get('/auth/profile', {
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                });
                setProfile(res.data);
            } catch (err) {
                logout();
            }
        };
        fetchProfile();
    },[token, logout]);

  return (
    <div>
        <h2>Perfil</h2>
        {profile ? (
            <div>
                <p>Email: {profile.email}</p>
                <button onClick={logout}>Sair</button>
            </div>
        ):(
            <p>Carregando perfil...</p>
        )}
    </div>
  )
}

export default Profile