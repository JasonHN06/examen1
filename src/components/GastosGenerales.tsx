"use client";
import { GastoModel } from "@/models/GastoModel";
import { useApp } from "@/providers/ApiProvider";
import React, { useState } from "react";

export default function GastosGenerales() {
  const { categorias, agregarCategoria, agregarGasto } = useApp();
  const [monto, setMonto] = useState("");
  const [categoria, setCategoria] = useState(categorias[0] || "");
  const [fecha, setFecha] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [nuevaCat, setNuevaCat] = useState("");

  async function guardar() {
    const n = Number(monto);
    if (!categoria || isNaN(n) || n <= 0 || !fecha)
      return alert("Complete todos los campos");
    const g: GastoModel = {
      categoria,
      monto: n,
      fecha,
      descripcion,
    };
    await agregarGasto(g);
    setMonto("");
    setDescripcion("");
    setFecha("");
  }

  function guardarCategoria() {
    agregarCategoria(nuevaCat);
    setNuevaCat("");
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 w-full max-w-md">
      <h3 className="text-xl font-semibold text-gray-700 mb-4">
        Agregar Gasto
      </h3>
      <div className="space-y-3">
        <input
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          placeholder="Monto"
          className="w-full p-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          {categorias.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <input
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Descripción"
          className="w-full p-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <button
          onClick={guardar}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-md transition"
        >
          Guardar
        </button>
      </div>
      <hr className="my-5 border-gray-200" />
      <h4 className="text-lg font-medium text-gray-700 mb-3">
        Nueva Categoría
      </h4>
      <div className="flex gap-2">
        <input
          value={nuevaCat}
          onChange={(e) => setNuevaCat(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
          placeholder="Nombre categoría"
        />
        <button
          onClick={guardarCategoria}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 rounded-md transition"
        >
          Agregar
        </button>
      </div>
    </div>
  );
}
