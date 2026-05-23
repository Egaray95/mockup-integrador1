import { Calendar, Clock, User, MapPin, CheckCircle2, XCircle } from "lucide-react";

const historial = [
  {
    id: 1,
    especialidad: "Limpieza Dental",
    odontologo: "Dra. María López",
    fecha: "Martes 10 de abril del 2026",
    hora: "11:00 AM",
    sede: "San Isidro, Lima",
    estado: "Completada",
  },
  {
    id: 2,
    especialidad: "Extracción de Muela",
    odontologo: "Dr. Juan Pérez",
    fecha: "Viernes 28 de marzo del 2026",
    hora: "09:30 AM",
    sede: "Miraflores, Lima",
    estado: "Completada",
  },
  {
    id: 3,
    especialidad: "Consulta General",
    odontologo: "Dr. Carlos Mendoza",
    fecha: "Lunes 15 de febrero del 2026",
    hora: "02:00 PM",
    sede: "San Isidro, Lima",
    estado: "Cancelada",
  },
];

export default function HistorialCitas() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Historial de Citas</h1>
        <p className="text-[#263238]/70">
          Revisa tus citas anteriores
        </p>
      </div>

      {/* Lista de historial */}
      <div className="space-y-6">
        {historial.map((cita) => (
          <div
            key={cita.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl text-[#263238] mb-1">
                  {cita.especialidad}
                </h3>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 text-sm rounded-full ${
                    cita.estado === "Completada"
                      ? "bg-[#4CAF50]/10 text-[#4CAF50]"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {cita.estado === "Completada" ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  {cita.estado}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-[#1976D2]" />
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Odontólogo</p>
                  <p className="text-sm text-[#263238]">{cita.odontologo}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[#1976D2]" />
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Fecha</p>
                  <p className="text-sm text-[#263238]">{cita.fecha}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#1976D2]" />
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Hora</p>
                  <p className="text-sm text-[#263238]">{cita.hora}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#1976D2]" />
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Sede</p>
                  <p className="text-sm text-[#263238]">{cita.sede}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
