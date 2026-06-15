import { schema, Model } from "mongoose"

const Esqueleto_de_tabla = Schema({
  nombre = String,
  matricula: Number,
  materias: String
  calificacion_por_materia: String,
  asistencia: Number,
  promedio: Number,
  Grado: Number
});

const Tabla = model("Tabla_de_predicción");
