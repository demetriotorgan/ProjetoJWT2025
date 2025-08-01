import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import {AuthProvider} from './context/AuthContext';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {

  return (
    <>
    <AuthProvider>
      <BrowserRouter>
        <nav>
          <Link to="/register">Cadastrar</Link>
          <Link to="/login">Entrar</Link>
          <Link to="/profile">Perfil</Link>
        </nav>
        <Routes>
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route
            path='/profile'
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
            />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
