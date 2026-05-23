import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RegisterForm from "./pages/RegisterForm";
import RegisterOTP from "./pages/RegisterOTP";
import MainLayout from "./layouts/MainLayout";
import ReservarCita from "./pages/ReservarCita";
import ConfirmarCita from "./pages/ConfirmarCita";
import CitaExitosa from "./pages/CitaExitosa";
import MisCitas from "./pages/MisCitas";
import HistorialCitas from "./pages/HistorialCitas";
import Especialidades from "./pages/Especialidades";
import Odontologos from "./pages/Odontologos";
import MiPerfil from "./pages/MiPerfil";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/register/form",
    Component: RegisterForm,
  },
  {
    path: "/register/otp",
    Component: RegisterOTP,
  },
  {
    path: "/app",
    Component: MainLayout,
    children: [
      {
        path: "reservar-cita",
        Component: ReservarCita,
      },
      {
        path: "confirmar-cita",
        Component: ConfirmarCita,
      },
      {
        path: "cita-exitosa",
        Component: CitaExitosa,
      },
      {
        path: "mis-citas",
        Component: MisCitas,
      },
      {
        path: "historial-citas",
        Component: HistorialCitas,
      },
      {
        path: "especialidades",
        Component: Especialidades,
      },
      {
        path: "odontologos",
        Component: Odontologos,
      },
      {
        path: "mi-perfil",
        Component: MiPerfil,
      },
    ],
  },
]);
