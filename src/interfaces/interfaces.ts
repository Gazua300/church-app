import type { Dispatch, SetStateAction } from "react";

export interface User {
  id: string;
  nome: string;
  email: string;
  tipo: 'NORMAL' | 'ADM' | 'BOSS';
  data_nasc: string;
  natural_de: string;
  endereco: string;
  nome_pai: string;
  nome_mae: string;
  estado_civil: string;
  data_decisao: string;
  data_batismo: string;
  cargo: string;
  igreja_batismo: string;
  conjuge: string;
  filhos: string;
  telefone: string;
  local_trabalho: string;
  profissao: string;
  ultima_visita_culto?: string;
  ultima_visita_eb?: string;
}

export interface UserHistoric {
  id: string;
  user_id: string;
  nome: string;
  dia: string;
  mes: string;
  hora?: string;
  evento?: string;
  culto?: string;
  escola_biblica?: string;
  dizimo?: string;
  observacoes?: string | null;
}

export interface GlobalContextType {
  user: User | null;
  users: User[];
  currentUser: User | null;
  setCurrentUser: Dispatch<SetStateAction<User | null>>;
  historic: UserHistoric[];
  presenceCulto: number;
  presenceEB: number;
  comment: string;
  obsInput: string;
  getUser: () => Promise<void>;
  getUsers: () => Promise<void>;
  getUserById: (id: string) => Promise<void>;
  setComment: (val: string) => void;
  setObsInput: (val: string) => void;
  presence: (id: string, type: 'culto' | 'escola', status: 'Presente' | 'Ausente') => void;
  sendComment: (userId: string, histId: string | null) => void;
  sendObs: (userId: string, histId: string | null) => void;
  confirmDeleteHistoric: (histId: string) => void;
}