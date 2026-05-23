import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Lock } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Login() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/app/reservar-cita");
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FA]">
      {/* Lado izquierdo - Imagen */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW50aXN0JTIwY2xpbmljJTIwcHJvZmVzc2lvbmFsJTIwbWVkaWNhbHxlbnwxfHx8fDE3Nzk1NzQ0OTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Clínica Dental"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1976D2]/20 to-transparent"></div>
      </div>

      {/* Lado derecho - Formulario */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo y título */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-md mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-10 h-10 text-[#1976D2]"
              >
                <path d="M12 2C9.5 2 7.5 3.5 7.5 5.5C7.5 6.5 8 7.5 9 8C7 9 5 11 5 14C5 17 7 20 12 22C17 20 19 17 19 14C19 11 17 9 15 8C16 7.5 16.5 6.5 16.5 5.5C16.5 3.5 14.5 2 12 2Z" />
              </svg>
            </div>
            <h1 className="text-3xl mb-2 text-[#263238]">Clínica Dental</h1>
            <p className="text-[#263238]/70">Sistema de Citas Odontológicas</p>
          </div>

          {/* Card del formulario */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl mb-6 text-[#263238] text-center">
              Iniciar Sesión
            </h2>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Usuario */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Usuario
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-[#263238]/40" />
                  </div>
                  <input
                    type="text"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                    placeholder="Ingrese su usuario"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Contraseña
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-[#263238]/40" />
                  </div>
                  <input
                    type="password"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                    placeholder="Ingrese su contraseña"
                  />
                </div>
              </div>

              {/* Botón Ingresar */}
              <button
                type="submit"
                className="w-full bg-[#1976D2] text-white py-3 rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
              >
                Ingresar
              </button>

              {/* Link Registrarse */}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="w-full text-[#1976D2] py-3 rounded-lg border-2 border-[#1976D2] hover:bg-[#E3F2FD] transition-colors"
              >
                Registrarse
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
