"use client";
import { useApp } from "@/providers/ApiProvider";
import React, { useState } from "react";

export default function Presupuesto() {
  const { presupuesto, setPresupuesto, totalGastado, porcientoGastado } =
    useApp();
  const [valor, setValor] = useState(presupuesto ? String(presupuesto) : "");

  function guardar() {
    const n = Number(valor);
    if (isNaN(n) || n <= 0) return alert("Ingrese monto válido");
    setPresupuesto(n);
  }

  const en80 = porcientoGastado >= 80 && porcientoGastado <= 100;
  const superado = porcientoGastado > 100;
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 w-full max-w-md">
      <h2 className="text-2xl font-semibold text-gray-700 mb-5">
        Presupuesto Mensual
      </h2>
      <div className="flex gap-2 mb-5">
        <input
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="Ej: 15000"
          className="flex-1 p-2 border text-black border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <button
          onClick={guardar}
          className="bg-gray-800 hover:bg-gray-700 text-white px-4 rounded-md transition"
        >
          Guardar
        </button>
      </div>
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-medium">Presupuesto:</span> L {presupuesto}
        </p>
        <p>
          <span className="font-medium">Total gastado:</span> L {totalGastado}
        </p>
        <p>
          <span className="font-medium">Uso:</span>{" "}
          {porcientoGastado.toFixed(1)}%
        </p>
      </div>
      {en80 && (
        <div className="mt-4 bg-gray-100 border border-gray-300 text-gray-700 p-3 rounded-md">
          Has alcanzado el 80% del presupuesto
        </div>
      )}
      {superado && (
        <div className="mt-4 bg-gray-200 border border-gray-400 text-gray-800 p-3 rounded-md">
          Has superado el presupuesto
        </div>
      )}
    </div>
  );
}
