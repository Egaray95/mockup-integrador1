import { useNavigate } from "react-router";
import {
  Calendar,
  Clock,
  Stethoscope,
  User,
  Timer,
  DollarSign,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function ConfirmarCita() {
  const navigate = useNavigate();

  const handleConfirmar = () => {
    navigate("/app/cita-exitosa");
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Reservar Cita</h1>
      </div>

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
          <div className="w-16 h-0.5 bg-[#1976D2]"></div>

          {/* Step 2 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1976D2] text-white rounded-full flex items-center justify-center">
                2
              </div>
              <span className="text-[#263238]">Confirmación</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-16 h-0.5 bg-[#DDE3EA]"></div>

          {/* Step 3 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#DDE3EA] text-[#263238]/50 rounded-full flex items-center justify-center">
                3
              </div>
              <span className="text-[#263238]/50">¡Listo!</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl text-[#263238] mb-8 text-center">
          Revisa los detalles de tu cita
        </h2>

        {/* Detalles de la cita */}
        <div className="max-w-2xl mx-auto space-y-6 mb-8">
          {/* Especialidad */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Stethoscope className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Especialidad</p>
              <p className="text-lg text-[#263238]">Ortodoncia</p>
            </div>
          </div>

          {/* Odontólogo */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Odontólogo</p>
              <p className="text-lg text-[#263238]">Dr. Carlos Pérez</p>
            </div>
          </div>

          {/* Fecha */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Fecha</p>
              <p className="text-lg text-[#263238]">
                Sábado 16 de mayo del 2026
              </p>
            </div>
          </div>

          {/* Hora */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Hora</p>
              <p className="text-lg text-[#263238]">10:30 AM</p>
            </div>
          </div>

          {/* Duración aproximada */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <Timer className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Duración aproximada</p>
              <p className="text-lg text-[#263238]">30 minutos</p>
            </div>
          </div>

          {/* Precio */}
          <div className="flex items-center gap-4 pb-4 border-b border-[#DDE3EA]">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[#263238]/60">Precio:</p>
              <p className="text-lg text-[#263238]">S/. 120.00</p>
            </div>
          </div>

          {/* Advertencia */}
          <div className="bg-[#E3F2FD] border-l-4 border-[#1976D2] rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
            <div className="text-sm text-[#263238]/80 leading-relaxed">
              La cita debe ser cancelada hasta 12 horas antes de la fecha
              reservada. Caso contrario se anulará la cita.
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-4 max-w-2xl mx-auto">
          <button
            onClick={() => navigate("/app/reservar-cita")}
            className="px-8 py-3 border-2 border-[#DDE3EA] text-[#263238] rounded-lg hover:bg-[#F5F7FA] transition-colors"
          >
            Atrás
          </button>
          <button
            onClick={handleConfirmar}
            className="flex-1 bg-[#1976D2] text-white py-3 rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
          >
            Confirmar Cita
          </button>
        </div>
      </div>
    </div>
  );
}
