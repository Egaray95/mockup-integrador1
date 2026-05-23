import { Stethoscope } from "lucide-react";

const especialidades = [
  {
    id: 1,
    nombre: "Odontología General",
    descripcion:
      "Diagnóstico, prevención y tratamiento de enfermedades bucales comunes.",
    icon: "🦷",
  },
  {
    id: 2,
    nombre: "Ortodoncia",
    descripcion:
      "Corrección de la posición de los dientes y la mordida mediante brackets y alineadores.",
    icon: "😁",
  },
  {
    id: 3,
    nombre: "Endodoncia",
    descripcion:
      "Tratamiento de conductos radiculares para salvar dientes dañados o infectados.",
    icon: "🔬",
  },
  {
    id: 4,
    nombre: "Periodoncia",
    descripcion:
      "Prevención y tratamiento de enfermedades de las encías y estructuras de soporte dental.",
    icon: "🩺",
  },
  {
    id: 5,
    nombre: "Odontopediatría",
    descripcion:
      "Atención dental especializada para bebés, niños y adolescentes.",
    icon: "👶",
  },
  {
    id: 6,
    nombre: "Implantología",
    descripcion:
      "Reemplazo de dientes perdidos con implantes dentales de titanio.",
    icon: "⚕️",
  },
  {
    id: 7,
    nombre: "Estética Dental",
    descripcion:
      "Blanqueamiento, carillas y otros tratamientos para mejorar la apariencia de tu sonrisa.",
    icon: "✨",
  },
  {
    id: 8,
    nombre: "Cirugía Oral",
    descripcion:
      "Extracción de muelas del juicio y otros procedimientos quirúrgicos bucales.",
    icon: "🏥",
  },
];

export default function Especialidades() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Especialidades</h1>
        <p className="text-[#263238]/70">
          Conoce nuestros servicios odontológicos
        </p>
      </div>

      {/* Grid de especialidades */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {especialidades.map((especialidad) => (
          <div
            key={especialidad.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-[#E3F2FD] rounded-lg flex items-center justify-center flex-shrink-0 text-2xl">
                {especialidad.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg text-[#263238] mb-2">
                  {especialidad.nombre}
                </h3>
                <p className="text-sm text-[#263238]/70 leading-relaxed">
                  {especialidad.descripcion}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info adicional */}
      <div className="mt-8 bg-[#E3F2FD] border-l-4 border-[#1976D2] rounded-lg p-6">
        <div className="flex gap-4">
          <Stethoscope className="w-6 h-6 text-[#1976D2] flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg text-[#263238] mb-2">
              ¿Necesitas ayuda para elegir?
            </h3>
            <p className="text-[#263238]/80">
              Si no estás seguro de qué especialidad necesitas, puedes agendar
              una consulta general y nuestros profesionales te orientarán hacia
              el tratamiento adecuado.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
