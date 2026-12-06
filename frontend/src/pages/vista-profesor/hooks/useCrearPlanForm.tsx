import { useMemo, useState } from "react";
import type { Pausa, PlanFormErrores, PlanFormState } from "../../../types/planForm";
import type { Alumno } from "../gestionar-alumno/components-comunes/types";


const DIAS_PLAN = 28; // el plan dura 4 semanas

const sumarDias = (iso: string, dias: number) => {
  const f = new Date(`${iso}T00:00:00`);
  f.setDate(f.getDate() + dias);
  const mm = String(f.getMonth() + 1).padStart(2, "0");
  const dd = String(f.getDate()).padStart(2, "0");
  return `${f.getFullYear()}-${mm}-${dd}`;
};

const ESTADO_INICIAL: PlanFormState = {
  alumnoId: null,
  fechaInicio: "",
  fechaFin: "",
  microPausa: { min: 1, seg: 30 },
  macroPausa: { min: 3, seg: 0 },
};

export function useCrearPlanForm() {
  const [form, setForm] = useState<PlanFormState>(ESTADO_INICIAL);
  const [alumno, setAlumno] = useState<Alumno | null>(null);
  const [mostrarErrores, setMostrarErrores] = useState(false);

  const seleccionarAlumno = (a: Alumno | null) => {
    setAlumno(a);
    setForm((p:any) => ({ ...p, alumnoId: a ? Number(a.id) : null }));
  };

  // Al elegir inicio, sugiere fin = inicio + 4 semanas (editable)
  const cambiarFechaInicio = (iso: string) =>
    setForm((p) => ({
      ...p,
      fechaInicio: iso,
      fechaFin: iso ? sumarDias(iso, DIAS_PLAN) : p.fechaFin,
    }));

  const cambiarFechaFin = (iso: string) => setForm((p:any) => ({ ...p, fechaFin: iso }));
  const cambiarMicroPausa = (v: Pausa) => setForm((p:any) => ({ ...p, microPausa: v }));
  const cambiarMacroPausa = (v: Pausa) => setForm((p:any) => ({ ...p, macroPausa: v }));

  const errores = useMemo<PlanFormErrores>(() => {
    const e: PlanFormErrores = {};
    if (!form.alumnoId) e.alumno = "Seleccioná un alumno.";
    if (!form.fechaInicio) e.fechaInicio = "Elegí la fecha de inicio.";
    if (!form.fechaFin) e.fechaFin = "Elegí la fecha de fin.";
    else if (form.fechaInicio && form.fechaFin < form.fechaInicio)
      e.fechaFin = "La fecha de fin no puede ser anterior al inicio.";
    if (form.microPausa.min * 60 + form.microPausa.seg <= 0) e.microPausa = "Ingresá una pausa mayor a 0.";
    if (form.macroPausa.min * 60 + form.macroPausa.seg <= 0) e.macroPausa = "Ingresá una pausa mayor a 0.";
    return e;
  }, [form]);

  const esValido = Object.keys(errores).length === 0;

  const guardar = async () => {
    setMostrarErrores(true);
    if (!esValido) return;
    // TODO backend: await PlanService.crear({ ...form, rutinas })
  };

  return {
    form, alumno, errores: mostrarErrores ? errores : {},
    seleccionarAlumno, cambiarFechaInicio, cambiarFechaFin,
    cambiarMicroPausa, cambiarMacroPausa, guardar,
  };
}