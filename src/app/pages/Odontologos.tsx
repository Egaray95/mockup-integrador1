import { Star, MapPin, Briefcase } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const odontologos = [
  {
    id: 1,
    nombre: "Dr. Carlos Mendoza",
    especialidad: "Odontología General",
    experiencia: "15 años",
    sede: "San Isidro, Lima",
    rating: 5,
    imagen:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    nombre: "Dra. Ana García",
    especialidad: "Ortodoncia",
    experiencia: "12 años",
    sede: "Miraflores, Lima",
    rating: 5,
    imagen:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    nombre: "Dr. Juan Pérez",
    especialidad: "Endodoncia",
    experiencia: "10 años",
    sede: "San Isidro, Lima",
    rating: 5,
    imagen:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    nombre: "Dra. María López",
    especialidad: "Periodoncia",
    experiencia: "8 años",
    sede: "Surco, Lima",
    rating: 4,
    imagen:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    nombre: "Dr. Roberto Sánchez",
    especialidad: "Implantología",
    experiencia: "18 años",
    sede: "San Isidro, Lima",
    rating: 5,
    imagen:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    nombre: "Dra. Laura Vargas",
    especialidad: "Odontopediatría",
    experiencia: "9 años",
    sede: "Miraflores, Lima",
    rating: 5,
    imagen:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc5NTc0NDk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function Odontologos() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Odontólogos</h1>
        <p className="text-[#263238]/70">
          Conoce a nuestro equipo de especialistas
        </p>
      </div>

      {/* Grid de odontólogos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {odontologos.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all hover:-translate-y-1"
          >
            {/* Avatar */}
            <div className="text-center mb-4">
              <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden bg-[#E3F2FD]">
                <ImageWithFallback
                  src={doctor.imagen}
                  alt={doctor.nombre}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg text-[#263238] mb-1">{doctor.nombre}</h3>
              <p className="text-sm text-[#263238]/70 mb-2">
                {doctor.especialidad}
              </p>
              {/* Rating */}
              <div className="flex items-center justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= doctor.rating
                        ? "fill-[#FFB400] text-[#FFB400]"
                        : "text-[#DDE3EA]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-3 border-t border-[#DDE3EA] pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-4 h-4 text-[#1976D2]" />
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Experiencia</p>
                  <p className="text-sm text-[#263238]">{doctor.experiencia}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-[#1976D2]" />
                </div>
                <div>
                  <p className="text-xs text-[#263238]/60">Sede</p>
                  <p className="text-sm text-[#263238]">{doctor.sede}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
