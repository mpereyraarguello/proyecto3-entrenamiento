import type { AlumnoResumen } from "../pages/vista-profesor/gestionar-alumno/components-comunes/types";


const BASE = "/alumnos";

export const AlumnoService = {
  buscarPorNombre: async (texto: string): Promise<AlumnoResumen[]> => {
    // TODO backend: reemplazar el mock por
    // return ApiService.get(BASE, { nombre: texto });
    // (no va a quedar así: el front no filtra, lo hace el backend)
    const MOCK: AlumnoResumen[] = [
      { id: 1, nombre: "Mateo", apellido: "Zandrino", correo: "mateo@mail.com", activo: true, objetivos: ["Hipertrofía"] },
      { id: 2, nombre: "Lucía", apellido: "Pérez", correo: "lucia@mail.com", activo: true, objetivos: ["Hipertrofía"] },
    ];
    const t = texto.toLowerCase();
    return MOCK.filter((a) => `${a.nombre} ${a.apellido}`.toLowerCase().includes(t));
  },
};