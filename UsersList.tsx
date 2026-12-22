import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Context from '../global/Context';
import { BASE_URL } from '../constants/url';
import type { User as UserType } from '../interfaces/interfaces';
import { Search, UserPlus, Edit, Eye, Trash2, Phone, Mail, Shield } from 'lucide-react';

export const UsersList: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useContext(Context);

  const [users, setUsers] = useState<UserType[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Busca todos os usuários
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${BASE_URL}/user/all`, {
        headers: { Authorization: token || '' }
      });

      // Suporta caso a API responda array direto ou { users: [...] }
      const userArray = Array.isArray(res.data) ? res.data : (res.data.users || []);
      setUsers(userArray);
    } catch (error: any) {
      alert(error.response?.data || 'Erro ao carregar lista de usuários.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Deletar Usuário (Permitido para ADM / BOSS)
  const handleDeleteUser = async (id: string, name: string) => {
    const confirmDelete = window.confirm(`Tem certeza que deseja remover o membro "${name}"?`);
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem('token');
      const res = await axios.delete(`${BASE_URL}/user/${id}`, {
        headers: { Authorization: token || '' }
      });

      alert(res.data || 'Usuário removido com sucesso!');
      fetchUsers(); // Recarrega a lista
    } catch (error: any) {
      alert(error.response?.data || 'Erro ao remover usuário.');
    }
  };

  // Filtro de busca em tempo real por Nome ou E-mail
  const filteredUsers = users.filter((u) =>
    u.nome?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const isAdmOrBoss = currentUser?.tipo === 'ADM' || currentUser?.tipo === 'BOSS';

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-gray-600 font-semibold animate-pulse">Carregando lista de membros...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Cabeçalho e Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Membros da Igreja</h1>
          <p className="text-sm text-gray-500">Total de {users.length} membros cadastrados</p>
        </div>

        {isAdmOrBoss && (
          <button
            onClick={() => navigate('/cadastro')}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-md transition text-sm"
          >
            <UserPlus size={18} /> Novo Membro
          </button>
        )}
      </div>

      {/* Barra de Pesquisa */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome ou e-mail..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 outline-none shadow-sm"
        />
      </div>

      {/* Lista / Tabela de Usuários */}
      {filteredUsers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
          <p className="text-gray-500 font-medium">Nenhum membro encontrado.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
                <tr>
                  <th className="px-6 py-4">Membro</th>
                  <th className="px-6 py-4">Contato</th>
                  <th className="px-6 py-4">Tipo</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition">
                    
                    {/* Nome e Cargo */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">{u.nome}</div>
                      <div className="text-xs text-gray-500">{u.cargo || 'Membro'}</div>
                    </td>

                    {/* Email e Telefone */}
                    <td className="px-6 py-4 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-gray-600">
                        <Mail size={14} className="text-gray-400" /> {u.email}
                      </div>
                      {u.telefone && (
                        <div className="flex items-center gap-1.5 text-xs text-gray-600">
                          <Phone size={14} className="text-gray-400" /> {u.telefone}
                        </div>
                      )}
                    </td>

                    {/* Badge do Tipo de Perfil */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          u.tipo === 'BOSS'
                            ? 'bg-purple-100 text-purple-800'
                            : u.tipo === 'ADM'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        <Shield size={12} />
                        {u.tipo}
                      </span>
                    </td>

                    {/* Ações */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        
                        {/* Ver Histórico */}
                        <button
                          onClick={() => navigate(`/historico/${u.id}`)}
                          title="Ver Histórico"
                          className="p-1.5 text-gray-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition"
                        >
                          <Eye size={18} />
                        </button>

                        {/* Editar Membro */}
                        {isAdmOrBoss && (
                          <button
                            onClick={() => navigate(`/editar-usuario/${u.id}`)}
                            title="Editar Membro"
                            className="p-1.5 text-gray-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition"
                          >
                            <Edit size={18} />
                          </button>
                        )}

                        {/* Deletar Membro */}
                        {isAdmOrBoss && u.id !== currentUser?.id && (
                          <button
                            onClick={() => handleDeleteUser(u.id, u.nome)}
                            title="Remover Membro"
                            className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};