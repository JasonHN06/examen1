import Login from "@/components/Login";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen grid place-items-center bg-gray-100 font-sans">
      <Login />
    </div>
  );
}
