"use client";
import { useApp } from "@/providers/ApiProvider";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { autenticado, logout, usuario } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!autenticado) router.push("/");
  }, [autenticado, router]);
  if (!autenticado) return null;

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-5">
      <div className="max-w-5xl mx-auto bg-white border border-gray-200 rounded-lg shadow-sm p-5">
        <header className="flex items-center gap-3 border-b border-gray-200 pb-4">
          <strong className="text-xl font-semibold text-gray-800">
            Administrador de Gastos
          </strong>
          <span className="text-gray-500">Usuario: {usuario}</span>
          <nav className="ml-auto flex items-center gap-3">
            <Link
              href="/presupuesto"
              className="text-gray-700 hover:text-black transition"
            >
              Presupuesto
            </Link>
            <Link
              href="/gastos"
              className="text-gray-700 hover:text-black transition"
            >
              Gastos
            </Link>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-md transition"
            >
              Salir
            </button>
          </nav>
        </header>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
