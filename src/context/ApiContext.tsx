import { GastoModel } from "@/models/GastoModel";
import { createContext } from "react";

export type ApiContextType = {
  autenticado: boolean;
  usuario: string;
  login: (usuario: string, contraseña: string) => boolean;
  logout: () => void;
  presupuesto: number;
  setPresupuesto: (monto: number) => void;
  categorias: string[];
  agregarCategoria: (nombre: string) => void;
  gastos: GastoModel[];
  cargarGastos: () => Promise<void>;
  agregarGasto: (gasto: GastoModel) => Promise<void>;
  cargandoGastos: boolean;
  totalGastado: number;
  porcientoGastado: number;
};

export const ApiContext = createContext<ApiContextType>({
  autenticado: false,
  usuario: "",
  login: () => false,
  logout: () => {},
  presupuesto: 0,
  setPresupuesto: () => {},
  categorias: [],
  agregarCategoria: () => {},
  gastos: [],
  cargarGastos: async () => {},
  agregarGasto: async () => {},
  cargandoGastos: false,
  totalGastado: 0,
  porcientoGastado: 0,
});
