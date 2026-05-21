"use client";
import { useApp } from "@/providers/ApiProvider";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const { login } = useApp();
  const router = useRouter();

  function onSubmit() {
    const ok = login(user, pass);
    if (!ok) return alert("Credenciales inválidas");
    router.push("/presupuesto");
  }

  return (
      <div className="w-[340px] border border-gray-200 bg-white p-5 rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-700 mb-5 text-center">
          Inicio de Sesión
        </h2>
        <input
          placeholder="Usuario"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          className="w-full p-2 border text-black border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <div className="h-4" />
        <input
          placeholder="Clave"
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full p-2 border text-black border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />
        <div className="h-5" />
        <button
          onClick={onSubmit}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-md transition"
        >
          Entrar
        </button>
      </div>
  );
}
