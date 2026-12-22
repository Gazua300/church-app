import React, { useState, useEffect, type ChangeEvent, useContext } from 'react';
import Context from '../global/Context';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../constants/url';
import { ListPlus } from 'lucide-react';
import { convertDate } from '../utils/utilFunctions';


export interface PresenceRecord {
  id?: string | number;
  user_id: string;
  dia: string;
  hora: string;
  evento: string;
  culto?: string;
  escola_biblica?: string;
  dizimo?: string;
  observacoes?: string;
}

export const PresenceList: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useContext(Context);
  const { id: paramsUserId } = useParams<{ id: string }>();
  const [presenceList, setPresenceList] = useState<PresenceRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isAdmOrBoss = currentUser?.tipo === 'ADM' || currentUser?.tipo === 'BOSS';

  
  

  useEffect(() => {
    fetchPresenceList();
  }, [paramsUserId]);

  const fetchPresenceList = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.get<PresenceRecord[]>(`${BASE_URL}/user_presence_list/${paramsUserId}`, {
        headers: {
          ...(token && { Authorization: token }),
        },
      });
      
      setPresenceList(response.data || []);
    } catch (err: any) {
      console.error('Erro ao buscar lista de presença:', err);
      setError(err.response?.data?.message || 'Erro ao carregar a lista de presença.');
    } finally {
      setLoading(false);
    }
  };

  // Search filter across all records
  const filteredRecords = presenceList.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.evento?.toLowerCase().includes(term) ||
      item.dia?.includes(term) ||
      item.culto?.toLowerCase().includes(term) ||
      item.escola_biblica?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-100 my-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">
            Lista de Presença do Usuário
          </h3>
          <p className="text-sm text-gray-500">
            Histórico unificado de frequência ({presenceList.length} registros).
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="self-start sm:self-auto text-blue-800 hover:text-blue-900 font-semibold text-sm hover:underline cursor-pointer transition"
          >
            &larr; Retornar
          </button>

          {isAdmOrBoss && (
            <button
              onClick={() => navigate(`/historico/${paramsUserId}`)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-md transition text-sm"
            >
              <ListPlus size={18} /> Registrar Presença
            </button>
          )}
        </div>
      </div>

      {/* Error Feedback */}
      {error && (
        <div className="p-4 mb-6 rounded-xl text-sm font-medium bg-red-50 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar por evento, data (DD/MM/YYYY) ou status..."
          value={searchTerm}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition placeholder:text-gray-400"
        />
      </div>

      {/* Unified Data Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-500 font-medium">
          Carregando registros...
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="text-center py-12 text-gray-400 font-medium bg-gray-50 rounded-xl border border-dashed border-gray-200">
          Nenhum registro de presença encontrado.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-xs font-semibold text-gray-600 uppercase tracking-wider border-b border-gray-200">
                <th className="py-3 px-4">Data / Hora</th>
                <th className="py-3 px-4">Evento</th>
                <th className="py-3 px-4 text-center">Culto</th>
                <th className="py-3 px-4 text-center">Escola Bíblica</th>
                <th className="py-3 px-4">Observações</th>
                <th className="py-3 px-4">Dízimo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredRecords.map((item, index) => {
                const isCultoPresente = item.culto === 'Presente';
                const isEBPresente = item.escola_biblica === 'Presente';

                return (
                  <tr key={item.id || index} className="hover:bg-gray-50/80 transition">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-semibold text-gray-800">{convertDate(item.dia)}</div>
                      <div className="text-xs text-gray-400">{item.hora}</div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-gray-800">
                      {item.evento}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          isCultoPresente
                            ? 'bg-green-100 text-green-800'
                            : item.culto
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {item.culto || '-'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          isEBPresente
                            ? 'bg-green-100 text-green-800'
                            : item.escola_biblica
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {item.escola_biblica || '-'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-gray-600 max-w-xs truncate">
                      {item.observacoes || '-'}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-gray-600 max-w-xs truncate">
                      {item.dizimo}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};