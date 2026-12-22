import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { Header } from '../components/Header';

// Placeholders temporários para as páginas que converteremos a seguir
import { Login } from '../pages/Login'
import { Signup } from '../pages/Signup'
import { Home } from '../pages/Home';
import { UsersList } from '../pages/UsersList';
import { PresenceList } from '../pages/PresenceLista';
import { UserHistoric } from '../pages/UserHistoric';
import { UpdateUser } from '../pages/UpdateUser';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Signup />} />

        {/* Rotas Protegidas com Layout de Header */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col">
                <Header />
                <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/usuarios" element={<UsersList />} />
                    <Route path="/presenca/:id" element={<PresenceList />} />
                    <Route path="/historico/:id" element={<UserHistoric />} />
                    <Route path="/editar-usuario/:id" element={<UpdateUser />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};