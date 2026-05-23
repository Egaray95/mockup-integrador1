import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function RegisterForm() {
  const navigate = useNavigate();
  const [nombres, setNombres] = useState("");
  const [apellidoPaterno, setApellidoPaterno] = useState("");
  const [apellidoMaterno, setApellidoMaterno] = useState("");
  const [correo, setCorreo] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const handleRegistrar = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDialog(true);
  };

  const handleConfirm = () => {
    setShowDialog(false);
    navigate("/register/otp");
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
              Registrarse
            </h2>

            <form onSubmit={handleRegistrar} className="space-y-5">
              {/* Nombres */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Nombres
                </label>
                <input
                  type="text"
                  value={nombres}
                  onChange={(e) => setNombres(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                  placeholder="Ingrese sus nombres"
                />
              </div>

              {/* Apellido Paterno */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Apellido Paterno
                </label>
                <input
                  type="text"
                  value={apellidoPaterno}
                  onChange={(e) => setApellidoPaterno(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                  placeholder="Ingrese apellido paterno"
                />
              </div>

              {/* Apellido Materno */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Apellido Materno
                </label>
                <input
                  type="text"
                  value={apellidoMaterno}
                  onChange={(e) => setApellidoMaterno(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                  placeholder="Ingrese apellido materno"
                />
              </div>

              {/* Correo Electrónico */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                  placeholder="ejemplo@correo.com"
                />
              </div>

              {/* Botón Registrar */}
              <button
                type="submit"
                className="w-full bg-[#1976D2] text-white py-3 rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
              >
                Registrar
              </button>

              {/* Link Iniciar sesión */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="text-[#1976D2] hover:underline"
                >
                  iniciar sesión
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Dialog de confirmación */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="text-xl text-center text-[#263238]">
              Confirmación
            </DialogTitle>
            <DialogDescription className="text-center pt-4 text-[#263238]/70">
              ¿Está seguro de registrarse?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-3 sm:justify-center">
            <button
              onClick={() => setShowDialog(false)}
              className="px-8 py-2 border-2 border-[#DDE3EA] text-[#263238] rounded-lg hover:bg-[#F5F7FA] transition-colors"
            >
              No
            </button>
            <button
              onClick={handleConfirm}
              className="px-8 py-2 bg-[#4CAF50] text-white rounded-lg hover:bg-[#45A049] transition-colors"
            >
              Sí
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
