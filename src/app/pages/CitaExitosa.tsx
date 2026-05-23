import { useNavigate } from "react-router";
import {
  CheckCircle2,
  Calendar,
  Clock,
  Stethoscope,
  User,
  DollarSign,
  Mail,
} from "lucide-react";

export default function CitaExitosa() {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto">
      {/* Steps */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-center gap-4">
          {/* Step 1 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#4CAF50] text-white rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-[#263238]">Selección de Cita</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-16 h-0.5 bg-[#4CAF50]"></div>

          {/* Step 2 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#4CAF50] text-white rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-[#263238]">Confirmación</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-16 h-0.5 bg-[#4CAF50]"></div>

          {/* Step 3 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#4CAF50] text-white rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-[#263238]">¡Listo!</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="bg-white rounded-lg shadow-md p-8">
        {/* Ícono de éxito */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-[#4CAF50]/10 rounded-full mb-6">
            <CheckCircle2 className="w-16 h-16 text-[#4CAF50]" />
          </div>
          <h1 className="text-3xl text-[#263238] mb-3">
            ¡Cita reservada con éxito!
          </h1>
          <p className="text-lg text-[#263238]/70">
            Tu cita ha sido confirmada
          </p>
        </div>

        {/* Detalles de la cita */}
        <div className="max-w-xl mx-auto space-y-4 mb-8">
          {/* Especialidad */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Stethoscope className="w-5 h-5 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Especialidad</p>
              <p className="text-[#263238]">Ortodoncia</p>
            </div>
          </div>

          {/* Odontólogo */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Odontólogo</p>
              <p className="text-[#263238]">Dr. Carlos Pérez</p>
            </div>
          </div>

          {/* Fecha */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Fecha</p>
              <p className="text-[#263238]">Sábado 16 de mayo del 2026</p>
            </div>
          </div>

          {/* Hora */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Hora</p>
              <p className="text-[#263238]">10:30 AM</p>
            </div>
          </div>

          {/* Precio */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-5 h-5 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-[#263238]">S/. 120.00</p>
            </div>
          </div>

          {/* Confirmación por correo */}
          <div className="bg-[#F5F7FA] border border-[#DDE3EA] rounded-lg p-4 flex gap-3">
            <Mail className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#263238]/80">
              Los detalles de la cita han sido enviada al correo:
              edy_garay@hotmail.com
            </p>
          </div>
        </div>

        {/* Botón */}
        <div className="text-center">
          <button
            onClick={() => navigate("/app/mis-citas")}
            className="px-12 py-3 bg-[#1976D2] text-white rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
          >
            Ir a mis Citas
          </button>
        </div>
      </div>
    </div>
  );
}
