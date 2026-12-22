import React, { useState, useContext } from 'react';
import Context from '../global/Context';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../constants/url';
import { formatDateMask, handleKeyPress } from '../utils/utilFunctions';
import { Eye, EyeOff, Lock, Mail, User, Phone, MapPin, Calendar, Briefcase, Heart, ShieldAlert, X } from 'lucide-react';

export const Signup: React.FC = () => {
  const { currentUser } = useContext(Context)
  const navigate = useNavigate();

  // Estados dos campos
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showSenha, setShowSenha] = useState(false);
  const [tipo, setTipo] = useState<'NORMAL' | 'ADM'>('NORMAL');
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

  // Estados de autorização ADM (Modal CreateADM)
  const [showModalADM, setShowModalADM] = useState(false);
  const [admEmail, setAdmEmail] = useState('');
  const [admSenha, setAdmSenha] = useState('');
  const [showAdmSenha, setShowAdmSenha] = useState(false);
  const [loading, setLoading] = useState(false);

  // Manipulador de troca do Radio Button tipo de usuário
  const handleTypeChange = (selectedType: 'NORMAL' | 'ADM') => {
    if(selectedType === 'ADM' && currentUser?.tipo === 'BOSS'){
      setTipo('ADM')
      return
    }

    if (selectedType === 'ADM') {
      const admToken = localStorage.getItem('admUser');
      if (admToken === 'ADM' || admToken === 'BOSS') {
        setTipo('ADM');
      } else {
        setShowModalADM(true);
      }
    } else {
      setTipo('NORMAL');
    }
  };

  // Login de verificação ADM para autorizar cadastro ADM
  const handleAuthorizeADM = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const body = { email: admEmail.trim(), senha: admSenha.trim() };
      const res = await axios.post(`${BASE_URL}/login`, body);
      const userType = res.data.type;

      if (userType === 'BOSS') {
        localStorage.setItem('admUser', userType);
        setTipo('ADM');
        setShowModalADM(false);
        setAdmEmail('');
        setAdmSenha('');
        alert('Você autorizou o cadastro ADM. Caso queira cadastrar outros, o mesmo processo deverá ser repetido.');
      } else {
        alert('Somente usuários BOSS têm permissão para cadastrar esse tipo de usuário!');
      }
    } catch (error: any) {
      alert(error.response?.data || 'Erro na verificação de administrador.');
    }
  };

  // Cadastro de Novo Usuário
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const body = {
      nome: nome.trim(),
      email: email.trim(),
      senha: senha.trim(),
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
      const res = await axios.post(`${BASE_URL}/signup`, body);
      localStorage.removeItem('admUser');
      localStorage.setItem('token', res.data.token)
      navigate('/');
    } catch (error: any) {
      alert(error.response?.data || 'Erro ao realizar cadastro.');
    } finally {
      setLoading(false);
    }
  };

  const clearFields = () => {
    setNome('');
    setEmail('');
    setSenha('');
    setTipo('NORMAL');
    setDataNasc('');
    setNaturalDe('');
    setEndereco('');
    setNomePai('');
    setNomeMae('');
    setEstadoCivil('');
    setDataDecisao('');
    setDataBatismo('');
    setIgrejaBatismo('');
    setCargo('');
    setConjuge('');
    setFilhos('');
    setTelefone('');
    setLocalTrabalho('');
    setProfissao('');
  };


  const handleBackButton = ()=>{
    if(window.history.length > 2){
      navigate(-1)
    }else{
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-950 flex items-center justify-center p-4 py-8">
      <div className="bg-white/95 backdrop-blur-sm w-full max-w-2xl p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20">
        
        <div className="flex justify-between text-center mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="self-start sm:self-auto text-blue-800 hover:text-blue-900 font-semibold text-sm cursor-pointer transition"
          >
            <span className="text-2xl">&larr;</span>
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-950">Criar Nova Conta</h1>
            <p className="text-gray-600 text-sm mt-1">Preencha os dados do membro abaixo</p>
          </div>
          <div/>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          
          {/* Seleção do Tipo de Usuário */}
          <div className="bg-gray-100 p-3 rounded-xl border border-gray-200">
            <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
              Tipo de Perfil
            </label>
            <div className="flex gap-6 items-center">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-800">
                <input
                  type="radio"
                  name="tipo"
                  value="NORMAL"
                  checked={tipo === 'NORMAL'}
                  onChange={() => handleTypeChange('NORMAL')}
                  className="w-4 h-4 text-blue-900 focus:ring-blue-600"
                />
                Membro Normal
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-800">
                <input
                  type="radio"
                  name="tipo"
                  value="ADM"
                  checked={tipo === 'ADM'}
                  onChange={() => handleTypeChange('ADM')}
                  className="w-4 h-4 text-blue-900 focus:ring-blue-600"
                />
                Administrador (ADM)
              </label>
            </div>
          </div>

          {/* Grid de Inputs Responsivo */}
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
                  placeholder="Nome do membro"
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">E-mail *</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@email.com"
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Senha */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Senha *</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 text-gray-400" size={18} />
                <input
                  type={showSenha ? 'text' : 'password'}
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowSenha(!showSenha)}
                  className="absolute right-3 text-gray-400 hover:text-gray-600"
                >
                  {showSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Data de Nascimento */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Data de Nascimento</label>
              <div className="relative flex items-center">
                <Calendar className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  inputMode='numeric'
                  maxLength={10}
                  placeholder="DD/MM/AAAA"
                  value={dataNasc}
                  onChange={(e) => setDataNasc(formatDateMask(e.target.value))}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            {/* Telefone */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Telefone</label>
              <div className="relative flex items-center">
                <Phone className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  maxLength={11}
                  placeholder="(71) 99999-9999"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value.replace(/\D/g, ''))}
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
                placeholder="Cidade/Estado"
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
                  placeholder="Rua, Número, Bairro"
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
                placeholder="Nome do pai"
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
                placeholder="Nome da mãe"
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
                placeholder="Solteiro(a), Casado(a)..."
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
                  placeholder="Nome do cônjuge"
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
                onChange={(e) => setFilhos((e.target.value))}
                onKeyDown={handleKeyPress}
                placeholder="Ex: Número de filhos ou 0"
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
                placeholder="Ex: Membro, Diácono, Pastor"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            {/* Data de Decisão */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Data de Decisão</label>
              <input
                type="text"
                inputMode='numeric'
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
                inputMode='numeric'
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
                placeholder="Nome da igreja"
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
                  placeholder="Empresa/Local"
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
                placeholder="Sua profissão"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

          </div>

          {/* Botões de Ação */}
          <div className="flex gap-4 pt-4 border-t border-gray-200 mt-6">
            <button
              type="button"
              onClick={clearFields}
              className="w-1/2 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition text-sm"
            >
              Limpar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 py-2.5 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg transition text-sm disabled:opacity-50"
            >
              {loading ? 'Cadastrando...' : 'Cadastrar'}
            </button>
          </div>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Já tem uma conta?{' '}É só{' '}
            <button
              type="button"
              onClick={handleBackButton}
              className="text-blue-700 font-semibold hover:underline bg-transparent p-0 border-0 cursor-pointer"
            >
              retornar
            </button>
          </p>
        </div>

      </div>

      {/* MODAL DE AUTORIZAÇÃO ADM (equivalente ao CreateADM do React Native) */}
      {showModalADM && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl relative border-2 border-red-500">
            
            <button
              onClick={() => {
                setShowModalADM(false);
                setTipo('NORMAL');
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 text-red-600 mb-4">
              <ShieldAlert size={28} />
              <h2 className="text-lg font-bold">Autorização de Administrador</h2>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Informe suas credenciais de BOSS para autorizar a criação deste tipo de perfil.
            </p>

            <form onSubmit={handleAuthorizeADM} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">E-mail ADM</label>
                <input
                  type="email"
                  required
                  value={admEmail}
                  onChange={(e) => setAdmEmail(e.target.value)}
                  placeholder="nome@email.com"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Senha ADM</label>
                <div className="relative flex items-center">
                  <input
                    type={showAdmSenha ? 'text' : 'password'}
                    required
                    value={admSenha}
                    onChange={(e) => setAdmSenha(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-red-500 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdmSenha(!showAdmSenha)}
                    className="absolute right-3 text-gray-400"
                  >
                    {showAdmSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowModalADM(false);
                    setTipo('NORMAL');
                  }}
                  className="w-1/2 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg text-sm"
                >
                  Autorizar
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

