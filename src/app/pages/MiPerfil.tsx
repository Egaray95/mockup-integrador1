import { useState } from "react";
import { User, Mail, Phone, MapPin, Calendar, Save } from "lucide-react";

export default function MiPerfil() {
  const [nombres, setNombres] = useState("Edy Andrés");
  const [apellidoPaterno, setApellidoPaterno] = useState("Garay");
  const [apellidoMaterno, setApellidoMaterno] = useState("Huamani");
  const [correo, setCorreo] = useState("edy_garay@hotmail.com");
  const [telefono, setTelefono] = useState("+51 987 654 321");
  const [direccion, setDireccion] = useState("Av. Javier Prado 123, San Isidro");
  const [fechaNacimiento, setFechaNacimiento] = useState("1990-05-15");

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Perfil actualizado correctamente");
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#263238] mb-2">Mi Perfil</h1>
        <p className="text-[#263238]/70">
          Administra tu información personal
        </p>
      </div>

      {/* Card del perfil */}
      <div className="bg-white rounded-lg shadow-md">
        {/* Avatar y nombre */}
        <div className="p-8 border-b border-[#DDE3EA]">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-[#E3F2FD] rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-[#1976D2]" />
            </div>
            <div>
              <h2 className="text-2xl text-[#263238] mb-1">
                {nombres} {apellidoPaterno} {apellidoMaterno}
              </h2>
              <p className="text-[#263238]/70">{correo}</p>
            </div>
          </div>
        </div>

        {/* Formulario */}
        <form onSubmit={handleGuardar} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Nombres */}
            <div>
              <label className="block text-sm mb-2 text-[#263238]">
                Nombres
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-[#263238]/40" />
                </div>
                <input
                  type="text"
                  value={nombres}
                  onChange={(e) => setNombres(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                />
              </div>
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
              />
            </div>

            {/* Correo Electrónico */}
            <div>
              <label className="block text-sm mb-2 text-[#263238]">
                Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-[#263238]/40" />
                </div>
                <input
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Teléfono */}
            <div>
              <label className="block text-sm mb-2 text-[#263238]">
                Teléfono
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-[#263238]/40" />
                </div>
                <input
                  type="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Fecha de Nacimiento */}
            <div>
              <label className="block text-sm mb-2 text-[#263238]">
                Fecha de Nacimiento
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-[#263238]/40" />
                </div>
                <input
                  type="date"
                  value={fechaNacimiento}
                  onChange={(e) => setFechaNacimiento(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Dirección */}
            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-[#263238]">
                Dirección
              </label>
              <div className="relative">
                <div className="absolute top-3 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-[#263238]/40" />
                </div>
                <input
                  type="text"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-[#DDE3EA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1976D2] focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Botón Guardar */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-3 bg-[#1976D2] text-white rounded-lg hover:bg-[#1565C0] transition-colors shadow-md"
            >
              <Save className="w-5 h-5" />
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
