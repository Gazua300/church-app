import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Context from '../global/Context';
import { Menu, X, LogOut, User as UserIcon, Users, Shield } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, setCurrentUser } = useContext(Context);
  const navigate = useNavigate();
  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    const decide = window.confirm('Tem certeza que deseja sair da sua conta?')
    if(!decide) return
    
    localStorage.clear()
    setCurrentUser(null)
    navigate('/login');
  };

  const isBossOrAdm = currentUser?.tipo === 'BOSS' || currentUser?.tipo === 'ADM';

  return (
    <header className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Título */}
          <Link to="/" className="font-bold text-lg sm:text-xl tracking-wide flex items-center gap-2">
            <span>Gestão Igreja</span>
          </Link>

          {/* Botões Menu Desktop */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-800 flex items-center gap-2">
              <UserIcon size={18} /> Meu Perfil
            </Link>

            {isBossOrAdm && (
              <>
                <Link to="/usuarios" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-800 flex items-center gap-2">
                  <Users size={18} /> Membros
                </Link>
                {/* <Link to="/presenca" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-800 flex items-center gap-2">
                  <Calendar size={18} /> Lista de Presença
                </Link> */}
              </>
            )}

            {currentUser?.tipo === 'BOSS' && (
              <Link to="/admin" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-800 flex items-center gap-2 text-yellow-300">
                <Shield size={18} /> Administração
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition"
            >
              <LogOut size={18} /> Sair
            </button>
          </nav>

          {/* Botão Menu Mobile (Hambúrguer) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-800 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-blue-950 px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-blue-800" id="mobile-menu">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800"
          >
            Meu Perfil
          </Link>

          {isBossOrAdm && (
            <>
              <Link
                to="/usuarios"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800"
              >
                Membros
              </Link>
              <Link
                to="/presenca"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800"
              >
                Lista de Presença
              </Link>
            </>
          )}

          {currentUser?.tipo === 'BOSS' && (
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium hover:bg-blue-800 text-yellow-300"
            >
              Administração
            </Link>
          )}

          <button
            onClick={() => {
              setIsOpen(false);
              handleLogout();
            }}
            className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-blue-800"
          >
            Sair
          </button>
        </div>
      )}
    </header>
  );
};