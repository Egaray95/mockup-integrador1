import { useState } from "react";
import { useNavigate } from "react-router";
import { Calendar, ChevronDown, Star } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const horarios = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "03:00 PM",
  "04:30 PM",
];

export default function ReservarCita() {
  const navigate = useNavigate();
  const [especialidad, setEspecialidad] = useState("Odontología General");
  const [odontologo, setOdontologo] = useState("Dr. Carlos Mendoza");
  const [fecha, setFecha] = useState("2026-05-05");
  const [horarioSeleccionado, setHorarioSeleccionado] = useState("");
  const [observaciones, setObservaciones] = useState("");

  const handleSiguiente = () => {
    navigate("/app/confirmar-cita");
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Reservar Cita</h1>
        <p className="text-[#263238]/70">
          Siga los pasos para programar su atención odontológica
        </p>
      </div>

      {/* Steps */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-center gap-4">
          {/* Step 1 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1976D2] text-white rounded-full flex items-center justify-center">
                1
              </div>
              <span className="text-[#263238]">Selección de Cita</span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-16 h-0.5 bg-[#DDE3EA]"></div>

          {/* Step 2 */}
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#DDE3EA] text-[#263238]/50 rounded-full flex items-center justify-center">
                2
              </div>
              <span className="text-[#263238]/50">Confirmación</span>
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

      {/* Contenido principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulario - 2 columnas */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-8">
            <form className="space-y-6">
              {/* Especialidad */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Especialidad
                </label>
                <div className="relative">
                  <select
                    value={especialidad}
                    onChange={(e) => setEspecialidad(e.target.value)}
                    className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all appearance-none bg-white"
                  >
                    <option value="Odontología General">
                      Odontología General
                    </option>
                    <option value="Ortodoncia">Ortodoncia</option>
                    <option value="Endodoncia">Endodoncia</option>
                    <option value="Periodoncia">Periodoncia</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <ChevronDown className="h-5 w-5 text-[#263238]/40" />
                  </div>
                </div>
              </div>

              {/* Odontólogo */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Odontólogo
                </label>
                <div className="relative">
                  <select
                    value={odontologo}
                    onChange={(e) => setOdontologo(e.target.value)}
                    className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all appearance-none bg-white"
                  >
                    <option value="Dr. Carlos Mendoza">Dr. Carlos Mendoza</option>
                    <option value="Dra. Ana García">Dra. Ana García</option>
                    <option value="Dr. Juan Pérez">Dr. Juan Pérez</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <ChevronDown className="h-5 w-5 text-[#263238]/40" />
                  </div>
                </div>
              </div>

              {/* Fecha */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Fecha
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-[#263238]/40" />
                  </div>
                </div>
              </div>

              {/* Horarios Disponibles */}
              <div>
                <label className="block text-sm mb-3 text-[#263238]">
                  Horarios disponibles
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {horarios.map((horario) => (
                    <button
                      key={horario}
                      type="button"
                      onClick={() => setHorarioSeleccionado(horario)}
                      className={`py-2.5 px-4 rounded-lg border-2 transition-all ${
                        horarioSeleccionado === horario
                          ? "bg-[#1976D2] border-[#1976D2] text-white"
                          : "border-[#DDE3EA] text-[#263238] hover:border-[#1976D2] hover:bg-[#E3F2FD]"
                      }`}
                    >
                      {horario}
                    </button>
                  ))}
                </div>
              </div>

              {/* Observaciones */}
              <div>
                <label className="block text-sm mb-2 text-[#263238]">
                  Observaciones (Opcional)
                </label>
                <textarea
                  value={observaciones}
                  onChange={(e) => setObservaciones(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all resize-none"
                  placeholder="¿Algún síntoma o detalle que debamos saber?"
                />
              </div>

              {/* Botones */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate("/app/mis-citas")}
                  className="px-8 py-3 border-2 border-[#DDE3EA] text-[#263238] rounded-lg hover:bg-[#F5F7FA] transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSiguiente}
                  className="flex-1 bg-[#1976D2] text-white py-3 rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
                >
                  Siguiente paso
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Información del Odontólogo - 1 columna */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-[#E3F2FD]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Dr. Carlos Mendoza"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl text-[#263238] mb-1">
                Dr. Carlos Mendoza
              </h3>
              <p className="text-sm text-[#263238]/70 mb-3">
                Odontología General
              </p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-[#FFB400] text-[#FFB400]"
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-[#DDE3EA] pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[#1976D2]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Experiencia</p>
                  <p className="text-sm text-[#263238]">15 años</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[#1976D2]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Sede</p>
                  <p className="text-sm text-[#263238]">San Isidro, Lima</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DDE3EA]">
                <p className="text-sm text-[#263238]/70 leading-relaxed">
                  Especialista en odontología general con amplia experiencia en
                  tratamientos preventivos y restaurativos. Comprometido con la
                  salud bucal de sus pacientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
