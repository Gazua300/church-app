import { createContext } from 'react';
import type { GlobalContextType } from '../interfaces/interfaces';

const Context = createContext<GlobalContextType>({} as GlobalContextType);

export default Context;