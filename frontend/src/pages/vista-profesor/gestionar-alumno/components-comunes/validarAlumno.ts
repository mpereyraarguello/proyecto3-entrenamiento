import type {
  Alumno,
  AlumnoFormValues,
  ErroresFormularioAlumno,
} from './types';

const REGEX_DNI = /^\d{7,8}$/;
const REGEX_TELEFONO = /^[\d\s+\-()]{7,20}$/;
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarFormularioAlumno(
  valores: AlumnoFormValues,
): ErroresFormularioAlumno {
  const errores: ErroresFormularioAlumno = {};

  if (!valores.nombre.trim()) {
    errores.nombre = 'El nombre es obligatorio.';
  }

  if (!valores.apellido.trim()) {
    errores.apellido = 'El apellido es obligatorio.';
  }

  const dniLimpio = valores.dni.trim();
  if (!dniLimpio) {
    errores.dni = 'El DNI es obligatorio.';
  } else if (!REGEX_DNI.test(dniLimpio)) {
    errores.dni = 'El DNI debe tener 7 u 8 dígitos numéricos.';
  }

  const telefonoLimpio = valores.telefono.trim();
  if (!telefonoLimpio) {
    errores.telefono = 'El teléfono es obligatorio.';
  } else if (!REGEX_TELEFONO.test(telefonoLimpio)) {
    errores.telefono = 'Ingresá un número de teléfono válido.';
  }

  const correoLimpio = valores.correo.trim();
  if (!correoLimpio) {
    errores.correo = 'El correo electrónico es obligatorio.';
  } else if (!REGEX_CORREO.test(correoLimpio)) {
    errores.correo = 'Ingresá un correo electrónico válido.';
  }

  if (!valores.contrasenia) {
    errores.contrasenia = 'La contraseña es obligatoria.';
  } else if (valores.contrasenia.length < 6) {
    errores.contrasenia = 'La contraseña debe tener al menos 6 caracteres.';
  }

  if (valores.objetivos.length === 0) {
    errores.objetivos = 'Seleccioná al menos un objetivo.';
  }

  return errores;
}

export function hayCambiosEnAlumno(
  actual: AlumnoFormValues,
  original: Alumno,
): boolean {
  const objetivosActuales = [...actual.objetivos].sort().join('|');
  const objetivosOriginales = [...original.objetivos].sort().join('|');

  return (
    actual.nombre !== original.nombre ||
    actual.apellido !== original.apellido ||
    actual.dni !== original.dni ||
    actual.telefono !== original.telefono ||
    actual.correo !== original.correo ||
    actual.contrasenia !== original.contrasenia ||
    objetivosActuales !== objetivosOriginales
  );
}
