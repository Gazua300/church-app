import React, { useEffect, useState, type ReactNode } from 'react';
import axios from 'axios';
import Context from './Context';
import { BASE_URL } from '../constants/url';
import type { User, UserHistoric } from '../interfaces/interfaces';

interface GlobalStateProps {
  children: ReactNode;
}

export const GlobalState: React.FC<GlobalStateProps> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [historic, setHistoric] = useState<UserHistoric[]>([]);
  const [presenceCulto, setPresenceCulto] = useState<number>(0);
  const [presenceEB, setPresenceEB] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [obsInput, setObsInput] = useState<string>('');
  const [loadingUser, setLoadingUser] = useState<boolean>(true);
  


  const getHeaders = (overirdeToken?:string | null) => ({
    headers: { Authorization: overirdeToken || localStorage.getItem('token') }
  });

  const getUser = async () => {
    try {
      const currentToken = localStorage.getItem('token')
      if(!currentToken) return

      const res = await axios.get(`${BASE_URL}/user`, getHeaders(currentToken));
      setCurrentUser(res.data);
    } catch (e: any) {
      console.error(e?.response?.data || e.message);
      localStorage.removeItem('token')
    }finally{
      setLoadingUser(false)
    }
  };


  useEffect(()=>{
    (async()=>{
      if(localStorage.getItem('token')){
        await getUser()
      }else{
        setLoadingUser(false)
      }
    })()
  }, [])



  const getUsers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/users`, getHeaders());
      setUsers(res.data);
    } catch (e: any) {
      console.error(e?.response?.data || e.message);
    }
  };

  const getUserById = async (id: string) => {
    try {
      const res = await axios.get(`${BASE_URL}/user/${id}`, getHeaders());
      setUser(res.data.user);
      setHistoric(res.data.historic || []);
      setPresenceCulto(res.data.presenceCulto || 0);
      setPresenceEB(res.data.presenceEB || 0);
    } catch (e: any) {
      console.error(e?.response?.data || e.message);
    }
  };

  const presence = async (id: string, type: 'culto' | 'escola', status: 'Presente' | 'Ausente') => {
    try {
      const body = { type, status };
      const res = await axios.post(`${BASE_URL}/presence/${id}`, body, getHeaders());
      alert(res.data);
      getUser();
    } catch (e: any) {
      alert(e?.response?.data || 'Erro ao registrar presença');
    }
  };

  const sendComment = async (userId: string, histId: string | null) => {
    try {
      const body = { comment, histId };
      const res = await axios.post(`${BASE_URL}/comment/${userId}`, body, getHeaders());
      alert(res.data);
      setComment('');
      if (histId) getUserById(userId);
    } catch (e: any) {
      alert(e?.response?.data || 'Erro ao enviar comentário');
    }
  };

  const sendObs = async (userId: string, histId: string | null) => {
    try {
      const body = { obs: obsInput, histId };
      const res = await axios.post(`${BASE_URL}/obs/${userId}`, body, getHeaders());
      alert(res.data);
      setObsInput('');
      if (histId) getUserById(userId);
    } catch (e: any) {
      alert(e?.response?.data || 'Erro ao enviar observação');
    }
  };

  const confirmDeleteHistoric = async (histId: string) => {
    if (window.confirm('Tem certeza de que deseja remover este histórico?')) {
      try {
        const res = await axios.delete(`${BASE_URL}/historic/${histId}`, getHeaders());
        alert(res.data);
        if (user?.id) getUserById(user.id);
      } catch (e: any) {
        alert(e?.response?.data || 'Erro ao deletar histórico');
      }
    }
  };

  const data = {
    user,
    users,
    currentUser,
    setCurrentUser,
    historic,
    presenceCulto,
    presenceEB,
    comment,
    obsInput,
    getUser,
    getUsers,
    getUserById,
    setComment,
    setObsInput,
    presence,
    sendComment,
    sendObs,
    confirmDeleteHistoric
  };

  return(
      <Context.Provider value={data}>
        {loadingUser ? (
          <div className="flex justify-center items-center min-h-screen">
            <p className="animate-pulse font-semibold text-gray-600">Carregando sessão...</p>
          </div>
        ) : (
          children
        )}
      </Context.Provider>
  )    
};

export default GlobalState;