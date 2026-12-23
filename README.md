# ⛪ Church App — Sistema de Gestão Eclesiástica

O **Church App** é uma aplicação web moderna e responsiva desenvolvida para automatizar a gestão eclesiástica, facilitando o controle de membros, o acompanhamento de frequência (cultos e Escola Bíblica) e o registro histórico pastoral.

---

## 🛠️ Tecnologias Utilizadas

* **Core:** React.js, TypeScript
* **Roteamento:** React Router DOM (v6)
* **Gerenciamento de Estado:** React Context API (GlobalState)
* **Requisições HTTP:** Axios
* **Estilização:** Tailwind CSS
* **Iconografia:** Lucide React

---

## 🔐 Controle de Acesso Baseado em Perfis (RBAC)

A aplicação conta com três níveis de acesso bem definidos:

| Perfil | Descrição e Permissões |
| :--- | :--- |
| **`BOSS`** | Acesso total ao sistema. Pode gerenciar, editar, visualizar históricos e **excluir membros ou registros**. |
| **`ADM`** | Acesso administrativo. Pode cadastrar novos membros, editar dados existentes e lançar presenças/históricos. |
| **`NORMAL`** | Membro regular. Possui acesso limitado ao seu próprio painel, consulta do seu histórico individual de frequência e presenças. |

---

## 🚀 Funcionalidades Principais

* **Autenticação e Sessão Persistente:** Validação via Token JWT armazenado no `localStorage` com verificação de sessão durante a inicialização (`GlobalState`).
* **Painel Geral (Dashboard):** Boas-vindas dinâmicas conforme o nível de acesso e atalhos rápidos para as seções do sistema.
* **Gestão Completa de Membros (`UsersList`):**
  * Tabela interativa de membros com busca em tempo real (nome ou e-mail).
  * Exibição de cargo, e-mail, telefone e badge do nível de permissão.
  * Ações rápidas para visualizar histórico, editar dados ou remover membro (exclusivo para `BOSS`).
* **Histórico de Presenças Unificado (`PresenceList`):**
  * Visualização consolidada de frequências por usuário com filtros em tempo real por evento, data ou status.
  * Badges visuais indicando status de presença no Culto e na Escola Bíblica (EB).
* **Registro de Frequência e Histórico Pastoral (`UserHistoric`):**
  * Formulário para lançamento de presenças em eventos, dados de dízimo/oferta e observações adicionais.
  * Pré-preenchimento automático de data e hora atuais.

---

## 📂 Estrutura de Pastas do Projeto

```text
src/
├── components/          # Componentes visuais de layout (Header, etc.)
├── constants/           # Constantes globais (URL base da API)
├── global/              # Context API, gerenciador de estado global e tipos do contexto
├── interfaces/          # Tipagens e interfaces TypeScript (User, UserHistoric, PresenceRecord)
├── pages/               # Páginas da aplicação (Home, Login, Signup, UsersList, PresenceList, UserHistoric, UpdateUser)
├── routes/              # Mapeamento de rotas e componentes de proteção (AppRouter, ProtectedRoute)
├── utils/               # Funções utilitárias (ex: conversão e formatação de datas)
├── App.tsx              # Componente raiz envelopado no GlobalState
└── main.tsx             # Ponto de entrada da aplicação

## Como rodar

```bash
npm install
npm run dev
```

A aplicação espera a API do Church App rodando ou publicada: https://github.com/Gazua300/church-app-server

## Demonstração ao vivo

https://church-app-ten-xi.vercel.app/

A demonstração pública usa dados fictícios e roda em modo somente leitura: dá para navegar por todas as telas e perfis, mas nenhuma alteração é salva.

## A virada do projeto

O Church App nasceu como aplicativo móvel em React Native. Como a comunidade tinha iPhone e Android misturados, e publicar na App Store exigiria uma conta de desenvolvedor paga em dólar — custo sem sentido para o porte do projeto —, a aplicação pivotou para web responsiva: todos acessam pelo navegador, sem loja e sem taxa para o cliente.