import { Outlet, useNavigate, useLocation } from "react-router";
import {
  Calendar,
  CalendarClock,
  History,
  Stethoscope,
  Users,
  UserCircle,
  LogOut,
  Bell,
} from "lucide-react";

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      section: "Citas",
      items: [
        {
          label: "Reservar Cita",
          path: "/app/reservar-cita",
          icon: Calendar,
        },
        { label: "Mis Citas", path: "/app/mis-citas", icon: CalendarClock },
        {
          label: "Historial de Citas",
          path: "/app/historial-citas",
          icon: History,
        },
      ],
    },
    {
      items: [
        {
          label: "Especialidades",
          path: "/app/especialidades",
          icon: Stethoscope,
        },
        { label: "Odontólogos", path: "/app/odontologos", icon: Users },
        { label: "Mi perfil", path: "/app/mi-perfil", icon: UserCircle },
      ],
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-[#DDE3EA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1976D2] rounded-lg flex items-center justify-center flex-shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                className="w-6 h-6"
              >
                <path d="M12 2C9.5 2 7.5 3.5 7.5 5.5C7.5 6.5 8 7.5 9 8C7 9 5 11 5 14C5 17 7 20 12 22C17 20 19 17 19 14C19 11 17 9 15 8C16 7.5 16.5 6.5 16.5 5.5C16.5 3.5 14.5 2 12 2Z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#263238] leading-tight">
                Clínica Internacional
              </p>
              <p className="text-sm text-[#263238] leading-tight">
                Perú-Cuba
              </p>
            </div>
          </div>
        </div>

        {/* Avatar Usuario */}
        <div className="p-6 border-b border-[#DDE3EA]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#E3F2FD] rounded-full flex items-center justify-center">
              <UserCircle className="w-8 h-8 text-[#1976D2]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#263238] truncate">Usuario</p>
            </div>
          </div>
        </div>

        {/* Menú */}
        <nav className="flex-1 p-4 overflow-y-auto">
          {menuItems.map((group, groupIndex) => (
            <div key={groupIndex} className="mb-6">
              {group.section && (
                <p className="px-3 mb-2 text-xs uppercase tracking-wider text-[#263238]/60">
                  {group.section}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                        active
                          ? "bg-[#1976D2] text-white"
                          : "text-[#263238] hover:bg-[#E3F2FD]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Cerrar sesión */}
        <div className="p-4 border-t border-[#DDE3EA]">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#263238] hover:bg-[#E3F2FD] transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col">
        {/* Header superior */}
        <header className="bg-white shadow-sm px-8 py-4 flex items-center justify-end gap-4">
          <button className="relative p-2 hover:bg-[#F5F7FA] rounded-full transition-colors">
            <Bell className="w-5 h-5 text-[#263238]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#E3F2FD] rounded-full flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-[#1976D2]" />
            </div>
            <span className="text-sm text-[#263238]">Usuario</span>
          </div>
        </header>

        {/* Contenido de la página */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
