import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../constants/url';

export interface HistoricFormData {
  dia: string;
  hora: string;
  evento: string;
  culto: string;
  escola_biblica: string;
  dizimo: string;
  presenca_culto: number; // 0 ou 1
  presenca_eb: number;    // 0 ou 1
  observacoes: string;
}

export const UserHistoric: React.FC = () => {
  const navigate = useNavigate()
  const { id: paramsUserId } = useParams<{ id: string }>();
  const [formData, setFormData] = useState<HistoricFormData>({
    dia: new Date().toISOString().split('T')[0],
    hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    evento: '',
    culto: '',
    escola_biblica: '',
    dizimo: '',
    presenca_culto: 1,
    presenca_eb: 0,
    observacoes: ''
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked ? 1 : 0,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const token = localStorage.getItem('token');

      await axios.post(`${BASE_URL}/historic/${paramsUserId}`, formData, {
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: token }),
        },
      });

      setFeedback({
        type: 'success',
        message: 'Histórico gravado com sucesso!',
      })
      navigate(`/presenca/${paramsUserId}`)
    } catch (error: any) {
      console.error('Erro ao salvar histórico:', error);
      setFeedback({
        type: 'error',
        message: error.response?.data
      })
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-100 my-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">
        Registrar Presença do Usuário
      </h3>

      {feedback && (
        <div
          className={`p-4 mb-6 rounded-xl text-sm font-medium border ${
            feedback.type === 'success'
              ? 'bg-green-50 text-green-700 border-green-200'
              : 'bg-red-50 text-red-700 border-red-200'
          }`}
        >
          {feedback.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Data e Hora */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="dia" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Data:
            </label>
            <input
              type="date"
              id="dia"
              name="dia"
              value={formData.dia}
              onChange={handleChange}
              required
              className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="hora" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Hora:
            </label>
            <input
              type="time"
              id="hora"
              name="hora"
              value={formData.hora}
              onChange={handleChange}
              required
              className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition"
            />
          </div>
        </div>

        {/* Evento */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="evento" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Evento:
          </label>
          <input
            type="text"
            id="evento"
            name="evento"
            placeholder="Ex: Culto da Família, EBD, Reunião"
            value={formData.evento}
            onChange={handleChange}
            required
            className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition placeholder:text-gray-400"
          />
        </div>

        {/* Culto e Escola Bíblica */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="culto" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Culto:
            </label>
            <input
              type="text"
              id="culto"
              name="culto"
              placeholder="Descrição ou nome do culto"
              value={formData.culto}
              onChange={handleChange}
              className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition placeholder:text-gray-400"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="escola_biblica" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Escola Bíblica:
            </label>
            <input
              type="text"
              id="escola_biblica"
              name="escola_biblica"
              placeholder="Descrição da classe / lição"
              value={formData.escola_biblica}
              onChange={handleChange}
              className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Marcação de Presenças */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 border border-gray-200/80 rounded-xl my-2">
          <label className="flex items-center gap-3 cursor-pointer text-sm font-medium text-gray-700 select-none">
            <input
              type="checkbox"
              name="presenca_culto"
              checked={formData.presenca_culto === 1}
              onChange={handleCheckboxChange}
              className="w-4 h-4 text-blue-900 border-gray-300 rounded focus:ring-blue-800/20 focus:ring-2 accent-blue-900"
            />
            Presença no Culto
          </label>

          <label className="flex items-center gap-3 cursor-pointer text-sm font-medium text-gray-700 select-none">
            <input
              type="checkbox"
              name="presenca_eb"
              checked={formData.presenca_eb === 1}
              onChange={handleCheckboxChange}
              className="w-4 h-4 text-blue-900 border-gray-300 rounded focus:ring-blue-800/20 focus:ring-2 accent-blue-900"
            />
            Presença na Escola Bíblica
          </label>
        </div>

        {/* Dízimo */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="dizimo" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Dízimo / Oferta:
          </label>
          <input
            type="text"
            id="dizimo"
            name="dizimo"
            placeholder="Informação de Dízimo ou Oferta"
            value={formData.dizimo}
            onChange={handleChange}
            className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition placeholder:text-gray-400"
          />
        </div>

        {/* Observações */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="observacoes" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Observações:
          </label>
          <textarea
            id="observacoes"
            name="observacoes"
            rows={2}
            value={formData.observacoes}
            onChange={handleChange}
            className="px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 transition placeholder:text-gray-400 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-3 px-4 bg-blue-900 hover:bg-blue-800 active:bg-blue-950 text-white font-semibold rounded-xl text-sm shadow-sm transition duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Enviando...' : 'Salvar no Histórico'}
        </button>
      </form>
    </div>
  );
};