import { Calendar, Clock, User, MapPin, XCircle } from "lucide-react";

const citas = [
  {
    id: 1,
    especialidad: "Ortodoncia",
    odontologo: "Dr. Carlos Pérez",
    fecha: "Sábado 16 de mayo del 2026",
    hora: "10:30 AM",
    sede: "San Isidro, Lima",
    estado: "Confirmada",
  },
  {
    id: 2,
    especialidad: "Limpieza Dental",
    odontologo: "Dra. Ana García",
    fecha: "Lunes 18 de mayo del 2026",
    hora: "03:00 PM",
    sede: "Miraflores, Lima",
    estado: "Confirmada",
  },
];

export default function MisCitas() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Mis Citas</h1>
        <p className="text-[#263238]/70">
          Gestiona tus citas programadas
        </p>
      </div>

      {/* Lista de citas */}
      <div className="space-y-6">
        {citas.map((cita) => (
          <div
            key={cita.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl text-[#263238] mb-1">
                  {cita.especialidad}
                </h3>
                <span className="inline-block px-3 py-1 bg-[#4CAF50]/10 text-[#4CAF50] text-sm rounded-full">
                  {cita.estado}
                </span>
              </div>
              <button className="text-red-500 hover:text-red-600 transition-colors">
                <XCircle className="w-6 h-6" />
              </button>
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

      {/* Mensaje si no hay citas */}
      {citas.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Calendar className="w-16 h-16 text-[#263238]/20 mx-auto mb-4" />
          <p className="text-[#263238]/60">No tienes citas programadas</p>
        </div>
      )}
    </div>
  );
}
