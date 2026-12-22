import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Context from '../global/Context';
import { BASE_URL } from '../constants/url';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('boss@email.com');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { getUser } = useContext(Context);
  const navigate = useNavigate();

  // Verifica se já existe token salvo ao carregar
  useEffect(() => {
    (async()=>{
      const token = localStorage.getItem('token');
      if (token) {
        await getUser();
        navigate('/');
      }
    })()
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password) {
      alert('Por favor, preencha todos os campos!');
      return;
    }


    try {
      const body = { email, senha: password };
      const response = await axios.post(`${BASE_URL}/login`, body);

      localStorage.setItem('token', response.data.token);

      if(localStorage.getItem('admUser')){
        localStorage.removeItem('admUser')
      }
      
      await getUser()
      navigate('/');
    } catch (error: any) {
      const message = error?.response?.data || 'Email ou senha inválidos.';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-950 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20">
        
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-950">Bem-vindo(a)</h1>
          <p className="text-gray-600 text-sm mt-1">Faça login para acessar o sistema</p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* Campo Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
              E-mail
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 text-gray-400" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.email@exemplo.com"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          {/* Campo Senha */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
              Senha
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 text-gray-400" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Botão Entrar */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-900 hover:bg-blue-800 active:bg-blue-950 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition duration-200 disabled:opacity-50 mt-2 flex items-center justify-center"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        {/* Link para Cadastro */}
        <div className="text-center mt-6 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Não tem uma conta?{' '}
            <Link to="/cadastro" className="text-blue-700 font-semibold hover:underline">
              Cadastre-se
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};
