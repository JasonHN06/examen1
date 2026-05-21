"use client";
import { useApp } from "@/providers/ApiProvider";
import React from "react";

export default function ListaGastos() {
  const { gastos, cargandoGastos } = useApp();

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 w-full max-w-md">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Lista de Gastos
      </h2>
      {cargandoGastos ? (
        <p className="text-gray-500">Cargando gastos...</p>
      ) : (
        <ul className="space-y-2">
          {gastos.map((gasto) => (
            <li
              key={gasto.id}
              className="flex justify-between items-center bg-gray-50 border border-gray-200 rounded-md px-3 py-2"
            >
              <span className="font-semibold text-gray-700">
                {gasto.categoria}
              </span>
              <span className="font-medium text-gray-800">L {gasto.monto}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
