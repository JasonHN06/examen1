"use client";
import { ApiContext } from "@/context/ApiContext";
import { GastoModel } from "@/models/GastoModel";
import { useContext, useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Props = { children: React.ReactNode };

export default function ApiProvider({ children }: Props) {
  const [logueado, setLogueado] = useState(false);
  const [usuario, setUsuario] = useState("");

  function login(user: string, pass: string) {
    const ok = user.trim() === "admin" && pass.trim() === "admin123";
    if (ok) {
      setLogueado(true);
      setUsuario(user);
      return true;
    }
    return false;
  }

  function logout() {
    setLogueado(false);
    setUsuario("");
    setGastos([]);
  }

  const [presupuesto, setPresupuestoState] = useState<number>(0);

  function setPresupuesto(monto: number) {
    setPresupuestoState(monto);
  }

  const [categorias, setCategorias] = useState<string[]>([
    "Comida",
    "Transporte",
    "Entretenimiento",
  ]);

  function agregarCategoria(nombre: string) {
    const limpio = nombre.trim();
    if (!limpio) return;
    const existe = categorias.some(
      (c) => c.toLowerCase() === limpio.toLowerCase(),
    );
    if (existe) return;
    setCategorias([...categorias, limpio]);
  }

  const [gastos, setGastos] = useState<GastoModel[]>([]);
  const [cargandoGastos, setCargandoGastos] = useState(false);

  async function cargarGastos() {
    try {
      setCargandoGastos(true);
      const resp = await fetch(`${API_URL}/gasto`);
      const data = await resp.json();
      setGastos(data);
    } catch (error) {
      console.log(error);
      alert("Error cargando gastos");
    } finally {
      setCargandoGastos(false);
    }
  }

  async function agregarGasto(g: GastoModel) {
    const body = {
      categoria: g.categoria,
      monto: g.monto,
      fecha: g.fecha,
    };
    try {
      const resp = await fetch(`${API_URL}/gasto`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!resp.ok) {
        alert("No se pudo guardar el gasto");
        return;
      }
      await cargarGastos();
    } catch (error) {
      console.log(error);
      alert("Error agregando gasto");
    }
  }

  useEffect(() => {
    async function obtenerDatos() {
      if (logueado) {
        await cargarGastos();
      } else {
        setGastos([]);
      }
    }
    obtenerDatos();
  }, [logueado]);
  const totalGastado = gastos.reduce((acc, g) => {
    return acc + Number(g.monto || 0);
  }, 0);
  let porcientoGastado = 0;
  if (presupuesto > 0) {
    porcientoGastado = (totalGastado / presupuesto) * 100;
  }

  return (
    <ApiContext.Provider
      value={{
        autenticado: logueado,
        usuario,
        presupuesto,
        setPresupuesto,
        categorias,
        agregarCategoria,
        gastos,
        cargandoGastos,
        totalGastado,
        porcientoGastado,
        login,
        logout,
        cargarGastos,
        agregarGasto,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
}

export function useApp() {
  return useContext(ApiContext);
}
