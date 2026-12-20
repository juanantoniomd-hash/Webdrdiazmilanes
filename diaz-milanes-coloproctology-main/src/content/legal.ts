/**
 * Datos del titular para el aviso legal y la política de privacidad.
 * Un campo con `null` aparece en la web resaltado como "Pendiente" hasta que se rellene aquí.
 */
export const owner: Record<OwnerField, string | null> = {
  fullName: "Juan Antonio Díaz Milanés",
  nif: "0919****T",
  profession: "Médico especialista en Cirugía General y del Aparato Digestivo",
  collegeNumber: "24/4116161",
  college: "Colegio Oficial de Médicos de León",
  practice:
    "Actividad profesional desarrollada en los centros HM Regla y HM San Francisco (Registro Sanitario de Castilla y León n.º 24-C11-0008) y centros asociados para tratamientos quirúrgicos.",
  address: "Calle Cardenal Landázuri, 2, 24003 León, España",
  phone: "987 236 900",
  email: "drdiazmilanes@gmail.com",
  website: "www.drdiazmilanes.com",
};

export type OwnerField =
  | "fullName"
  | "nif"
  | "profession"
  | "collegeNumber"
  | "college"
  | "practice"
  | "address"
  | "phone"
  | "email"
  | "website";

export const ownerLabels: Record<OwnerField, string> = {
  fullName: "Titular y responsable",
  nif: "NIF",
  profession: "Profesión",
  collegeNumber: "Número de colegiado",
  college: "Colegio profesional",
  practice: "Ejercicio profesional",
  address: "Domicilio profesional",
  phone: "Teléfono de contacto",
  email: "Correo electrónico de contacto",
  website: "Nombre de dominio",
};

export const ownerFieldOrder: OwnerField[] = [
  "fullName",
  "nif",
  "profession",
  "collegeNumber",
  "college",
  "practice",
  "address",
  "phone",
  "email",
  "website",
];

export const legalUpdated = "diciembre de 2026";
