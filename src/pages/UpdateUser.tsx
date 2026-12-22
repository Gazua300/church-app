import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Context from '../global/Context';
import { BASE_URL } from '../constants/url';
import { formatDateMask, handleKeyPress } from '../utils/utilFunctions';
import { User, Phone, MapPin, Calendar, Briefcase, Heart, ArrowLeft, Save } from 'lucide-react';

export const UpdateUser: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser } = useContext(Context);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Estados dos campos do usuário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [tipo, setTipo] = useState<'NORMAL' | 'ADM' | 'BOSS'>('NORMAL');
  const [dataNasc, setDataNasc] = useState('');
  const [naturalDe, setNaturalDe] = useState('');
  const [endereco, setEndereco] = useState('');
  const [nomePai, setNomePai] = useState('');
  const [nomeMae, setNomeMae] = useState('');
  const [estadoCivil, setEstadoCivil] = useState('');
  const [dataDecisao, setDataDecisao] = useState('');
  const [dataBatismo, setDataBatismo] = useState('');
  const [igrejaBatismo, setIgrejaBatismo] = useState('');
  const [cargo, setCargo] = useState('');
  const [conjuge, setConjuge] = useState('');
  const [filhos, setFilhos] = useState('');
  const [telefone, setTelefone] = useState('');
  const [localTrabalho, setLocalTrabalho] = useState('');
  const [profissao, setProfissao] = useState('');

  // Busca os dados do usuário a ser editado
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${BASE_URL}/user/${id}`, {
          headers: { Authorization: token || '' }
        });

        const userData = res.data.user || res.data;

        setNome(userData.nome || '');
        setEmail(userData.email || '');
        setTipo(userData.tipo || 'NORMAL');
        setDataNasc(userData.data_nasc || '');
        setNaturalDe(userData.natural_de || '');
        setEndereco(userData.endereco || '');
        setNomePai(userData.nome_pai || '');
        setNomeMae(userData.nome_mae || '');
        setEstadoCivil(userData.estado_civil || '');
        setDataDecisao(userData.data_decisao || '');
        setDataBatismo(userData.data_batismo || '');
        setIgrejaBatismo(userData.igreja_batismo || '');
        setCargo(userData.cargo || '');
        setConjuge(userData.conjuge || '');
        setFilhos(userData.filhos || '');
        setTelefone(userData.telefone || '');
        setLocalTrabalho(userData.local_trabalho || '');
        setProfissao(userData.profissao || '');
      } catch (error: any) {
        alert(error.response?.data || 'Erro ao carregar dados do usuário.');
        navigate('/usuarios');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUserData();
    }
  }, [id, navigate]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const body = {
      nome: nome.trim(),
      email: email.trim(),
      tipo,
      data_nasc: dataNasc.trim(),
      natural_de: naturalDe.trim(),
      endereco: endereco.trim(),
      nome_pai: nomePai.trim(),
      nome_mae: nomeMae.trim(),
      estado_civil: estadoCivil.trim(),
      data_decisao: dataDecisao.trim(),
      data_batismo: dataBatismo.trim(),
      igreja_batismo: igrejaBatismo.trim(),
      cargo: cargo.trim(),
      conjuge: conjuge.trim(),
      filhos: filhos.trim(),
      telefone: telefone.trim(),
      local_trabalho: localTrabalho.trim(),
      profissao: profissao.trim(),
    };

    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`${BASE_URL}/user/${id}`, body, {
        headers: { Authorization: token || '' }
      });

      alert(res.data || 'Usuário atualizado com sucesso!');
      navigate(`/usuarios`);
    } catch (error: any) {
      alert(error.response?.data || 'Erro ao atualizar dados.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-gray-600 font-semibold animate-pulse">Carregando dados do membro...</p>
      </div>
    );
  }

  const isBoss = currentUser?.tipo === 'BOSS';

  return (
    <div className="max-w-4xl mx-auto py-4">
      
      {/* Botão de Voltar e Título */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-900 hover:text-blue-700 font-semibold text-sm transition"
        >
          <ArrowLeft size={18} /> Voltar
        </button>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Editar Membro</h1>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-200">
        <form onSubmit={handleUpdate} className="space-y-4">

          {/* Alteração do Tipo de Permissão (Apenas visível se for BOSS) */}
          {isBoss && (
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200 mb-4">
              <label className="block text-xs font-bold text-yellow-800 uppercase mb-2">
                Nível de Acesso (Apenas BOSS pode alterar)
              </label>
              <div className="flex gap-6 items-center">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-800">
                  <input
                    type="radio"
                    name="tipo"
                    value="NORMAL"
                    checked={tipo === 'NORMAL'}
                    onChange={() => setTipo('NORMAL')}
                    className="w-4 h-4 text-blue-900"
                  />
                  Membro Normal
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-800">
                  <input
                    type="radio"
                    name="tipo"
                    value="ADM"
                    checked={tipo === 'ADM'}
                    onChange={() => setTipo('ADM')}
                    className="w-4 h-4 text-blue-900"
                  />
                  Administrador (ADM)
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-800">
                  <input
                    type="radio"
                    name="tipo"
                    value="BOSS"
                    checked={tipo === 'BOSS'}
                    onChange={() => setTipo('BOSS')}
                    className="w-4 h-4 text-blue-900"
                  />
                  BOSS
                </label>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Nome Completo */}
            <div className="col-span-1 sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Nome Completo *</label>
              <div className="relative flex items-center">
                <User className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">E-mail *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Telefone (Somente Números) */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Telefone</label>
              <div className="relative flex items-center">
                <Phone className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={11}
                  placeholder="71999999999"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Data de Nascimento (Formatado DD/MM/AAAA) */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Data de Nascimento</label>
              <div className="relative flex items-center">
                <Calendar className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="DD/MM/AAAA"
                  value={dataNasc}
                  onChange={(e) => setDataNasc(formatDateMask(e.target.value))}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Natural de */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Natural de</label>
              <input
                type="text"
                value={naturalDe}
                onChange={(e) => setNaturalDe(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Endereço */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Endereço</label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  value={endereco}
                  onChange={(e) => setEndereco(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Nome do Pai */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Nome do Pai</label>
              <input
                type="text"
                value={nomePai}
                onChange={(e) => setNomePai(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Nome da Mãe */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Nome da Mãe</label>
              <input
                type="text"
                value={nomeMae}
                onChange={(e) => setNomeMae(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Estado Civil */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Estado Civil</label>
              <input
                type="text"
                value={estadoCivil}
                onChange={(e) => setEstadoCivil(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Cônjuge */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Cônjuge</label>
              <div className="relative flex items-center">
                <Heart className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  value={conjuge}
                  onChange={(e) => setConjuge(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Filhos */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Filhos</label>
              <input
                type="text"
                value={filhos}
                onChange={(e) => setFilhos(e.target.value)}
                onKeyDown={handleKeyPress}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Cargo */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Cargo / Função</label>
              <input
                type="text"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Data de Decisão */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Data de Decisão</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="DD/MM/AAAA"
                value={dataDecisao}
                onChange={(e) => setDataDecisao(formatDateMask(e.target.value))}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Data de Batismo */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Data de Batismo</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="DD/MM/AAAA"
                value={dataBatismo}
                onChange={(e) => setDataBatismo(formatDateMask(e.target.value))}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Igreja de Batismo */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Igreja de Batismo</label>
              <input
                type="text"
                value={igrejaBatismo}
                onChange={(e) => setIgrejaBatismo(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Local de Trabalho */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Local de Trabalho</label>
              <div className="relative flex items-center">
                <Briefcase className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  value={localTrabalho}
                  onChange={(e) => setLocalTrabalho(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Profissão */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Profissão</label>
              <input
                type="text"
                value={profissao}
                onChange={(e) => setProfissao(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

          </div>

          {/* Botão de Salvar Alterações */}
          <div className="pt-6 border-t border-gray-200 mt-6 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save size={18} />
              {submitting ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};