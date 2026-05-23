import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Mail } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../components/ui/input-otp";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function RegisterOTP() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  const handleResend = () => {
    setTimer(60);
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
            <h2 className="text-2xl mb-2 text-[#263238] text-center">
              Validar Código
            </h2>
            <h3 className="text-xl mb-6 text-[#263238] text-center">
              de Verificación
            </h3>

            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-[#E3F2FD] rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-[#1976D2]" />
              </div>
            </div>

            <p className="text-center text-[#263238]/70 mb-6">
              Se envió un código de validación
              <br />
              a su correo electrónico
            </p>

            <form onSubmit={handleConfirm} className="space-y-6">
              {/* Código de Verificación */}
              <div>
                <label className="block text-sm mb-3 text-[#263238] text-center">
                  Código de Verificación
                </label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={(value) => setOtp(value)}
                  >
                    <InputOTPGroup className="gap-3">
                      <InputOTPSlot
                        index={0}
                        className="w-12 h-14 text-xl"
                      />
                      <InputOTPSlot
                        index={1}
                        className="w-12 h-14 text-xl"
                      />
                      <InputOTPSlot
                        index={2}
                        className="w-12 h-14 text-xl"
                      />
                      <InputOTPSlot
                        index={3}
                        className="w-12 h-14 text-xl"
                      />
                      <InputOTPSlot
                        index={4}
                        className="w-12 h-14 text-xl"
                      />
                      <InputOTPSlot
                        index={5}
                        className="w-12 h-14 text-xl"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>

              {/* Reenviar código */}
              <div className="text-center space-y-1">
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={timer > 0}
                  className="text-[#1976D2] hover:underline disabled:text-[#263238]/40 disabled:no-underline"
                >
                  Reenviar código de verificación
                </button>
                <p className="text-sm text-[#263238]/60">{timer} segundos</p>
              </div>

              {/* Botón Confirmar */}
              <button
                type="submit"
                className="w-full bg-[#1976D2] text-white py-3 rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
              >
                Confirmar
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}