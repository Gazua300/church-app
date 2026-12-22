import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Context from '../global/Context';
import { 
  Users, UserPlus, ShieldCheck, 
  Calendar, ArrowRight 
} from 'lucide-react';

export const Home: React.FC = () => {
  const { currentUser } = useContext(Context);
  const isBossOrAdm = currentUser?.tipo === 'BOSS' || currentUser?.tipo === 'ADM'
  const navigate = useNavigate();

  const isAdmOrBoss = currentUser?.tipo === 'ADM' || currentUser?.tipo === 'BOSS';

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Banner de Boas-Vindas */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-8 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="inline-block px-3 py-1 bg-blue-800/60 backdrop-blur text-blue-200 text-xs font-semibold rounded-full mb-3 uppercase tracking-wider">
            Painel Geral
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Olá, {currentUser?.nome || 'Membro'}! 👋
          </h1>
          {currentUser?.tipo === 'NORMAL' ? (
            <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-xl">
              Bem-vindo ao sistema de gestão da igreja. Acompanhe a sua lista de presença em cultos e escola bíblica.
            </p>
          ) : (
            <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-xl">
              Bem-vindo ao sistema de gestão da igreja. Acompanhe a lista de membros, presenças em cultos e dados administrativos.
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-2xl border border-white/10 self-start md:self-auto">
          <ShieldCheck className="text-blue-300" size={20} />
          <div className="text-left">
            <p className="text-[10px] uppercase text-blue-200 font-semibold">Nível de Acesso</p>
            <p className="text-sm font-bold text-white uppercase">{currentUser?.tipo || 'NORMAL'}</p>
          </div>
        </div>
      </div>

      {/* Ações Rápidas / Atalhos */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-800">Ações Rápidas</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Card: Lista de Membros */}
          {isBossOrAdm && (
            <div 
              onClick={() => navigate('/usuarios')}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer group space-y-3"
            >
              <div className="p-3 bg-blue-50 text-blue-900 w-fit rounded-xl group-hover:bg-blue-900 group-hover:text-white transition">
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 group-hover:text-blue-900 transition flex items-center justify-between">
                  Lista de Membros
                  <ArrowRight size={18} className="text-gray-400 group-hover:text-blue-900 transition" />
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Visualize, filtre e acesse os históricos e presenças de todos os membros.
                </p>
              </div>
            </div>
          )}

          {/* Card: Cadastrar Membro (Apenas ADM / BOSS) */}
          {isAdmOrBoss && (
            <div 
              onClick={() => navigate('/cadastro')}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer group space-y-3"
            >
              <div className="p-3 bg-green-50 text-green-700 w-fit rounded-xl group-hover:bg-green-700 group-hover:text-white transition">
                <UserPlus size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 group-hover:text-green-700 transition flex items-center justify-between">
                  Novo Cadastramento
                  <ArrowRight size={18} className="text-gray-400 group-hover:text-green-700 transition" />
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Cadastre novos membros com ficha completa de dados pessoais e eclesiásticos.
                </p>
              </div>
            </div>
          )}

          {/* Card: Meu Histórico */}
          <div 
            onClick={() => navigate(`/presenca/${currentUser?.id}`)}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer group space-y-3"
          >
            <div className="p-3 bg-purple-50 text-purple-700 w-fit rounded-xl group-hover:bg-purple-700 group-hover:text-white transition">
              <Calendar size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 group-hover:text-purple-700 transition flex items-center justify-between">
                Meu Histórico
                <ArrowRight size={18} className="text-gray-400 group-hover:text-purple-700 transition" />
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Veja seu histórico individual de frequência em cultos, escola bíblica e registros.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};