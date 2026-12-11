/* UGR Horario - Docentes (capa de datos)
 *
 * Declara los dos globales de la capa de docentes: "DOCENTES" son las
 * asignaciones (qué profesor da la teoría de una letra de grupo —groupLetter
 * "A"— o las prácticas de un subgrupo —"A1"-) y "PROFESORES" son los perfiles,
 * uno por (asignatura, modalidad, nombre).
 *
 * Las asignaciones son las que publica la ETSIIT en sus guías docentes: las
 * deriva tools/ugr-pipeline/guias.js de guias-docentes.json. Los perfiles son la
 * muestra: con los nombres reales que publican las guías y **opiniones,
 * dificultades y razones inventadas** (tools/ugr-pipeline/sample-opinions.js y
 * sample-difficulties.js), porque lo que la hoja dice de cada uno viaja cifrado
 * en datasets/ugr/gi/package.enc.json y se superpone al escribir la contraseña.
 * Fichero generado: no lo edites a mano; cambia los fixtures y ejecuta
 * tools/ugr-pipeline/emit-seed.mjs.
 */
const DOCENTES = [
  {
    "key": "FFT-A",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "FFT-E",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "FFT-F",
    "name": "Pedro García Fernández",
    "subjectCode": "FFT",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "FFT-C",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "FFT-D",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "FFT-B",
    "name": "José Luis Padilla de la Torre",
    "subjectCode": "FFT",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "FFT-A1",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-E1",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-E2",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-E3",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-A2",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-A3",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-B1",
    "name": "Pablo Escobedo Araque",
    "subjectCode": "FFT",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-B3",
    "name": "Pablo Escobedo Araque",
    "subjectCode": "FFT",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-F1",
    "name": "Pedro García Fernández",
    "subjectCode": "FFT",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-F2",
    "name": "Pedro García Fernández",
    "subjectCode": "FFT",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-D2",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-D3",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-C1",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-C2",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-D1",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FFT-B2",
    "name": "Marco Antonio Villena Sanchez",
    "subjectCode": "FFT",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-E",
    "name": "Jesús García Miranda",
    "subjectCode": "ALEM",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "ALEM-F",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "ALEM",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "ALEM-A",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ALEM-D",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "ALEM-B",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "ALEM-C",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "ALEM-D2",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "ALEM",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-D1",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "ALEM",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-E1",
    "name": "Jesús García Miranda",
    "subjectCode": "ALEM",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-E2",
    "name": "Jesús García Miranda",
    "subjectCode": "ALEM",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-E3",
    "name": "Jesús García Miranda",
    "subjectCode": "ALEM",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-D3",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "ALEM",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-F1",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "ALEM",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-F2",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "ALEM",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-A1",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-A2",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-A3",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-B1",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-B2",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-B3",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-C1",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALEM-C2",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-E",
    "name": "José Luis Garrido Bullejos",
    "subjectCode": "SO",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "SO-A",
    "name": "Miguel Lastra Leidinger",
    "subjectCode": "SO",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SO-D",
    "name": "Alejandro José León Salas",
    "subjectCode": "SO",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "SO-C",
    "name": "Patricia Paderewski Rodríguez",
    "subjectCode": "SO",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "SO-B",
    "name": "Pablo Antonio Pico Valencia",
    "subjectCode": "SO",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "SO-A3",
    "name": "Germán Arroyo Moreno",
    "subjectCode": "SO",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-D3",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "SO",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-B1",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "SO",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-B3",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "SO",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-E2",
    "name": "María José Gacto Colorado",
    "subjectCode": "SO",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-B2",
    "name": "María José Gacto Colorado",
    "subjectCode": "SO",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-C1",
    "name": "María José Gacto Colorado",
    "subjectCode": "SO",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-A1",
    "name": "José Luis Garrido Bullejos",
    "subjectCode": "SO",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-D1",
    "name": "Alejandro José León Salas",
    "subjectCode": "SO",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-D2",
    "name": "Alejandro José León Salas",
    "subjectCode": "SO",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-E3",
    "name": "Alejandro José León Salas",
    "subjectCode": "SO",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-A2",
    "name": "Carlos Molina Fernández",
    "subjectCode": "SO",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-C2",
    "name": "Patricia Paderewski Rodríguez",
    "subjectCode": "SO",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-C3",
    "name": "Patricia Paderewski Rodríguez",
    "subjectCode": "SO",
    "groupLetter": "C3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SO-E1",
    "name": "Ángel Ruiz Zafra",
    "subjectCode": "SO",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-B",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "SCD",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "SCD-C",
    "name": "José Ángel Segura Muros",
    "subjectCode": "SCD",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "SCD-D",
    "name": "José Ángel Segura Muros",
    "subjectCode": "SCD",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "SCD-A",
    "name": "Carlos Ureña Almagro",
    "subjectCode": "SCD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SCD-E",
    "name": "Pedro Villar Castro",
    "subjectCode": "SCD",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "SCD-A2",
    "name": "Miguel Lastra Leidinger",
    "subjectCode": "SCD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-A3",
    "name": "Miguel Lastra Leidinger",
    "subjectCode": "SCD",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-B2",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "SCD",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-B3",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "SCD",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-A1",
    "name": "Ana María Sánchez López",
    "subjectCode": "SCD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-E2",
    "name": "Ana María Sánchez López",
    "subjectCode": "SCD",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-B1",
    "name": "Ana María Sánchez López",
    "subjectCode": "SCD",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-C3",
    "name": "Ana María Sánchez López",
    "subjectCode": "SCD",
    "groupLetter": "C3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-D1",
    "name": "José Ángel Segura Muros",
    "subjectCode": "SCD",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-D2",
    "name": "José Ángel Segura Muros",
    "subjectCode": "SCD",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-E1",
    "name": "Andrés Silva Pérez",
    "subjectCode": "SCD",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-D3",
    "name": "Pedro Villar Castro",
    "subjectCode": "SCD",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-C1",
    "name": "Pedro Villar Castro",
    "subjectCode": "SCD",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SCD-C2",
    "name": "Pedro Villar Castro",
    "subjectCode": "SCD",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-A",
    "name": "Ignacio Aguilera Martos",
    "subjectCode": "DDSI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DDSI-B",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "DDSI",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "DDSI-D",
    "name": "David Criado Ramón",
    "subjectCode": "DDSI",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "DDSI-C",
    "name": "Carlos Alberto Cruz Corona",
    "subjectCode": "DDSI",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "DDSI-A3",
    "name": "Ignacio Aguilera Martos",
    "subjectCode": "DDSI",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-A2",
    "name": "Francisco Javier Baldán Lozano",
    "subjectCode": "DDSI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-B3",
    "name": "Francisco Javier Baldán Lozano",
    "subjectCode": "DDSI",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-D1",
    "name": "Francisco Javier Baldán Lozano",
    "subjectCode": "DDSI",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-B1",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "DDSI",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-D2",
    "name": "David Criado Ramón",
    "subjectCode": "DDSI",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-C1",
    "name": "Carlos Alberto Cruz Corona",
    "subjectCode": "DDSI",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-C2",
    "name": "Carlos Alberto Cruz Corona",
    "subjectCode": "DDSI",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-A1",
    "name": "María José Martín Bautista",
    "subjectCode": "DDSI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DDSI-B2",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "DDSI",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-A",
    "name": "Germán Arroyo Moreno",
    "subjectCode": "IG",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IG-C",
    "name": "Antonio López Fernández",
    "subjectCode": "IG",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "IG-E",
    "name": "Domingo Martín Perandrés",
    "subjectCode": "IG",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "IG-B",
    "name": "Juan Carlos Torres Cantero",
    "subjectCode": "IG",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "IG-D",
    "name": "Juan Carlos Torres Cantero",
    "subjectCode": "IG",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "IG-A3",
    "name": "Santiago Carbó García",
    "subjectCode": "IG",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-E1",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "IG",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-E2",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "IG",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-B1",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "IG",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-B3",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "IG",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-A1",
    "name": "Luis López Escudero",
    "subjectCode": "IG",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-A2",
    "name": "Luis López Escudero",
    "subjectCode": "IG",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-B2",
    "name": "Luis López Escudero",
    "subjectCode": "IG",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-C1",
    "name": "Antonio López Fernández",
    "subjectCode": "IG",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-C2",
    "name": "Antonio López Fernández",
    "subjectCode": "IG",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-D2",
    "name": "Guillermo Medialdea Burgos",
    "subjectCode": "IG",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IG-D1",
    "name": "Guillermo Medialdea Burgos",
    "subjectCode": "IG",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-A",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ISE-B",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "ISE-C",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "ISE-D",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "ISE-E",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "ISE-C2",
    "name": "Eusebio Naif Al-Soliman Fuentes",
    "subjectCode": "ISE",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-B2",
    "name": "Oresti Baños Legrán",
    "subjectCode": "ISE",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-E3",
    "name": "Juan Helios García Guzmán",
    "subjectCode": "ISE",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-D1",
    "name": "Juan Helios García Guzmán",
    "subjectCode": "ISE",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-C1",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-A1",
    "name": "Alberto Guillén Perales",
    "subjectCode": "ISE",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-B3",
    "name": "Alberto Guillén Perales",
    "subjectCode": "ISE",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-D2",
    "name": "Diego Navarro Cabrera",
    "subjectCode": "ISE",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-E2",
    "name": "Diego Navarro Cabrera",
    "subjectCode": "ISE",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-A2",
    "name": "Alberto Ortega Ruiz",
    "subjectCode": "ISE",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-B1",
    "name": "Alberto Ortega Ruiz",
    "subjectCode": "ISE",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-E1",
    "name": "Ciro Rodríguez León",
    "subjectCode": "ISE",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISE-A3",
    "name": "Ciro Rodríguez León",
    "subjectCode": "ISE",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "DBA-A",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "DBA",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DBA-A1",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "DBA",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DBA-A2",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "DBA",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DBA-A3",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "DBA",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "DGP-A",
    "name": "María José Rodríguez Fortiz",
    "subjectCode": "DGP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DGP-A1",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "DGP",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DGP-A2",
    "name": "María Belén Prados Suárez",
    "subjectCode": "DGP",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DGP-A3",
    "name": "María Belén Prados Suárez",
    "subjectCode": "DGP",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "DGP-A4",
    "name": "María Belén Prados Suárez",
    "subjectCode": "DGP",
    "groupLetter": "A4",
    "modalidad": "Prácticas"
  },
  {
    "key": "LP-A",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "LP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MDA-A",
    "name": "María Luisa Rodríguez Almendros",
    "subjectCode": "MDA",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MDA-A1",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "MDA",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MDA-A3",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "MDA",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MDA-A2",
    "name": "María José Rodríguez Fortiz",
    "subjectCode": "MDA",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PGV-A",
    "name": "Luis López Escudero",
    "subjectCode": "PGV",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SSO-A",
    "name": "José Antonio Gómez Hernández",
    "subjectCode": "SSO",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IA-B",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "IA-D",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "IA-E",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "IA-A",
    "name": "Antonio González Muñoz",
    "subjectCode": "IA",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IA-C",
    "name": "Antonio González Muñoz",
    "subjectCode": "IA",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "IA-B2",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "IA",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-E1",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-E2",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-B1",
    "name": "Rubén Garralón López",
    "subjectCode": "IA",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-D2",
    "name": "Francisco G.Raúl Pérez Rodríguez",
    "subjectCode": "IA",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-D3",
    "name": "Francisco G.Raúl Pérez Rodríguez",
    "subjectCode": "IA",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-C1",
    "name": "Francisco G.Raúl Pérez Rodríguez",
    "subjectCode": "IA",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-C2",
    "name": "Francisco G.Raúl Pérez Rodríguez",
    "subjectCode": "IA",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-D1",
    "name": "Francisco G.Raúl Pérez Rodríguez",
    "subjectCode": "IA",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-A1",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "IA",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-A2",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "IA",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-A3",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "IA",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IA-B3",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "IA",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "DSD-A",
    "name": "José Luis Garrido Bullejos",
    "subjectCode": "DSD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DSD-B",
    "name": "José Ángel Segura Muros",
    "subjectCode": "DSD",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "DSD-A1",
    "name": "Luis López Escudero",
    "subjectCode": "DSD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DSD-A2",
    "name": "Luis López Escudero",
    "subjectCode": "DSD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DSD-B1",
    "name": "José Ángel Segura Muros",
    "subjectCode": "DSD",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DSD-B2",
    "name": "José Ángel Segura Muros",
    "subjectCode": "DSD",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DS-A",
    "name": "María del Mar Abad Grau",
    "subjectCode": "DS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DS-B",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "DS",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "DS-A1",
    "name": "María del Mar Abad Grau",
    "subjectCode": "DS",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DS-A2",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "DS",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DS-B1",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "DS",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DS-B2",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "DS",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DIU-B",
    "name": "Miguel Gea Megías",
    "subjectCode": "DIU",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "DIU-A",
    "name": "Rosana Montes Soldado",
    "subjectCode": "DIU",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DIU-B1",
    "name": "Antonio Javier Fernández Ares",
    "subjectCode": "DIU",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DIU-B2",
    "name": "Miguel Gea Megías",
    "subjectCode": "DIU",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DIU-A2",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "DIU",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SG-A",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "SG",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SG-A1",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "SG",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SG-A2",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "SG",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SIBW-A",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "SIBW",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SIBW-B",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "SIBW",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "SIBW-A1",
    "name": "José María Guirao Miras",
    "subjectCode": "SIBW",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SIBW-A2",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "SIBW",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SIBW-B2",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "SIBW",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "CEGE-A",
    "name": "Francisco Juan López Martín",
    "subjectCode": "CEGE",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DI-A",
    "name": "José Antonio Castillo Parrilla",
    "subjectCode": "DI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "EISI-A",
    "name": "Carlos Molina Fernández",
    "subjectCode": "EISI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "AO-A",
    "name": "Santiago Carbó García",
    "subjectCode": "AO",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "NTP-A",
    "name": "Manuel Gómez Olmedo",
    "subjectCode": "NTP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PPR-A",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "PPR",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CA-A",
    "name": "Jerónimo Alaminos Prats",
    "subjectCode": "CA",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CA-B",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "CA-D",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "CA-E",
    "name": "Miguel Martínez Teruel",
    "subjectCode": "CA",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "CA-C",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "CA-A1",
    "name": "Jerónimo Alaminos Prats",
    "subjectCode": "CA",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-F1",
    "name": "Jerónimo Alaminos Prats",
    "subjectCode": "CA",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-A2",
    "name": "Jerónimo Alaminos Prats",
    "subjectCode": "CA",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-D2",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-D3",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-D1",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-E1",
    "name": "Miguel Martínez Teruel",
    "subjectCode": "CA",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-E2",
    "name": "Miguel Martínez Teruel",
    "subjectCode": "CA",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-E3",
    "name": "Miguel Martínez Teruel",
    "subjectCode": "CA",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-F2",
    "name": "Esteban Martínez Vañó",
    "subjectCode": "CA",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-A3",
    "name": "Esteban Martínez Vañó",
    "subjectCode": "CA",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-B3",
    "name": "Esteban Martínez Vañó",
    "subjectCode": "CA",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-B1",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-B2",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-C1",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CA-C2",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-F",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "FP",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "FP-A",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "FP-C",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "FP-B",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "FP-E",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "FP",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "FP-D",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "FP",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "FP-A1",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-A2",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-A3",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-E1",
    "name": "Salvador López Joya",
    "subjectCode": "FP",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-E2",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-B1",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-B2",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-B3",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-C1",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-D2",
    "name": "Javier Martínez Baena",
    "subjectCode": "FP",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-D3",
    "name": "Javier Martínez Baena",
    "subjectCode": "FP",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-F2",
    "name": "Javier Martínez Baena",
    "subjectCode": "FP",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-D1",
    "name": "Javier Martínez Baena",
    "subjectCode": "FP",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-E3",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "FP",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-F1",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "FP",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FP-C2",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "FP",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-B",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FS",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "FS-F",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FS",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "FS-A",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "FS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "FS-E",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FS",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "FS-C",
    "name": "Rosana Montes Soldado",
    "subjectCode": "FS",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "FS-D",
    "name": "Rosana Montes Soldado",
    "subjectCode": "FS",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "FS-E2",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FS",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-E3",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FS",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-A1",
    "name": "Francisco de P. Araque Cuenca",
    "subjectCode": "FS",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-A3",
    "name": "Francisco de P. Araque Cuenca",
    "subjectCode": "FS",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-A2",
    "name": "Kawtar Benghazi Akhlaki Sekkate",
    "subjectCode": "FS",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-C1",
    "name": "Kawtar Benghazi Akhlaki Sekkate",
    "subjectCode": "FS",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-D1",
    "name": "Kawtar Benghazi Akhlaki Sekkate",
    "subjectCode": "FS",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-D3",
    "name": "Santiago Carbó García",
    "subjectCode": "FS",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-F2",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "FS",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-B2",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "FS",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-D2",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FS",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-E1",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FS",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-B3",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FS",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-F1",
    "name": "María Victoria Luzón García",
    "subjectCode": "FS",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-B1",
    "name": "María Victoria Luzón García",
    "subjectCode": "FS",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FS-C2",
    "name": "Janet Pigueiras Del Real",
    "subjectCode": "FS",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-B",
    "name": "Manuela Expósito Ruiz",
    "subjectCode": "ES",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "ES-D",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "ES-E",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "ES-F",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "ES-A",
    "name": "Nuria Rico Castro",
    "subjectCode": "ES",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ES-C",
    "name": "María del Carmen Segovia García",
    "subjectCode": "ES",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "ES-E1",
    "name": "Sanae Fauzi",
    "subjectCode": "ES",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-F2",
    "name": "Sanae Fauzi",
    "subjectCode": "ES",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-A2",
    "name": "Sanae Fauzi",
    "subjectCode": "ES",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-E2",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-E3",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-A1",
    "name": "Fernando Martínez Álvarez",
    "subjectCode": "ES",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-B1",
    "name": "Fernando Martínez Álvarez",
    "subjectCode": "ES",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-B3",
    "name": "Fernando Martínez Álvarez",
    "subjectCode": "ES",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-C1",
    "name": "Fernando Martínez Álvarez",
    "subjectCode": "ES",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-D2",
    "name": "Pablo Morales Álvarez",
    "subjectCode": "ES",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-A3",
    "name": "Pablo Morales Álvarez",
    "subjectCode": "ES",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-B2",
    "name": "Pablo Morales Álvarez",
    "subjectCode": "ES",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-C2",
    "name": "Pablo Morales Álvarez",
    "subjectCode": "ES",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-D1",
    "name": "Pablo Morales Álvarez",
    "subjectCode": "ES",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-D3",
    "name": "Raquel Ortiz Martín",
    "subjectCode": "ES",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ES-F1",
    "name": "Raquel Ortiz Martín",
    "subjectCode": "ES",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IES-C",
    "name": "Javier Delgado Ceballos",
    "subjectCode": "IES",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "IES-A",
    "name": "Encarnación García Sánchez",
    "subjectCode": "IES",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IES-F",
    "name": "David Alejandro Jiménez Jordán",
    "subjectCode": "IES",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "IES-B",
    "name": "María Esmeralda Lardón López",
    "subjectCode": "IES",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "IES-E",
    "name": "María Esmeralda Lardón López",
    "subjectCode": "IES",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "IES-D",
    "name": "Francisco Juan López Martín",
    "subjectCode": "IES",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-B",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "LMD",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-D",
    "name": "Jesús García Miranda",
    "subjectCode": "LMD",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-E",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-A",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "LMD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-C",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "LMD",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-F",
    "name": "Carlos Vela Cabello",
    "subjectCode": "LMD",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "LMD-B1",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "LMD",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-B2",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "LMD",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-B3",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "LMD",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-D3",
    "name": "Jesús García Miranda",
    "subjectCode": "LMD",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-D1",
    "name": "Jesús García Miranda",
    "subjectCode": "LMD",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-D2",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-E1",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-E2",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-E3",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-F2",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-A1",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "LMD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-A2",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "LMD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-A3",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "LMD",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-C1",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "LMD",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-C2",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "LMD",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "LMD-F1",
    "name": "Carlos Vela Cabello",
    "subjectCode": "LMD",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-B",
    "name": "Francisco José Cortijo Bon",
    "subjectCode": "MP",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "MP-A",
    "name": "Javier Martínez Baena",
    "subjectCode": "MP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MP-E",
    "name": "Juan Antonio Morente Molinera",
    "subjectCode": "MP",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "MP-C",
    "name": "David Alejandro Pelta Mochcovsky",
    "subjectCode": "MP",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "MP-D",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "MP",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "MP-F",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "MP",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "MP-B1",
    "name": "Francisco José Cortijo Bon",
    "subjectCode": "MP",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-B2",
    "name": "Francisco José Cortijo Bon",
    "subjectCode": "MP",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-B3",
    "name": "Francisco José Cortijo Bon",
    "subjectCode": "MP",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-D1",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "MP",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-A1",
    "name": "Javier Martínez Baena",
    "subjectCode": "MP",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-A2",
    "name": "Javier Martínez Baena",
    "subjectCode": "MP",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-A3",
    "name": "Javier Martínez Baena",
    "subjectCode": "MP",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-E1",
    "name": "Juan Antonio Morente Molinera",
    "subjectCode": "MP",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-E2",
    "name": "Juan Antonio Morente Molinera",
    "subjectCode": "MP",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-E3",
    "name": "Juan Antonio Morente Molinera",
    "subjectCode": "MP",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-C1",
    "name": "David Alejandro Pelta Mochcovsky",
    "subjectCode": "MP",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-C2",
    "name": "David Alejandro Pelta Mochcovsky",
    "subjectCode": "MP",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-D2",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "MP",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-D3",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "MP",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-F1",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "MP",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MP-F2",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "MP",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-F",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "TOC",
    "groupLetter": "F",
    "modalidad": "Teoría"
  },
  {
    "key": "TOC-A",
    "name": "Jesús Alberto Garrido Alcázar",
    "subjectCode": "TOC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "TOC-E",
    "name": "Jesús González Peñalver",
    "subjectCode": "TOC",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "TOC-B",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "TOC-C",
    "name": "Beatriz Prieto Campos",
    "subjectCode": "TOC",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "TOC-D",
    "name": "Manuel Rodríguez Álvarez",
    "subjectCode": "TOC",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "TOC-F1",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "TOC",
    "groupLetter": "F1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-F2",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "TOC",
    "groupLetter": "F2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-A1",
    "name": "Jesús Alberto Garrido Alcázar",
    "subjectCode": "TOC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-A2",
    "name": "Jesús Alberto Garrido Alcázar",
    "subjectCode": "TOC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-A3",
    "name": "Jesús Alberto Garrido Alcázar",
    "subjectCode": "TOC",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-E1",
    "name": "Jesús González Peñalver",
    "subjectCode": "TOC",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-E2",
    "name": "Jesús González Peñalver",
    "subjectCode": "TOC",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-E3",
    "name": "Jesús González Peñalver",
    "subjectCode": "TOC",
    "groupLetter": "E3",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-D3",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-B1",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-B2",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-B3",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-D1",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-C1",
    "name": "Beatriz Prieto Campos",
    "subjectCode": "TOC",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-C2",
    "name": "Beatriz Prieto Campos",
    "subjectCode": "TOC",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TOC-D2",
    "name": "Manuel Rodríguez Álvarez",
    "subjectCode": "TOC",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-B",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "EC-E",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "EC-A",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "EC-C",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "EC-D",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "EC-E1",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-E2",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-B1",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-B2",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-B3",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-D1",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-D2",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-D3",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-C2",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-A2",
    "name": "Álvaro González Redondo",
    "subjectCode": "EC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-A3",
    "name": "Álvaro González Redondo",
    "subjectCode": "EC",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-C3",
    "name": "Álvaro González Redondo",
    "subjectCode": "EC",
    "groupLetter": "C3",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-A1",
    "name": "Niceto Rafael Luque Sola",
    "subjectCode": "EC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "EC-C1",
    "name": "Niceto Rafael Luque Sola",
    "subjectCode": "EC",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-B",
    "name": "Joaquín Fernández Valdivia",
    "subjectCode": "ED",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "ED-C",
    "name": "Miguel García Silvente",
    "subjectCode": "ED",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "ED-A",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "ED",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ED-D",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "ED-E",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "ED-D3",
    "name": "Salvador López Joya",
    "subjectCode": "ED",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-A3",
    "name": "Salvador López Joya",
    "subjectCode": "ED",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-C1",
    "name": "Salvador López Joya",
    "subjectCode": "ED",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-C3",
    "name": "Salvador López Joya",
    "subjectCode": "ED",
    "groupLetter": "C3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-E2",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "ED",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-C2",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "ED",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-A1",
    "name": "Andrea Morales Garzón",
    "subjectCode": "ED",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-A2",
    "name": "Andrea Morales Garzón",
    "subjectCode": "ED",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-B3",
    "name": "Andrea Morales Garzón",
    "subjectCode": "ED",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-D1",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-D2",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-E1",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-B1",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "ED",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ED-B2",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "ED",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-D",
    "name": "Zoraida Callejas Carrión",
    "subjectCode": "PDOO",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "PDOO-B",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "PDOO",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "PDOO-E",
    "name": "Nuria Medina Medina",
    "subjectCode": "PDOO",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "PDOO-A",
    "name": "Andrés Silva Pérez",
    "subjectCode": "PDOO",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PDOO-C",
    "name": "Andrés Silva Pérez",
    "subjectCode": "PDOO",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "PDOO-A1",
    "name": "Sergio Alonso Burgos",
    "subjectCode": "PDOO",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-C1",
    "name": "Sergio Alonso Burgos",
    "subjectCode": "PDOO",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-C3",
    "name": "Sergio Alonso Burgos",
    "subjectCode": "PDOO",
    "groupLetter": "C3",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-D1",
    "name": "María del Campo Bermúdez Edo",
    "subjectCode": "PDOO",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-D2",
    "name": "María del Campo Bermúdez Edo",
    "subjectCode": "PDOO",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-B2",
    "name": "María del Campo Bermúdez Edo",
    "subjectCode": "PDOO",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-B1",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "PDOO",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-E2",
    "name": "Bartolomé Ortiz Viso",
    "subjectCode": "PDOO",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-D3",
    "name": "Janet Pigueiras Del Real",
    "subjectCode": "PDOO",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-E1",
    "name": "Juan Ruiz De Miras",
    "subjectCode": "PDOO",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-A2",
    "name": "Juan Ruiz De Miras",
    "subjectCode": "PDOO",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-A3",
    "name": "Juan Ruiz De Miras",
    "subjectCode": "PDOO",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-B3",
    "name": "Juan Ruiz De Miras",
    "subjectCode": "PDOO",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "PDOO-C2",
    "name": "Andrés Silva Pérez",
    "subjectCode": "PDOO",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-C",
    "name": "Francisco Javier Abad Ortega",
    "subjectCode": "ALG",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "ALG-E",
    "name": "Francisco Javier Abad Ortega",
    "subjectCode": "ALG",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "ALG-B",
    "name": "Miguel García Silvente",
    "subjectCode": "ALG",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "ALG-A",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "ALG",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ALG-D",
    "name": "Miguel López Pérez",
    "subjectCode": "ALG",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "ALG-A3",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "ALG",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-B2",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "ALG",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-C1",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "ALG",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-D2",
    "name": "Salvador López Joya",
    "subjectCode": "ALG",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-D3",
    "name": "Salvador López Joya",
    "subjectCode": "ALG",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-E1",
    "name": "Salvador López Joya",
    "subjectCode": "ALG",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-C2",
    "name": "Salvador López Joya",
    "subjectCode": "ALG",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-A1",
    "name": "Miguel López Pérez",
    "subjectCode": "ALG",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-B1",
    "name": "Miguel López Pérez",
    "subjectCode": "ALG",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-B3",
    "name": "Miguel López Pérez",
    "subjectCode": "ALG",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "ALG-E2",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "ALG",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-B",
    "name": "Mancia Anguita López",
    "subjectCode": "AC",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "AC-C",
    "name": "María Isabel García Arenas",
    "subjectCode": "AC",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "AC-D",
    "name": "María Isabel García Arenas",
    "subjectCode": "AC",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "AC-E",
    "name": "María Isabel García Arenas",
    "subjectCode": "AC",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "AC-A",
    "name": "Christian Agustín Morillas Gutiérrez",
    "subjectCode": "AC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "AC-A1",
    "name": "Mancia Anguita López",
    "subjectCode": "AC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-A2",
    "name": "Álvaro González Redondo",
    "subjectCode": "AC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-A3",
    "name": "Álvaro González Redondo",
    "subjectCode": "AC",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-B1",
    "name": "Álvaro González Redondo",
    "subjectCode": "AC",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-B2",
    "name": "Álvaro González Redondo",
    "subjectCode": "AC",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-B3",
    "name": "Álvaro González Redondo",
    "subjectCode": "AC",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-D1",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-C2",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-C3",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "C3",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-D2",
    "name": "Aurora Polo Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-D3",
    "name": "Aurora Polo Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-E1",
    "name": "Javier Ubago Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-E2",
    "name": "Javier Ubago Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AC-C1",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "AC",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-E",
    "name": "Christoph Norbert Bergmeir",
    "subjectCode": "FBD",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "FBD-B",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "FBD",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "FBD-A",
    "name": "Antonio Gabriel López Herrera",
    "subjectCode": "FBD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "FBD-C",
    "name": "Antonio Gabriel López Herrera",
    "subjectCode": "FBD",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "FBD-D",
    "name": "Antonio Gabriel López Herrera",
    "subjectCode": "FBD",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "FBD-D3",
    "name": "Christoph Norbert Bergmeir",
    "subjectCode": "FBD",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-E1",
    "name": "Christoph Norbert Bergmeir",
    "subjectCode": "FBD",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-D2",
    "name": "Natalia Ana Díaz Rodríguez",
    "subjectCode": "FBD",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-E2",
    "name": "Natalia Ana Díaz Rodríguez",
    "subjectCode": "FBD",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-D1",
    "name": "Natalia Ana Díaz Rodríguez",
    "subjectCode": "FBD",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-B1",
    "name": "Juan Miguel Medina Rodríguez",
    "subjectCode": "FBD",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-B2",
    "name": "Juan Miguel Medina Rodríguez",
    "subjectCode": "FBD",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-B3",
    "name": "Juan Miguel Medina Rodríguez",
    "subjectCode": "FBD",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-A1",
    "name": "Olga Pons Capote",
    "subjectCode": "FBD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-A2",
    "name": "Olga Pons Capote",
    "subjectCode": "FBD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-A3",
    "name": "Olga Pons Capote",
    "subjectCode": "FBD",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-C1",
    "name": "Carlos Gustavo Porcel Gallego",
    "subjectCode": "FBD",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FBD-C2",
    "name": "Carlos Gustavo Porcel Gallego",
    "subjectCode": "FBD",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-A",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FIS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "FIS-E",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FIS",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "FIS-B",
    "name": "Nuria Medina Medina",
    "subjectCode": "FIS",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "FIS-D",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "FIS",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "FIS-E2",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FIS",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-A3",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "FIS",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-C1",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "FIS",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-C2",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "FIS",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-A2",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FIS",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-B2",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FIS",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-A1",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FIS",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-E1",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FIS",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-B1",
    "name": "Nuria Medina Medina",
    "subjectCode": "FIS",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-D2",
    "name": "José Ángel Segura Muros",
    "subjectCode": "FIS",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FIS-D1",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "FIS",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-C",
    "name": "Juan Manuel López Soler",
    "subjectCode": "FR",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "FR-B",
    "name": "Antonio Miguel Mora García",
    "subjectCode": "FR",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "FR-A",
    "name": "Jorge Navarro Ortiz",
    "subjectCode": "FR",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "FR-D",
    "name": "Jonathan Prados Garzón",
    "subjectCode": "FR",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "FR-E",
    "name": "Jonathan Prados Garzón",
    "subjectCode": "FR",
    "groupLetter": "E",
    "modalidad": "Teoría"
  },
  {
    "key": "FR-B2",
    "name": "Andrés Biedma Pérez",
    "subjectCode": "FR",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-B3",
    "name": "Andrés Biedma Pérez",
    "subjectCode": "FR",
    "groupLetter": "B3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-D2",
    "name": "Natalia Chinchilla Romero",
    "subjectCode": "FR",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-E1",
    "name": "Irene Gosálvez White",
    "subjectCode": "FR",
    "groupLetter": "E1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-A1",
    "name": "Jonathan Prados Garzón",
    "subjectCode": "FR",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-A2",
    "name": "Jonathan Prados Garzón",
    "subjectCode": "FR",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-A3",
    "name": "Antonio Ruiz Moya",
    "subjectCode": "FR",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-B1",
    "name": "Antonio Ruiz Moya",
    "subjectCode": "FR",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-C1",
    "name": "Cleofás Segura Gómez",
    "subjectCode": "FR",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-C2",
    "name": "Cleofás Segura Gómez",
    "subjectCode": "FR",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-D1",
    "name": "Cleofás Segura Gómez",
    "subjectCode": "FR",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "FR-E2",
    "name": "Daniel Vallejo España",
    "subjectCode": "FR",
    "groupLetter": "E2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-C",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "groupLetter": "C",
    "modalidad": "Teoría"
  },
  {
    "key": "MC-D",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "groupLetter": "D",
    "modalidad": "Teoría"
  },
  {
    "key": "MC-A",
    "name": "Serafín Moral García",
    "subjectCode": "MC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MC-B",
    "name": "Serafín Moral García",
    "subjectCode": "MC",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "MC-D3",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "MC",
    "groupLetter": "D3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-D2",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "groupLetter": "D2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-C1",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "groupLetter": "C1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-D1",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "groupLetter": "D1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-B1",
    "name": "Serafín Moral García",
    "subjectCode": "MC",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-B2",
    "name": "Serafín Moral García",
    "subjectCode": "MC",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-A1",
    "name": "Nuria Rodríguez Barroso",
    "subjectCode": "MC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-A2",
    "name": "Nuria Rodríguez Barroso",
    "subjectCode": "MC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-A3",
    "name": "Nicolás Segura Kunsagi",
    "subjectCode": "MC",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "MC-C2",
    "name": "Juan Luis Suárez Díaz",
    "subjectCode": "MC",
    "groupLetter": "C2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AA-B",
    "name": "Salvador García López",
    "subjectCode": "AA",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "AA-A",
    "name": "Francisco Herrera Triguero",
    "subjectCode": "AA",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "AA-A1",
    "name": "Salvador López Joya",
    "subjectCode": "AA",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "AA-B2",
    "name": "Salvador López Joya",
    "subjectCode": "AA",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AA-A2",
    "name": "Manuel Pegalajar Cuéllar",
    "subjectCode": "AA",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AA-A3",
    "name": "Manuel Pegalajar Cuéllar",
    "subjectCode": "AA",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IC-A",
    "name": "Juan Luis Castro Peña",
    "subjectCode": "IC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IC-B",
    "name": "Juan Luis Castro Peña",
    "subjectCode": "IC",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "IC-B1",
    "name": "Juan Luis Castro Peña",
    "subjectCode": "IC",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IC-A1",
    "name": "Andrea Morales Garzón",
    "subjectCode": "IC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IC-A2",
    "name": "Andrea Morales Garzón",
    "subjectCode": "IC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "IC-A3",
    "name": "Andrea Morales Garzón",
    "subjectCode": "IC",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IC-B2",
    "name": "Andrea Morales Garzón",
    "subjectCode": "IC",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MAC-A",
    "name": "Serafín Moral Callejón",
    "subjectCode": "MAC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MAC-B",
    "name": "Serafín Moral Callejón",
    "subjectCode": "MAC",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "MAC-A1",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "MAC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MAC-A2",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "MAC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MH-B",
    "name": "Óscar Cordón García",
    "subjectCode": "MH",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "MH-A",
    "name": "Francisco Herrera Triguero",
    "subjectCode": "MH",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MH-A1",
    "name": "Daniel Molina Cabrera",
    "subjectCode": "MH",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "MH-A2",
    "name": "Daniel Molina Cabrera",
    "subjectCode": "MH",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "MH-A3",
    "name": "Daniel Molina Cabrera",
    "subjectCode": "MH",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "TSI-A",
    "name": "Antonio González Muñoz",
    "subjectCode": "TSI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "TSI-B",
    "name": "Antonio González Muñoz",
    "subjectCode": "TSI",
    "groupLetter": "B",
    "modalidad": "Teoría"
  },
  {
    "key": "TSI-A2",
    "name": "David Criado Ramón",
    "subjectCode": "TSI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TSI-B1",
    "name": "David Criado Ramón",
    "subjectCode": "TSI",
    "groupLetter": "B1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TSI-B2",
    "name": "David Criado Ramón",
    "subjectCode": "TSI",
    "groupLetter": "B2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TSI-A1",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "TSI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TSI-A3",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "TSI",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "CUIA-A",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "CUIA",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CUIA-A1",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "CUIA",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "CUIA-A2",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "CUIA",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SWAP-A",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "SWAP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SWAP-A2",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "SWAP",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SWAP-A1",
    "name": "José Manuel Soto Hidalgo",
    "subjectCode": "SWAP",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SMM-A",
    "name": "Jesús Chamorro Martínez",
    "subjectCode": "SMM",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SMM-A1",
    "name": "Jesús Chamorro Martínez",
    "subjectCode": "SMM",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SMM-A2",
    "name": "Jesús Chamorro Martínez",
    "subjectCode": "SMM",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TW-A",
    "name": "Daniel Molina Cabrera",
    "subjectCode": "TW",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "TDRC-A",
    "name": "Natalia Chinchilla Romero",
    "subjectCode": "TDRC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "TDRC-A1",
    "name": "Andrés Biedma Pérez",
    "subjectCode": "TDRC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "TDRC-A2",
    "name": "Cleofás Segura Gómez",
    "subjectCode": "TDRC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ABD-A",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "ABD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ABD-A2",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "ABD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ABD-A1",
    "name": "David Criado Ramón",
    "subjectCode": "ABD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISI-A",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "ISI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ISI-A1",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "ISI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ISI-A2",
    "name": "Miguel López Pérez",
    "subjectCode": "ISI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PW-A",
    "name": "José Manuel Benítez Sánchez",
    "subjectCode": "PW",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PW-A1",
    "name": "Juan Manuel Fernández Luna",
    "subjectCode": "PW",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SIE-A",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "SIE",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SIE-A1",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "SIE",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SIE-A2",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "SIE",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SMD-A",
    "name": "José Samos Jiménez",
    "subjectCode": "SMD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SMD-A1",
    "name": "Antonio Javier Fernández Ares",
    "subjectCode": "SMD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SMD-A2",
    "name": "José Samos Jiménez",
    "subjectCode": "SMD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "ACAP-A",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "ACAP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "ACAP-A1",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "ACAP",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "ACAP-A2",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "ACAP",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "AS-A",
    "name": "Gustavo Romero López",
    "subjectCode": "AS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "AS-A1",
    "name": "Gustavo Romero López",
    "subjectCode": "AS",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "AS-A2",
    "name": "Gustavo Romero López",
    "subjectCode": "AS",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DHD-A",
    "name": "María Begoña del Pino Prieto",
    "subjectCode": "DHD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DHD-A1",
    "name": "María Begoña del Pino Prieto",
    "subjectCode": "DHD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DHD-A2",
    "name": "María Begoña del Pino Prieto",
    "subjectCode": "DHD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SMP-A",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "SMP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SMP-A1",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "SMP",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SMP-A2",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "SMP",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DSE-A",
    "name": "Francisco Javier Romero Maldonado",
    "subjectCode": "DSE",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DSE-A1",
    "name": "Francisco Javier Romero Maldonado",
    "subjectCode": "DSE",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DSE-A2",
    "name": "Francisco Javier Romero Maldonado",
    "subjectCode": "DSE",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "VC-A",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "VC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "VC-A2",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "VC",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "VC-A3",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "VC",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "VC-A1",
    "name": "Siham Tabik Ouled Hrour",
    "subjectCode": "VC",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "NPI-A",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "NPI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "NPI-A1",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "NPI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "NPI-A2",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "NPI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "NPI-A3",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "NPI",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "PL-A",
    "name": "Ramón López-Cózar Delgado",
    "subjectCode": "PL",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PL-A2",
    "name": "Ramón López-Cózar Delgado",
    "subjectCode": "PL",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "PL-A1",
    "name": "Jorge Revelles Moreno",
    "subjectCode": "PL",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "PL-A3",
    "name": "Jorge Revelles Moreno",
    "subjectCode": "PL",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "TIC-A",
    "name": "Manuel Pegalajar Cuéllar",
    "subjectCode": "TIC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PTC-A",
    "name": "José Enrique Cano Ocaña",
    "subjectCode": "PTC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SS-A",
    "name": "Luis Miguel Campos Ibáñez",
    "subjectCode": "SS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DAI-A",
    "name": "José María Guirao Miras",
    "subjectCode": "DAI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "DAI-A1",
    "name": "José María Guirao Miras",
    "subjectCode": "DAI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "DAI-A2",
    "name": "José María Guirao Miras",
    "subjectCode": "DAI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "DAI-A3",
    "name": "José María Guirao Miras",
    "subjectCode": "DAI",
    "groupLetter": "A3",
    "modalidad": "Prácticas"
  },
  {
    "key": "IV-A",
    "name": "Juan Julián Merelo Guervós",
    "subjectCode": "IV",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IV-A1",
    "name": "Juan Julián Merelo Guervós",
    "subjectCode": "IV",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IV-A2",
    "name": "Juan Julián Merelo Guervós",
    "subjectCode": "IV",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SPSI-A",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "SPSI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SPSI-A1",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "SPSI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "SPSI-A2",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "SPSI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "TID-A",
    "name": "Rafael Molina Soriano",
    "subjectCode": "TID",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CRIM-A",
    "name": "Rafael Molina Soriano",
    "subjectCode": "CRIM",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IN-A",
    "name": "Jorge Casillas Barranquero",
    "subjectCode": "IN",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "IN-A1",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "IN",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "IN-A2",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "IN",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "BDD-A",
    "name": "Cecilia Delgado Negrete",
    "subjectCode": "BDD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "BDD-A1",
    "name": "Cecilia Delgado Negrete",
    "subjectCode": "BDD",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "BDD-A2",
    "name": "Cecilia Delgado Negrete",
    "subjectCode": "BDD",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "RI-A",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "RI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "RI-A1",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "RI",
    "groupLetter": "A1",
    "modalidad": "Prácticas"
  },
  {
    "key": "RI-A2",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "RI",
    "groupLetter": "A2",
    "modalidad": "Prácticas"
  },
  {
    "key": "SIG-A",
    "name": "José Samos Jiménez",
    "subjectCode": "SIG",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "RSC-A",
    "name": "Óscar Cordón García",
    "subjectCode": "RSC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "GRD-A",
    "name": "Carlos Cano Gutiérrez",
    "subjectCode": "GRD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SE-A",
    "name": "Jesús González Peñalver",
    "subjectCode": "SE",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "TR-A",
    "name": "Jesús Esteban Díaz Verdejo",
    "subjectCode": "TR",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CPD-A",
    "name": "Antonio Francisco Díaz García",
    "subjectCode": "CPD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "II-A",
    "name": "Miguel Damas Hermoso",
    "subjectCode": "II",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "TE-A",
    "name": "Samuel Francisco Romero García",
    "subjectCode": "TE",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PLD-A",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "PLD",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CRIP-A",
    "name": "Gabriel Navarro Garulo",
    "subjectCode": "CRIP",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PDM-A",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "PDM",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PDS-A",
    "name": "José Andrés González López",
    "subjectCode": "PDS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "RMS-A",
    "name": "Juan José Ramos Muñoz",
    "subjectCode": "RMS",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "SCGC-A",
    "name": "Jorge Revelles Moreno",
    "subjectCode": "SCGC",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "PDIH-A",
    "name": "Pedro Ángel Castillo Valdivieso",
    "subjectCode": "PDIH",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "CII-A",
    "name": "Manuel Caño García",
    "subjectCode": "CII",
    "groupLetter": "A",
    "modalidad": "Teoría"
  },
  {
    "key": "MEI-A",
    "name": "Cristina Medina Bailón",
    "subjectCode": "MEI",
    "groupLetter": "A",
    "modalidad": "Teoría"
  }
];

const PROFESORES = [
  {
    "key": "AA|Prácticas|Manuel Pegalajar Cuéllar",
    "name": "Manuel Pegalajar Cuéllar",
    "subjectCode": "AA",
    "modalidad": "Prácticas",
    "asignatura": "AA",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AA|Prácticas|Salvador López Joya",
    "name": "Salvador López Joya",
    "subjectCode": "AA",
    "modalidad": "Prácticas",
    "asignatura": "AA",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AA|Teoría|Francisco Herrera Triguero",
    "name": "Francisco Herrera Triguero",
    "subjectCode": "AA",
    "modalidad": "Teoría",
    "asignatura": "AA",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AA|Teoría|Salvador García López",
    "name": "Salvador García López",
    "subjectCode": "AA",
    "modalidad": "Teoría",
    "asignatura": "AA",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ABD|Prácticas|David Criado Ramón",
    "name": "David Criado Ramón",
    "subjectCode": "ABD",
    "modalidad": "Prácticas",
    "asignatura": "ABD",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ABD|Prácticas|Ignacio José Blanco Medina",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "ABD",
    "modalidad": "Prácticas",
    "asignatura": "ABD",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ABD|Teoría|Ignacio José Blanco Medina",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "ABD",
    "modalidad": "Teoría",
    "asignatura": "ABD",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Prácticas|Álvaro González Redondo",
    "name": "Álvaro González Redondo",
    "subjectCode": "AC",
    "modalidad": "Prácticas",
    "asignatura": "AC",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Prácticas|Aurora Polo Rodríguez",
    "name": "Aurora Polo Rodríguez",
    "subjectCode": "AC",
    "modalidad": "Prácticas",
    "asignatura": "AC",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Prácticas|Javier Ubago Rodríguez",
    "name": "Javier Ubago Rodríguez",
    "subjectCode": "AC",
    "modalidad": "Prácticas",
    "asignatura": "AC",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Prácticas|Mancia Anguita López",
    "name": "Mancia Anguita López",
    "subjectCode": "AC",
    "modalidad": "Prácticas",
    "asignatura": "AC",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Prácticas|Míriam Mengíbar Rodríguez",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "AC",
    "modalidad": "Prácticas",
    "asignatura": "AC",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Prácticas|Víctor Vázquez Rodríguez",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "AC",
    "modalidad": "Prácticas",
    "asignatura": "AC",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Teoría|Christian Agustín Morillas Gutiérrez",
    "name": "Christian Agustín Morillas Gutiérrez",
    "subjectCode": "AC",
    "modalidad": "Teoría",
    "asignatura": "AC",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Teoría|Mancia Anguita López",
    "name": "Mancia Anguita López",
    "subjectCode": "AC",
    "modalidad": "Teoría",
    "asignatura": "AC",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AC|Teoría|María Isabel García Arenas",
    "name": "María Isabel García Arenas",
    "subjectCode": "AC",
    "modalidad": "Teoría",
    "asignatura": "AC",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ACAP|Prácticas|Víctor Vázquez Rodríguez",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "ACAP",
    "modalidad": "Prácticas",
    "asignatura": "ACAP",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ACAP|Teoría|Víctor Vázquez Rodríguez",
    "name": "Víctor Vázquez Rodríguez",
    "subjectCode": "ACAP",
    "modalidad": "Teoría",
    "asignatura": "ACAP",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Prácticas|Celia Cordovilla Sánchez",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "ALEM",
    "modalidad": "Prácticas",
    "asignatura": "ALEM",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Prácticas|Jesús García Miranda",
    "name": "Jesús García Miranda",
    "subjectCode": "ALEM",
    "modalidad": "Prácticas",
    "asignatura": "ALEM",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Prácticas|José Antonio Jiménez Madrid",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "ALEM",
    "modalidad": "Prácticas",
    "asignatura": "ALEM",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Prácticas|José Carlos Rosales González",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "modalidad": "Prácticas",
    "asignatura": "ALEM",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Prácticas|Juan Manuel Urbano Blanco",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "modalidad": "Prácticas",
    "asignatura": "ALEM",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Teoría|Jesús García Miranda",
    "name": "Jesús García Miranda",
    "subjectCode": "ALEM",
    "modalidad": "Teoría",
    "asignatura": "ALEM",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase.",
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Teoría|José Antonio Jiménez Madrid",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "ALEM",
    "modalidad": "Teoría",
    "asignatura": "ALEM",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Teoría|José Carlos Rosales González",
    "name": "José Carlos Rosales González",
    "subjectCode": "ALEM",
    "modalidad": "Teoría",
    "asignatura": "ALEM",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALEM|Teoría|Juan Manuel Urbano Blanco",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "ALEM",
    "modalidad": "Teoría",
    "asignatura": "ALEM",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta.",
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Prácticas|Antonio Bautista Bailón Morillas",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "ALG",
    "modalidad": "Prácticas",
    "asignatura": "ALG",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Prácticas|Antonio Manjavacas Lucas",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "ALG",
    "modalidad": "Prácticas",
    "asignatura": "ALG",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Prácticas|María Isabel Abellán Benítez",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "ALG",
    "modalidad": "Prácticas",
    "asignatura": "ALG",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Prácticas|Miguel López Pérez",
    "name": "Miguel López Pérez",
    "subjectCode": "ALG",
    "modalidad": "Prácticas",
    "asignatura": "ALG",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Prácticas|Salvador López Joya",
    "name": "Salvador López Joya",
    "subjectCode": "ALG",
    "modalidad": "Prácticas",
    "asignatura": "ALG",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario.",
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Teoría|Francisco Javier Abad Ortega",
    "name": "Francisco Javier Abad Ortega",
    "subjectCode": "ALG",
    "modalidad": "Teoría",
    "asignatura": "ALG",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Teoría|Juan Francisco Huete Guadix",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "ALG",
    "modalidad": "Teoría",
    "asignatura": "ALG",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Teoría|Miguel García Silvente",
    "name": "Miguel García Silvente",
    "subjectCode": "ALG",
    "modalidad": "Teoría",
    "asignatura": "ALG",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase.",
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ALG|Teoría|Miguel López Pérez",
    "name": "Miguel López Pérez",
    "subjectCode": "ALG",
    "modalidad": "Teoría",
    "asignatura": "ALG",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AO|Teoría|Santiago Carbó García",
    "name": "Santiago Carbó García",
    "subjectCode": "AO",
    "modalidad": "Teoría",
    "asignatura": "AO",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AS|Prácticas|Gustavo Romero López",
    "name": "Gustavo Romero López",
    "subjectCode": "AS",
    "modalidad": "Prácticas",
    "asignatura": "AS",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "AS|Teoría|Gustavo Romero López",
    "name": "Gustavo Romero López",
    "subjectCode": "AS",
    "modalidad": "Teoría",
    "asignatura": "AS",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "BDD|Prácticas|Cecilia Delgado Negrete",
    "name": "Cecilia Delgado Negrete",
    "subjectCode": "BDD",
    "modalidad": "Prácticas",
    "asignatura": "BDD",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "BDD|Teoría|Cecilia Delgado Negrete",
    "name": "Cecilia Delgado Negrete",
    "subjectCode": "BDD",
    "modalidad": "Teoría",
    "asignatura": "BDD",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión.",
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Prácticas|Abraham Rueda Zoca",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "modalidad": "Prácticas",
    "asignatura": "CA",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Prácticas|Esteban Martínez Vañó",
    "name": "Esteban Martínez Vañó",
    "subjectCode": "CA",
    "modalidad": "Prácticas",
    "asignatura": "CA",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Prácticas|Gerardo Martín Escolano",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "modalidad": "Prácticas",
    "asignatura": "CA",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión.",
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Prácticas|Jerónimo Alaminos Prats",
    "name": "Jerónimo Alaminos Prats",
    "subjectCode": "CA",
    "modalidad": "Prácticas",
    "asignatura": "CA",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Prácticas|Miguel Martínez Teruel",
    "name": "Miguel Martínez Teruel",
    "subjectCode": "CA",
    "modalidad": "Prácticas",
    "asignatura": "CA",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Teoría|Abraham Rueda Zoca",
    "name": "Abraham Rueda Zoca",
    "subjectCode": "CA",
    "modalidad": "Teoría",
    "asignatura": "CA",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Teoría|Gerardo Martín Escolano",
    "name": "Gerardo Martín Escolano",
    "subjectCode": "CA",
    "modalidad": "Teoría",
    "asignatura": "CA",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Teoría|Jerónimo Alaminos Prats",
    "name": "Jerónimo Alaminos Prats",
    "subjectCode": "CA",
    "modalidad": "Teoría",
    "asignatura": "CA",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CA|Teoría|Miguel Martínez Teruel",
    "name": "Miguel Martínez Teruel",
    "subjectCode": "CA",
    "modalidad": "Teoría",
    "asignatura": "CA",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CEGE|Teoría|Francisco Juan López Martín",
    "name": "Francisco Juan López Martín",
    "subjectCode": "CEGE",
    "modalidad": "Teoría",
    "asignatura": "CEGE",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CII|Teoría|Manuel Caño García",
    "name": "Manuel Caño García",
    "subjectCode": "CII",
    "modalidad": "Teoría",
    "asignatura": "CII",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CPD|Teoría|Antonio Francisco Díaz García",
    "name": "Antonio Francisco Díaz García",
    "subjectCode": "CPD",
    "modalidad": "Teoría",
    "asignatura": "CPD",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CRIM|Teoría|Rafael Molina Soriano",
    "name": "Rafael Molina Soriano",
    "subjectCode": "CRIM",
    "modalidad": "Teoría",
    "asignatura": "CRIM",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CRIP|Teoría|Gabriel Navarro Garulo",
    "name": "Gabriel Navarro Garulo",
    "subjectCode": "CRIP",
    "modalidad": "Teoría",
    "asignatura": "CRIP",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CUIA|Prácticas|Antonio Bautista Bailón Morillas",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "CUIA",
    "modalidad": "Prácticas",
    "asignatura": "CUIA",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase.",
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "CUIA|Teoría|Antonio Bautista Bailón Morillas",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "CUIA",
    "modalidad": "Teoría",
    "asignatura": "CUIA",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DAI|Prácticas|José María Guirao Miras",
    "name": "José María Guirao Miras",
    "subjectCode": "DAI",
    "modalidad": "Prácticas",
    "asignatura": "DAI",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DAI|Teoría|José María Guirao Miras",
    "name": "José María Guirao Miras",
    "subjectCode": "DAI",
    "modalidad": "Teoría",
    "asignatura": "DAI",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DBA|Prácticas|Manuel Jesús Cobo Martín",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "DBA",
    "modalidad": "Prácticas",
    "asignatura": "DBA",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DBA|Teoría|Manuel Jesús Cobo Martín",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "DBA",
    "modalidad": "Teoría",
    "asignatura": "DBA",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|Carlos Alberto Cruz Corona",
    "name": "Carlos Alberto Cruz Corona",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|Daniel Peralta Cámara",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|David Criado Ramón",
    "name": "David Criado Ramón",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|Francisco Javier Baldán Lozano",
    "name": "Francisco Javier Baldán Lozano",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario.",
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|Ignacio Aguilera Martos",
    "name": "Ignacio Aguilera Martos",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar.",
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|Ignacio José Blanco Medina",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "rojo",
    "razon": "Requiere base previa y muchas horas de estudio.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase.",
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Prácticas|María José Martín Bautista",
    "name": "María José Martín Bautista",
    "subjectCode": "DDSI",
    "modalidad": "Prácticas",
    "asignatura": "DDSI",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final.",
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Teoría|Carlos Alberto Cruz Corona",
    "name": "Carlos Alberto Cruz Corona",
    "subjectCode": "DDSI",
    "modalidad": "Teoría",
    "asignatura": "DDSI",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Teoría|David Criado Ramón",
    "name": "David Criado Ramón",
    "subjectCode": "DDSI",
    "modalidad": "Teoría",
    "asignatura": "DDSI",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Teoría|Ignacio Aguilera Martos",
    "name": "Ignacio Aguilera Martos",
    "subjectCode": "DDSI",
    "modalidad": "Teoría",
    "asignatura": "DDSI",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DDSI|Teoría|Ignacio José Blanco Medina",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "DDSI",
    "modalidad": "Teoría",
    "asignatura": "DDSI",
    "dificultad": "rojo",
    "razon": "Requiere base previa y muchas horas de estudio.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DGP|Prácticas|Juan José Escobar Pérez",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "DGP",
    "modalidad": "Prácticas",
    "asignatura": "DGP",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DGP|Prácticas|María Belén Prados Suárez",
    "name": "María Belén Prados Suárez",
    "subjectCode": "DGP",
    "modalidad": "Prácticas",
    "asignatura": "DGP",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DGP|Teoría|María José Rodríguez Fortiz",
    "name": "María José Rodríguez Fortiz",
    "subjectCode": "DGP",
    "modalidad": "Teoría",
    "asignatura": "DGP",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DHD|Prácticas|María Begoña del Pino Prieto",
    "name": "María Begoña del Pino Prieto",
    "subjectCode": "DHD",
    "modalidad": "Prácticas",
    "asignatura": "DHD",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DHD|Teoría|María Begoña del Pino Prieto",
    "name": "María Begoña del Pino Prieto",
    "subjectCode": "DHD",
    "modalidad": "Teoría",
    "asignatura": "DHD",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DI|Teoría|José Antonio Castillo Parrilla",
    "name": "José Antonio Castillo Parrilla",
    "subjectCode": "DI",
    "modalidad": "Teoría",
    "asignatura": "DI",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DIU|Prácticas|Antonio Javier Fernández Ares",
    "name": "Antonio Javier Fernández Ares",
    "subjectCode": "DIU",
    "modalidad": "Prácticas",
    "asignatura": "DIU",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DIU|Prácticas|Brunil Dalila Romero Mariño",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "DIU",
    "modalidad": "Prácticas",
    "asignatura": "DIU",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DIU|Prácticas|Miguel Gea Megías",
    "name": "Miguel Gea Megías",
    "subjectCode": "DIU",
    "modalidad": "Prácticas",
    "asignatura": "DIU",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DIU|Teoría|Miguel Gea Megías",
    "name": "Miguel Gea Megías",
    "subjectCode": "DIU",
    "modalidad": "Teoría",
    "asignatura": "DIU",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DIU|Teoría|Rosana Montes Soldado",
    "name": "Rosana Montes Soldado",
    "subjectCode": "DIU",
    "modalidad": "Teoría",
    "asignatura": "DIU",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DS|Prácticas|Alberto Jesús Durán López",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "DS",
    "modalidad": "Prácticas",
    "asignatura": "DS",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DS|Prácticas|María del Mar Abad Grau",
    "name": "María del Mar Abad Grau",
    "subjectCode": "DS",
    "modalidad": "Prácticas",
    "asignatura": "DS",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien.",
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DS|Teoría|Alberto Jesús Durán López",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "DS",
    "modalidad": "Teoría",
    "asignatura": "DS",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DS|Teoría|María del Mar Abad Grau",
    "name": "María del Mar Abad Grau",
    "subjectCode": "DS",
    "modalidad": "Teoría",
    "asignatura": "DS",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica.",
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DSD|Prácticas|José Ángel Segura Muros",
    "name": "José Ángel Segura Muros",
    "subjectCode": "DSD",
    "modalidad": "Prácticas",
    "asignatura": "DSD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DSD|Prácticas|Luis López Escudero",
    "name": "Luis López Escudero",
    "subjectCode": "DSD",
    "modalidad": "Prácticas",
    "asignatura": "DSD",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DSD|Teoría|José Ángel Segura Muros",
    "name": "José Ángel Segura Muros",
    "subjectCode": "DSD",
    "modalidad": "Teoría",
    "asignatura": "DSD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DSD|Teoría|José Luis Garrido Bullejos",
    "name": "José Luis Garrido Bullejos",
    "subjectCode": "DSD",
    "modalidad": "Teoría",
    "asignatura": "DSD",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DSE|Prácticas|Francisco Javier Romero Maldonado",
    "name": "Francisco Javier Romero Maldonado",
    "subjectCode": "DSE",
    "modalidad": "Prácticas",
    "asignatura": "DSE",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "DSE|Teoría|Francisco Javier Romero Maldonado",
    "name": "Francisco Javier Romero Maldonado",
    "subjectCode": "DSE",
    "modalidad": "Teoría",
    "asignatura": "DSE",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EC|Prácticas|Álvaro González Redondo",
    "name": "Álvaro González Redondo",
    "subjectCode": "EC",
    "modalidad": "Prácticas",
    "asignatura": "EC",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EC|Prácticas|Antonio Cañas Vargas",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "modalidad": "Prácticas",
    "asignatura": "EC",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EC|Prácticas|Francisco J. Fernández Baldomero",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "modalidad": "Prácticas",
    "asignatura": "EC",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EC|Prácticas|Niceto Rafael Luque Sola",
    "name": "Niceto Rafael Luque Sola",
    "subjectCode": "EC",
    "modalidad": "Prácticas",
    "asignatura": "EC",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase.",
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EC|Teoría|Antonio Cañas Vargas",
    "name": "Antonio Cañas Vargas",
    "subjectCode": "EC",
    "modalidad": "Teoría",
    "asignatura": "EC",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EC|Teoría|Francisco J. Fernández Baldomero",
    "name": "Francisco J. Fernández Baldomero",
    "subjectCode": "EC",
    "modalidad": "Teoría",
    "asignatura": "EC",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Prácticas|Andrea Morales Garzón",
    "name": "Andrea Morales Garzón",
    "subjectCode": "ED",
    "modalidad": "Prácticas",
    "asignatura": "ED",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Prácticas|Antonio Manjavacas Lucas",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "ED",
    "modalidad": "Prácticas",
    "asignatura": "ED",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Prácticas|María Cristina Zuheros Montes",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "ED",
    "modalidad": "Prácticas",
    "asignatura": "ED",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Prácticas|Rosa María Rodríguez Sánchez",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "modalidad": "Prácticas",
    "asignatura": "ED",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Prácticas|Salvador López Joya",
    "name": "Salvador López Joya",
    "subjectCode": "ED",
    "modalidad": "Prácticas",
    "asignatura": "ED",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande.",
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Teoría|Francisco Javier Rodríguez Díaz",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "ED",
    "modalidad": "Teoría",
    "asignatura": "ED",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Teoría|Joaquín Fernández Valdivia",
    "name": "Joaquín Fernández Valdivia",
    "subjectCode": "ED",
    "modalidad": "Teoría",
    "asignatura": "ED",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Teoría|Miguel García Silvente",
    "name": "Miguel García Silvente",
    "subjectCode": "ED",
    "modalidad": "Teoría",
    "asignatura": "ED",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día.",
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ED|Teoría|Rosa María Rodríguez Sánchez",
    "name": "Rosa María Rodríguez Sánchez",
    "subjectCode": "ED",
    "modalidad": "Teoría",
    "asignatura": "ED",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "EISI|Teoría|Carlos Molina Fernández",
    "name": "Carlos Molina Fernández",
    "subjectCode": "EISI",
    "modalidad": "Teoría",
    "asignatura": "EISI",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Prácticas|Antonio Jesús López Montoya",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "modalidad": "Prácticas",
    "asignatura": "ES",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Prácticas|Fernando Martínez Álvarez",
    "name": "Fernando Martínez Álvarez",
    "subjectCode": "ES",
    "modalidad": "Prácticas",
    "asignatura": "ES",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase.",
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Prácticas|Pablo Morales Álvarez",
    "name": "Pablo Morales Álvarez",
    "subjectCode": "ES",
    "modalidad": "Prácticas",
    "asignatura": "ES",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Prácticas|Raquel Ortiz Martín",
    "name": "Raquel Ortiz Martín",
    "subjectCode": "ES",
    "modalidad": "Prácticas",
    "asignatura": "ES",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Prácticas|Sanae Fauzi",
    "name": "Sanae Fauzi",
    "subjectCode": "ES",
    "modalidad": "Prácticas",
    "asignatura": "ES",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Teoría|Antonio Jesús López Montoya",
    "name": "Antonio Jesús López Montoya",
    "subjectCode": "ES",
    "modalidad": "Teoría",
    "asignatura": "ES",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Teoría|Manuela Expósito Ruiz",
    "name": "Manuela Expósito Ruiz",
    "subjectCode": "ES",
    "modalidad": "Teoría",
    "asignatura": "ES",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Teoría|María del Carmen Segovia García",
    "name": "María del Carmen Segovia García",
    "subjectCode": "ES",
    "modalidad": "Teoría",
    "asignatura": "ES",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ES|Teoría|Nuria Rico Castro",
    "name": "Nuria Rico Castro",
    "subjectCode": "ES",
    "modalidad": "Teoría",
    "asignatura": "ES",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Prácticas|Carlos Gustavo Porcel Gallego",
    "name": "Carlos Gustavo Porcel Gallego",
    "subjectCode": "FBD",
    "modalidad": "Prácticas",
    "asignatura": "FBD",
    "dificultad": "rojo",
    "razon": "Requiere base previa y muchas horas de estudio.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Prácticas|Christoph Norbert Bergmeir",
    "name": "Christoph Norbert Bergmeir",
    "subjectCode": "FBD",
    "modalidad": "Prácticas",
    "asignatura": "FBD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Prácticas|Juan Miguel Medina Rodríguez",
    "name": "Juan Miguel Medina Rodríguez",
    "subjectCode": "FBD",
    "modalidad": "Prácticas",
    "asignatura": "FBD",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Prácticas|Natalia Ana Díaz Rodríguez",
    "name": "Natalia Ana Díaz Rodríguez",
    "subjectCode": "FBD",
    "modalidad": "Prácticas",
    "asignatura": "FBD",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Prácticas|Olga Pons Capote",
    "name": "Olga Pons Capote",
    "subjectCode": "FBD",
    "modalidad": "Prácticas",
    "asignatura": "FBD",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día.",
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Teoría|Antonio Gabriel López Herrera",
    "name": "Antonio Gabriel López Herrera",
    "subjectCode": "FBD",
    "modalidad": "Teoría",
    "asignatura": "FBD",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta.",
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Teoría|Christoph Norbert Bergmeir",
    "name": "Christoph Norbert Bergmeir",
    "subjectCode": "FBD",
    "modalidad": "Teoría",
    "asignatura": "FBD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FBD|Teoría|Ignacio José Blanco Medina",
    "name": "Ignacio José Blanco Medina",
    "subjectCode": "FBD",
    "modalidad": "Teoría",
    "asignatura": "FBD",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Prácticas|Ignacio Melchor Ferrer",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "modalidad": "Prácticas",
    "asignatura": "FFT",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Prácticas|Marco Antonio Villena Sanchez",
    "name": "Marco Antonio Villena Sanchez",
    "subjectCode": "FFT",
    "modalidad": "Prácticas",
    "asignatura": "FFT",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Prácticas|Pablo Escobedo Araque",
    "name": "Pablo Escobedo Araque",
    "subjectCode": "FFT",
    "modalidad": "Prácticas",
    "asignatura": "FFT",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Prácticas|Pedro Cartujo Cassinello",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "modalidad": "Prácticas",
    "asignatura": "FFT",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Prácticas|Pedro García Fernández",
    "name": "Pedro García Fernández",
    "subjectCode": "FFT",
    "modalidad": "Prácticas",
    "asignatura": "FFT",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Teoría|Ignacio Melchor Ferrer",
    "name": "Ignacio Melchor Ferrer",
    "subjectCode": "FFT",
    "modalidad": "Teoría",
    "asignatura": "FFT",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande.",
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Teoría|José Luis Padilla de la Torre",
    "name": "José Luis Padilla de la Torre",
    "subjectCode": "FFT",
    "modalidad": "Teoría",
    "asignatura": "FFT",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Teoría|Pedro Cartujo Cassinello",
    "name": "Pedro Cartujo Cassinello",
    "subjectCode": "FFT",
    "modalidad": "Teoría",
    "asignatura": "FFT",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FFT|Teoría|Pedro García Fernández",
    "name": "Pedro García Fernández",
    "subjectCode": "FFT",
    "modalidad": "Teoría",
    "asignatura": "FFT",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|Daniel Bolaños Martínez",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación.",
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|Diego Jesús García Gil",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|Francisco Velasco Anguita",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|José Ángel Segura Muros",
    "name": "José Ángel Segura Muros",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|María del Mar Abad Grau",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|Nuria Medina Medina",
    "name": "Nuria Medina Medina",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Prácticas|Pedro Manuel Martínez Jiménez",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FIS",
    "modalidad": "Prácticas",
    "asignatura": "FIS",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Teoría|Francisco Velasco Anguita",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "FIS",
    "modalidad": "Teoría",
    "asignatura": "FIS",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final.",
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Teoría|María del Mar Abad Grau",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FIS",
    "modalidad": "Teoría",
    "asignatura": "FIS",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Teoría|Nuria Medina Medina",
    "name": "Nuria Medina Medina",
    "subjectCode": "FIS",
    "modalidad": "Teoría",
    "asignatura": "FIS",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación.",
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FIS|Teoría|Pedro Manuel Martínez Jiménez",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FIS",
    "modalidad": "Teoría",
    "asignatura": "FIS",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Prácticas|Francisco Javier Rodríguez Díaz",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "FP",
    "modalidad": "Prácticas",
    "asignatura": "FP",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Prácticas|Javier Martínez Baena",
    "name": "Javier Martínez Baena",
    "subjectCode": "FP",
    "modalidad": "Prácticas",
    "asignatura": "FP",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Prácticas|Juan Carlos Cubero Talavera",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "modalidad": "Prácticas",
    "asignatura": "FP",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Prácticas|Manuel Lozano Márquez",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "modalidad": "Prácticas",
    "asignatura": "FP",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Prácticas|María Cristina Zuheros Montes",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "FP",
    "modalidad": "Prácticas",
    "asignatura": "FP",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario.",
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Prácticas|Salvador López Joya",
    "name": "Salvador López Joya",
    "subjectCode": "FP",
    "modalidad": "Prácticas",
    "asignatura": "FP",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Teoría|Francisco Javier Rodríguez Díaz",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "FP",
    "modalidad": "Teoría",
    "asignatura": "FP",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Teoría|Juan Carlos Cubero Talavera",
    "name": "Juan Carlos Cubero Talavera",
    "subjectCode": "FP",
    "modalidad": "Teoría",
    "asignatura": "FP",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Teoría|Manuel Jesús Cobo Martín",
    "name": "Manuel Jesús Cobo Martín",
    "subjectCode": "FP",
    "modalidad": "Teoría",
    "asignatura": "FP",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Teoría|Manuel Lozano Márquez",
    "name": "Manuel Lozano Márquez",
    "subjectCode": "FP",
    "modalidad": "Teoría",
    "asignatura": "FP",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FP|Teoría|María Cristina Zuheros Montes",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "FP",
    "modalidad": "Teoría",
    "asignatura": "FP",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Andrés Biedma Pérez",
    "name": "Andrés Biedma Pérez",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Antonio Ruiz Moya",
    "name": "Antonio Ruiz Moya",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Cleofás Segura Gómez",
    "name": "Cleofás Segura Gómez",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Daniel Vallejo España",
    "name": "Daniel Vallejo España",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Da material complementario para quien quiera profundizar.",
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Irene Gosálvez White",
    "name": "Irene Gosálvez White",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario.",
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Jonathan Prados Garzón",
    "name": "Jonathan Prados Garzón",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Prácticas|Natalia Chinchilla Romero",
    "name": "Natalia Chinchilla Romero",
    "subjectCode": "FR",
    "modalidad": "Prácticas",
    "asignatura": "FR",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Teoría|Antonio Miguel Mora García",
    "name": "Antonio Miguel Mora García",
    "subjectCode": "FR",
    "modalidad": "Teoría",
    "asignatura": "FR",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Teoría|Jonathan Prados Garzón",
    "name": "Jonathan Prados Garzón",
    "subjectCode": "FR",
    "modalidad": "Teoría",
    "asignatura": "FR",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Teoría|Jorge Navarro Ortiz",
    "name": "Jorge Navarro Ortiz",
    "subjectCode": "FR",
    "modalidad": "Teoría",
    "asignatura": "FR",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FR|Teoría|Juan Manuel López Soler",
    "name": "Juan Manuel López Soler",
    "subjectCode": "FR",
    "modalidad": "Teoría",
    "asignatura": "FR",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|Diego Jesús García Gil",
    "name": "Diego Jesús García Gil",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|Francisco de P. Araque Cuenca",
    "name": "Francisco de P. Araque Cuenca",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|Janet Pigueiras Del Real",
    "name": "Janet Pigueiras Del Real",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|Juan José Escobar Pérez",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|Kawtar Benghazi Akhlaki Sekkate",
    "name": "Kawtar Benghazi Akhlaki Sekkate",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|María del Mar Abad Grau",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|María Victoria Luzón García",
    "name": "María Victoria Luzón García",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Prácticas|Santiago Carbó García",
    "name": "Santiago Carbó García",
    "subjectCode": "FS",
    "modalidad": "Prácticas",
    "asignatura": "FS",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario.",
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Teoría|Juan José Escobar Pérez",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "FS",
    "modalidad": "Teoría",
    "asignatura": "FS",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Teoría|María del Mar Abad Grau",
    "name": "María del Mar Abad Grau",
    "subjectCode": "FS",
    "modalidad": "Teoría",
    "asignatura": "FS",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Teoría|Pedro Manuel Martínez Jiménez",
    "name": "Pedro Manuel Martínez Jiménez",
    "subjectCode": "FS",
    "modalidad": "Teoría",
    "asignatura": "FS",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "FS|Teoría|Rosana Montes Soldado",
    "name": "Rosana Montes Soldado",
    "subjectCode": "FS",
    "modalidad": "Teoría",
    "asignatura": "FS",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "GRD|Teoría|Carlos Cano Gutiérrez",
    "name": "Carlos Cano Gutiérrez",
    "subjectCode": "GRD",
    "modalidad": "Teoría",
    "asignatura": "GRD",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Prácticas|Francisco G.Raúl Pérez Rodríguez",
    "name": "Francisco G.Raúl Pérez Rodríguez",
    "subjectCode": "IA",
    "modalidad": "Prácticas",
    "asignatura": "IA",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Prácticas|Juan Fernández Olivares",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "modalidad": "Prácticas",
    "asignatura": "IA",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Prácticas|María Cristina Zuheros Montes",
    "name": "María Cristina Zuheros Montes",
    "subjectCode": "IA",
    "modalidad": "Prácticas",
    "asignatura": "IA",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Prácticas|María Isabel Abellán Benítez",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "IA",
    "modalidad": "Prácticas",
    "asignatura": "IA",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Prácticas|Rubén Garralón López",
    "name": "Rubén Garralón López",
    "subjectCode": "IA",
    "modalidad": "Prácticas",
    "asignatura": "IA",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Teoría|Antonio González Muñoz",
    "name": "Antonio González Muñoz",
    "subjectCode": "IA",
    "modalidad": "Teoría",
    "asignatura": "IA",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IA|Teoría|Juan Fernández Olivares",
    "name": "Juan Fernández Olivares",
    "subjectCode": "IA",
    "modalidad": "Teoría",
    "asignatura": "IA",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final.",
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IC|Prácticas|Andrea Morales Garzón",
    "name": "Andrea Morales Garzón",
    "subjectCode": "IC",
    "modalidad": "Prácticas",
    "asignatura": "IC",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IC|Prácticas|Juan Luis Castro Peña",
    "name": "Juan Luis Castro Peña",
    "subjectCode": "IC",
    "modalidad": "Prácticas",
    "asignatura": "IC",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IC|Teoría|Juan Luis Castro Peña",
    "name": "Juan Luis Castro Peña",
    "subjectCode": "IC",
    "modalidad": "Teoría",
    "asignatura": "IC",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IES|Teoría|David Alejandro Jiménez Jordán",
    "name": "David Alejandro Jiménez Jordán",
    "subjectCode": "IES",
    "modalidad": "Teoría",
    "asignatura": "IES",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IES|Teoría|Encarnación García Sánchez",
    "name": "Encarnación García Sánchez",
    "subjectCode": "IES",
    "modalidad": "Teoría",
    "asignatura": "IES",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IES|Teoría|Francisco Juan López Martín",
    "name": "Francisco Juan López Martín",
    "subjectCode": "IES",
    "modalidad": "Teoría",
    "asignatura": "IES",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IES|Teoría|Javier Delgado Ceballos",
    "name": "Javier Delgado Ceballos",
    "subjectCode": "IES",
    "modalidad": "Teoría",
    "asignatura": "IES",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura.",
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IES|Teoría|María Esmeralda Lardón López",
    "name": "María Esmeralda Lardón López",
    "subjectCode": "IES",
    "modalidad": "Teoría",
    "asignatura": "IES",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Prácticas|Alberto Jesús Durán López",
    "name": "Alberto Jesús Durán López",
    "subjectCode": "IG",
    "modalidad": "Prácticas",
    "asignatura": "IG",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Prácticas|Antonio López Fernández",
    "name": "Antonio López Fernández",
    "subjectCode": "IG",
    "modalidad": "Prácticas",
    "asignatura": "IG",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Prácticas|Guillermo Medialdea Burgos",
    "name": "Guillermo Medialdea Burgos",
    "subjectCode": "IG",
    "modalidad": "Prácticas",
    "asignatura": "IG",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Prácticas|Luis López Escudero",
    "name": "Luis López Escudero",
    "subjectCode": "IG",
    "modalidad": "Prácticas",
    "asignatura": "IG",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Prácticas|Santiago Carbó García",
    "name": "Santiago Carbó García",
    "subjectCode": "IG",
    "modalidad": "Prácticas",
    "asignatura": "IG",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase.",
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Teoría|Antonio López Fernández",
    "name": "Antonio López Fernández",
    "subjectCode": "IG",
    "modalidad": "Teoría",
    "asignatura": "IG",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Teoría|Domingo Martín Perandrés",
    "name": "Domingo Martín Perandrés",
    "subjectCode": "IG",
    "modalidad": "Teoría",
    "asignatura": "IG",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Teoría|Germán Arroyo Moreno",
    "name": "Germán Arroyo Moreno",
    "subjectCode": "IG",
    "modalidad": "Teoría",
    "asignatura": "IG",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IG|Teoría|Juan Carlos Torres Cantero",
    "name": "Juan Carlos Torres Cantero",
    "subjectCode": "IG",
    "modalidad": "Teoría",
    "asignatura": "IG",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "II|Teoría|Miguel Damas Hermoso",
    "name": "Miguel Damas Hermoso",
    "subjectCode": "II",
    "modalidad": "Teoría",
    "asignatura": "II",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IN|Prácticas|Antonio Manjavacas Lucas",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "IN",
    "modalidad": "Prácticas",
    "asignatura": "IN",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IN|Teoría|Jorge Casillas Barranquero",
    "name": "Jorge Casillas Barranquero",
    "subjectCode": "IN",
    "modalidad": "Teoría",
    "asignatura": "IN",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Alberto Guillén Perales",
    "name": "Alberto Guillén Perales",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Alberto Ortega Ruiz",
    "name": "Alberto Ortega Ruiz",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Ciro Rodríguez León",
    "name": "Ciro Rodríguez León",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Diego Navarro Cabrera",
    "name": "Diego Navarro Cabrera",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Eusebio Naif Al-Soliman Fuentes",
    "name": "Eusebio Naif Al-Soliman Fuentes",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Juan Helios García Guzmán",
    "name": "Juan Helios García Guzmán",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Oresti Baños Legrán",
    "name": "Oresti Baños Legrán",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Prácticas|Pablo García Sánchez",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "modalidad": "Prácticas",
    "asignatura": "ISE",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISE|Teoría|Pablo García Sánchez",
    "name": "Pablo García Sánchez",
    "subjectCode": "ISE",
    "modalidad": "Teoría",
    "asignatura": "ISE",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISI|Prácticas|Fernando Berzal Galiano",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "ISI",
    "modalidad": "Prácticas",
    "asignatura": "ISI",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISI|Prácticas|Miguel López Pérez",
    "name": "Miguel López Pérez",
    "subjectCode": "ISI",
    "modalidad": "Prácticas",
    "asignatura": "ISI",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "ISI|Teoría|Fernando Berzal Galiano",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "ISI",
    "modalidad": "Teoría",
    "asignatura": "ISI",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IV|Prácticas|Juan Julián Merelo Guervós",
    "name": "Juan Julián Merelo Guervós",
    "subjectCode": "IV",
    "modalidad": "Prácticas",
    "asignatura": "IV",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "IV|Teoría|Juan Julián Merelo Guervós",
    "name": "Juan Julián Merelo Guervós",
    "subjectCode": "IV",
    "modalidad": "Teoría",
    "asignatura": "IV",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero.",
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Prácticas|Andrés Herrera Poyatos",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "modalidad": "Prácticas",
    "asignatura": "LMD",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Prácticas|Carlos Vela Cabello",
    "name": "Carlos Vela Cabello",
    "subjectCode": "LMD",
    "modalidad": "Prácticas",
    "asignatura": "LMD",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Prácticas|Celia Cordovilla Sánchez",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "LMD",
    "modalidad": "Prácticas",
    "asignatura": "LMD",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Prácticas|Jesús García Miranda",
    "name": "Jesús García Miranda",
    "subjectCode": "LMD",
    "modalidad": "Prácticas",
    "asignatura": "LMD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Prácticas|José Antonio Jiménez Madrid",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "LMD",
    "modalidad": "Prácticas",
    "asignatura": "LMD",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Prácticas|Juan Manuel Urbano Blanco",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "LMD",
    "modalidad": "Prácticas",
    "asignatura": "LMD",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Teoría|Andrés Herrera Poyatos",
    "name": "Andrés Herrera Poyatos",
    "subjectCode": "LMD",
    "modalidad": "Teoría",
    "asignatura": "LMD",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Teoría|Carlos Vela Cabello",
    "name": "Carlos Vela Cabello",
    "subjectCode": "LMD",
    "modalidad": "Teoría",
    "asignatura": "LMD",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Teoría|Celia Cordovilla Sánchez",
    "name": "Celia Cordovilla Sánchez",
    "subjectCode": "LMD",
    "modalidad": "Teoría",
    "asignatura": "LMD",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Teoría|Jesús García Miranda",
    "name": "Jesús García Miranda",
    "subjectCode": "LMD",
    "modalidad": "Teoría",
    "asignatura": "LMD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Teoría|José Antonio Jiménez Madrid",
    "name": "José Antonio Jiménez Madrid",
    "subjectCode": "LMD",
    "modalidad": "Teoría",
    "asignatura": "LMD",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LMD|Teoría|Juan Manuel Urbano Blanco",
    "name": "Juan Manuel Urbano Blanco",
    "subjectCode": "LMD",
    "modalidad": "Teoría",
    "asignatura": "LMD",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación.",
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "LP|Teoría|Francisco Miguel García Olmedo",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "LP",
    "modalidad": "Teoría",
    "asignatura": "LP",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MAC|Prácticas|Fernando Berzal Galiano",
    "name": "Fernando Berzal Galiano",
    "subjectCode": "MAC",
    "modalidad": "Prácticas",
    "asignatura": "MAC",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MAC|Teoría|Serafín Moral Callejón",
    "name": "Serafín Moral Callejón",
    "subjectCode": "MAC",
    "modalidad": "Teoría",
    "asignatura": "MAC",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Prácticas|José Antonio García Soria",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "modalidad": "Prácticas",
    "asignatura": "MC",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Prácticas|Juan Luis Suárez Díaz",
    "name": "Juan Luis Suárez Díaz",
    "subjectCode": "MC",
    "modalidad": "Prácticas",
    "asignatura": "MC",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Prácticas|María Isabel Abellán Benítez",
    "name": "María Isabel Abellán Benítez",
    "subjectCode": "MC",
    "modalidad": "Prácticas",
    "asignatura": "MC",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Prácticas|Nicolás Segura Kunsagi",
    "name": "Nicolás Segura Kunsagi",
    "subjectCode": "MC",
    "modalidad": "Prácticas",
    "asignatura": "MC",
    "dificultad": "negro",
    "razon": "Se puede, pero hay que organizarla desde el primer día.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Prácticas|Nuria Rodríguez Barroso",
    "name": "Nuria Rodríguez Barroso",
    "subjectCode": "MC",
    "modalidad": "Prácticas",
    "asignatura": "MC",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Prácticas|Serafín Moral García",
    "name": "Serafín Moral García",
    "subjectCode": "MC",
    "modalidad": "Prácticas",
    "asignatura": "MC",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Teoría|José Antonio García Soria",
    "name": "José Antonio García Soria",
    "subjectCode": "MC",
    "modalidad": "Teoría",
    "asignatura": "MC",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MC|Teoría|Serafín Moral García",
    "name": "Serafín Moral García",
    "subjectCode": "MC",
    "modalidad": "Teoría",
    "asignatura": "MC",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MDA|Prácticas|Juan José Escobar Pérez",
    "name": "Juan José Escobar Pérez",
    "subjectCode": "MDA",
    "modalidad": "Prácticas",
    "asignatura": "MDA",
    "dificultad": "rojo",
    "razon": "Requiere base previa y muchas horas de estudio.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación.",
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MDA|Prácticas|María José Rodríguez Fortiz",
    "name": "María José Rodríguez Fortiz",
    "subjectCode": "MDA",
    "modalidad": "Prácticas",
    "asignatura": "MDA",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MDA|Teoría|María Luisa Rodríguez Almendros",
    "name": "María Luisa Rodríguez Almendros",
    "subjectCode": "MDA",
    "modalidad": "Teoría",
    "asignatura": "MDA",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MEI|Teoría|Cristina Medina Bailón",
    "name": "Cristina Medina Bailón",
    "subjectCode": "MEI",
    "modalidad": "Teoría",
    "asignatura": "MEI",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MH|Prácticas|Daniel Molina Cabrera",
    "name": "Daniel Molina Cabrera",
    "subjectCode": "MH",
    "modalidad": "Prácticas",
    "asignatura": "MH",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MH|Teoría|Francisco Herrera Triguero",
    "name": "Francisco Herrera Triguero",
    "subjectCode": "MH",
    "modalidad": "Teoría",
    "asignatura": "MH",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MH|Teoría|Óscar Cordón García",
    "name": "Óscar Cordón García",
    "subjectCode": "MH",
    "modalidad": "Teoría",
    "asignatura": "MH",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|Antonio Manjavacas Lucas",
    "name": "Antonio Manjavacas Lucas",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase.",
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|Daniel Peralta Cámara",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|David Alejandro Pelta Mochcovsky",
    "name": "David Alejandro Pelta Mochcovsky",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|Francisco Javier Rodríguez Díaz",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|Francisco José Cortijo Bon",
    "name": "Francisco José Cortijo Bon",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|Javier Martínez Baena",
    "name": "Javier Martínez Baena",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Prácticas|Juan Antonio Morente Molinera",
    "name": "Juan Antonio Morente Molinera",
    "subjectCode": "MP",
    "modalidad": "Prácticas",
    "asignatura": "MP",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Teoría|Daniel Peralta Cámara",
    "name": "Daniel Peralta Cámara",
    "subjectCode": "MP",
    "modalidad": "Teoría",
    "asignatura": "MP",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Teoría|David Alejandro Pelta Mochcovsky",
    "name": "David Alejandro Pelta Mochcovsky",
    "subjectCode": "MP",
    "modalidad": "Teoría",
    "asignatura": "MP",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Teoría|Francisco Javier Rodríguez Díaz",
    "name": "Francisco Javier Rodríguez Díaz",
    "subjectCode": "MP",
    "modalidad": "Teoría",
    "asignatura": "MP",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Teoría|Francisco José Cortijo Bon",
    "name": "Francisco José Cortijo Bon",
    "subjectCode": "MP",
    "modalidad": "Teoría",
    "asignatura": "MP",
    "dificultad": "naranja",
    "razon": "Conviene no dejarla para el final del cuatrimestre.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Teoría|Javier Martínez Baena",
    "name": "Javier Martínez Baena",
    "subjectCode": "MP",
    "modalidad": "Teoría",
    "asignatura": "MP",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "MP|Teoría|Juan Antonio Morente Molinera",
    "name": "Juan Antonio Morente Molinera",
    "subjectCode": "MP",
    "modalidad": "Teoría",
    "asignatura": "MP",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "NPI|Prácticas|Marcelino José Cabrera Cuevas",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "NPI",
    "modalidad": "Prácticas",
    "asignatura": "NPI",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "NPI|Teoría|Marcelino José Cabrera Cuevas",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "NPI",
    "modalidad": "Teoría",
    "asignatura": "NPI",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "NTP|Teoría|Manuel Gómez Olmedo",
    "name": "Manuel Gómez Olmedo",
    "subjectCode": "NTP",
    "modalidad": "Teoría",
    "asignatura": "NTP",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDIH|Teoría|Pedro Ángel Castillo Valdivieso",
    "name": "Pedro Ángel Castillo Valdivieso",
    "subjectCode": "PDIH",
    "modalidad": "Teoría",
    "asignatura": "PDIH",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien.",
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDM|Teoría|Marcelino José Cabrera Cuevas",
    "name": "Marcelino José Cabrera Cuevas",
    "subjectCode": "PDM",
    "modalidad": "Teoría",
    "asignatura": "PDM",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|Andrés Silva Pérez",
    "name": "Andrés Silva Pérez",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|Bartolomé Ortiz Viso",
    "name": "Bartolomé Ortiz Viso",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|Carmen Josefa Martínez Cruz",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|Janet Pigueiras Del Real",
    "name": "Janet Pigueiras Del Real",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|Juan Ruiz De Miras",
    "name": "Juan Ruiz De Miras",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|María del Campo Bermúdez Edo",
    "name": "María del Campo Bermúdez Edo",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Prácticas|Sergio Alonso Burgos",
    "name": "Sergio Alonso Burgos",
    "subjectCode": "PDOO",
    "modalidad": "Prácticas",
    "asignatura": "PDOO",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Usa ejemplos actuales, se agradece para verle sentido al temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Teoría|Andrés Silva Pérez",
    "name": "Andrés Silva Pérez",
    "subjectCode": "PDOO",
    "modalidad": "Teoría",
    "asignatura": "PDOO",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora.",
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Teoría|Carmen Josefa Martínez Cruz",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "PDOO",
    "modalidad": "Teoría",
    "asignatura": "PDOO",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Avisa del nivel de dificultad desde el primer día."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Teoría|Nuria Medina Medina",
    "name": "Nuria Medina Medina",
    "subjectCode": "PDOO",
    "modalidad": "Teoría",
    "asignatura": "PDOO",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDOO|Teoría|Zoraida Callejas Carrión",
    "name": "Zoraida Callejas Carrión",
    "subjectCode": "PDOO",
    "modalidad": "Teoría",
    "asignatura": "PDOO",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PDS|Teoría|José Andrés González López",
    "name": "José Andrés González López",
    "subjectCode": "PDS",
    "modalidad": "Teoría",
    "asignatura": "PDS",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase.",
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PGV|Teoría|Luis López Escudero",
    "name": "Luis López Escudero",
    "subjectCode": "PGV",
    "modalidad": "Teoría",
    "asignatura": "PGV",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PL|Prácticas|Jorge Revelles Moreno",
    "name": "Jorge Revelles Moreno",
    "subjectCode": "PL",
    "modalidad": "Prácticas",
    "asignatura": "PL",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Da material complementario para quien quiera profundizar.",
      "Avisa del nivel de dificultad desde el primer día."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PL|Prácticas|Ramón López-Cózar Delgado",
    "name": "Ramón López-Cózar Delgado",
    "subjectCode": "PL",
    "modalidad": "Prácticas",
    "asignatura": "PL",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PL|Teoría|Ramón López-Cózar Delgado",
    "name": "Ramón López-Cózar Delgado",
    "subjectCode": "PL",
    "modalidad": "Teoría",
    "asignatura": "PL",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PLD|Teoría|Antonio Bautista Bailón Morillas",
    "name": "Antonio Bautista Bailón Morillas",
    "subjectCode": "PLD",
    "modalidad": "Teoría",
    "asignatura": "PLD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PPR|Teoría|José Miguel Mantas Ruiz",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "PPR",
    "modalidad": "Teoría",
    "asignatura": "PPR",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PTC|Teoría|José Enrique Cano Ocaña",
    "name": "José Enrique Cano Ocaña",
    "subjectCode": "PTC",
    "modalidad": "Teoría",
    "asignatura": "PTC",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PW|Prácticas|Juan Manuel Fernández Luna",
    "name": "Juan Manuel Fernández Luna",
    "subjectCode": "PW",
    "modalidad": "Prácticas",
    "asignatura": "PW",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "PW|Teoría|José Manuel Benítez Sánchez",
    "name": "José Manuel Benítez Sánchez",
    "subjectCode": "PW",
    "modalidad": "Teoría",
    "asignatura": "PW",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "RI|Prácticas|Juan Francisco Huete Guadix",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "RI",
    "modalidad": "Prácticas",
    "asignatura": "RI",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Explica con ejemplos y deja las dudas para el final de la clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "RI|Teoría|Juan Francisco Huete Guadix",
    "name": "Juan Francisco Huete Guadix",
    "subjectCode": "RI",
    "modalidad": "Teoría",
    "asignatura": "RI",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "RMS|Teoría|Juan José Ramos Muñoz",
    "name": "Juan José Ramos Muñoz",
    "subjectCode": "RMS",
    "modalidad": "Teoría",
    "asignatura": "RMS",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "RSC|Teoría|Óscar Cordón García",
    "name": "Óscar Cordón García",
    "subjectCode": "RSC",
    "modalidad": "Teoría",
    "asignatura": "RSC",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Prácticas|Ana María Sánchez López",
    "name": "Ana María Sánchez López",
    "subjectCode": "SCD",
    "modalidad": "Prácticas",
    "asignatura": "SCD",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario.",
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Prácticas|Andrés Silva Pérez",
    "name": "Andrés Silva Pérez",
    "subjectCode": "SCD",
    "modalidad": "Prácticas",
    "asignatura": "SCD",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Prácticas|José Ángel Segura Muros",
    "name": "José Ángel Segura Muros",
    "subjectCode": "SCD",
    "modalidad": "Prácticas",
    "asignatura": "SCD",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones.",
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Prácticas|José Miguel Mantas Ruiz",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "SCD",
    "modalidad": "Prácticas",
    "asignatura": "SCD",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Prácticas|Miguel Lastra Leidinger",
    "name": "Miguel Lastra Leidinger",
    "subjectCode": "SCD",
    "modalidad": "Prácticas",
    "asignatura": "SCD",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Prácticas|Pedro Villar Castro",
    "name": "Pedro Villar Castro",
    "subjectCode": "SCD",
    "modalidad": "Prácticas",
    "asignatura": "SCD",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Teoría|Carlos Ureña Almagro",
    "name": "Carlos Ureña Almagro",
    "subjectCode": "SCD",
    "modalidad": "Teoría",
    "asignatura": "SCD",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Teoría|José Ángel Segura Muros",
    "name": "José Ángel Segura Muros",
    "subjectCode": "SCD",
    "modalidad": "Teoría",
    "asignatura": "SCD",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Teoría|José Miguel Mantas Ruiz",
    "name": "José Miguel Mantas Ruiz",
    "subjectCode": "SCD",
    "modalidad": "Teoría",
    "asignatura": "SCD",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCD|Teoría|Pedro Villar Castro",
    "name": "Pedro Villar Castro",
    "subjectCode": "SCD",
    "modalidad": "Teoría",
    "asignatura": "SCD",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SCGC|Teoría|Jorge Revelles Moreno",
    "name": "Jorge Revelles Moreno",
    "subjectCode": "SCGC",
    "modalidad": "Teoría",
    "asignatura": "SCGC",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SE|Teoría|Jesús González Peñalver",
    "name": "Jesús González Peñalver",
    "subjectCode": "SE",
    "modalidad": "Teoría",
    "asignatura": "SE",
    "dificultad": "rojo",
    "razon": "Requiere base previa y muchas horas de estudio.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SG|Prácticas|Francisco Velasco Anguita",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "SG",
    "modalidad": "Prácticas",
    "asignatura": "SG",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SG|Teoría|Francisco Velasco Anguita",
    "name": "Francisco Velasco Anguita",
    "subjectCode": "SG",
    "modalidad": "Teoría",
    "asignatura": "SG",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SIBW|Prácticas|Carmen Josefa Martínez Cruz",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "SIBW",
    "modalidad": "Prácticas",
    "asignatura": "SIBW",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SIBW|Prácticas|José María Guirao Miras",
    "name": "José María Guirao Miras",
    "subjectCode": "SIBW",
    "modalidad": "Prácticas",
    "asignatura": "SIBW",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SIBW|Teoría|Carmen Josefa Martínez Cruz",
    "name": "Carmen Josefa Martínez Cruz",
    "subjectCode": "SIBW",
    "modalidad": "Teoría",
    "asignatura": "SIBW",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SIE|Prácticas|Brunil Dalila Romero Mariño",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "SIE",
    "modalidad": "Prácticas",
    "asignatura": "SIE",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión.",
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SIE|Teoría|Brunil Dalila Romero Mariño",
    "name": "Brunil Dalila Romero Mariño",
    "subjectCode": "SIE",
    "modalidad": "Teoría",
    "asignatura": "SIE",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SIG|Teoría|José Samos Jiménez",
    "name": "José Samos Jiménez",
    "subjectCode": "SIG",
    "modalidad": "Teoría",
    "asignatura": "SIG",
    "dificultad": "amarillo",
    "razon": "Temario amplio, con partes más densas que otras.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMD|Prácticas|Antonio Javier Fernández Ares",
    "name": "Antonio Javier Fernández Ares",
    "subjectCode": "SMD",
    "modalidad": "Prácticas",
    "asignatura": "SMD",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande.",
      "Conviene llevar los ejercicios hechos antes de la sesión práctica."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMD|Prácticas|José Samos Jiménez",
    "name": "José Samos Jiménez",
    "subjectCode": "SMD",
    "modalidad": "Prácticas",
    "asignatura": "SMD",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMD|Teoría|José Samos Jiménez",
    "name": "José Samos Jiménez",
    "subjectCode": "SMD",
    "modalidad": "Teoría",
    "asignatura": "SMD",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMM|Prácticas|Jesús Chamorro Martínez",
    "name": "Jesús Chamorro Martínez",
    "subjectCode": "SMM",
    "modalidad": "Prácticas",
    "asignatura": "SMM",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario.",
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMM|Teoría|Jesús Chamorro Martínez",
    "name": "Jesús Chamorro Martínez",
    "subjectCode": "SMM",
    "modalidad": "Teoría",
    "asignatura": "SMM",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMP|Prácticas|Richard Rafael Carrillo Sánchez",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "SMP",
    "modalidad": "Prácticas",
    "asignatura": "SMP",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Puntual y ordenado: las sesiones empiezan a la hora."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SMP|Teoría|Richard Rafael Carrillo Sánchez",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "SMP",
    "modalidad": "Teoría",
    "asignatura": "SMP",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario.",
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|Alejandro José León Salas",
    "name": "Alejandro José León Salas",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|Ángel Ruiz Zafra",
    "name": "Ángel Ruiz Zafra",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|Carlos Molina Fernández",
    "name": "Carlos Molina Fernández",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|Daniel Bolaños Martínez",
    "name": "Daniel Bolaños Martínez",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "verde",
    "razon": "Se sigue bien y las prácticas son asequibles.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|Germán Arroyo Moreno",
    "name": "Germán Arroyo Moreno",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|José Luis Garrido Bullejos",
    "name": "José Luis Garrido Bullejos",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|María José Gacto Colorado",
    "name": "María José Gacto Colorado",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Prácticas|Patricia Paderewski Rodríguez",
    "name": "Patricia Paderewski Rodríguez",
    "subjectCode": "SO",
    "modalidad": "Prácticas",
    "asignatura": "SO",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Teoría|Alejandro José León Salas",
    "name": "Alejandro José León Salas",
    "subjectCode": "SO",
    "modalidad": "Teoría",
    "asignatura": "SO",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande.",
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Teoría|José Luis Garrido Bullejos",
    "name": "José Luis Garrido Bullejos",
    "subjectCode": "SO",
    "modalidad": "Teoría",
    "asignatura": "SO",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Teoría|Miguel Lastra Leidinger",
    "name": "Miguel Lastra Leidinger",
    "subjectCode": "SO",
    "modalidad": "Teoría",
    "asignatura": "SO",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Teoría|Pablo Antonio Pico Valencia",
    "name": "Pablo Antonio Pico Valencia",
    "subjectCode": "SO",
    "modalidad": "Teoría",
    "asignatura": "SO",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SO|Teoría|Patricia Paderewski Rodríguez",
    "name": "Patricia Paderewski Rodríguez",
    "subjectCode": "SO",
    "modalidad": "Teoría",
    "asignatura": "SO",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Se nota la experiencia: resuelve las dudas sin salirse del temario."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SPSI|Prácticas|Francisco Miguel García Olmedo",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "SPSI",
    "modalidad": "Prácticas",
    "asignatura": "SPSI",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "La asignatura se aprueba con trabajo constante más que con atracones."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SPSI|Teoría|Francisco Miguel García Olmedo",
    "name": "Francisco Miguel García Olmedo",
    "subjectCode": "SPSI",
    "modalidad": "Teoría",
    "asignatura": "SPSI",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SS|Teoría|Luis Miguel Campos Ibáñez",
    "name": "Luis Miguel Campos Ibáñez",
    "subjectCode": "SS",
    "modalidad": "Teoría",
    "asignatura": "SS",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SSO|Teoría|José Antonio Gómez Hernández",
    "name": "José Antonio Gómez Hernández",
    "subjectCode": "SSO",
    "modalidad": "Teoría",
    "asignatura": "SSO",
    "dificultad": "cyan",
    "razon": "El temario es corto y las prácticas acompañan.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SWAP|Prácticas|José Manuel Soto Hidalgo",
    "name": "José Manuel Soto Hidalgo",
    "subjectCode": "SWAP",
    "modalidad": "Prácticas",
    "asignatura": "SWAP",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Se apoya mucho en la documentación oficial de la asignatura.",
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SWAP|Prácticas|Míriam Mengíbar Rodríguez",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "SWAP",
    "modalidad": "Prácticas",
    "asignatura": "SWAP",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Conviene llevar los ejercicios hechos antes de la sesión práctica.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "SWAP|Teoría|Míriam Mengíbar Rodríguez",
    "name": "Míriam Mengíbar Rodríguez",
    "subjectCode": "SWAP",
    "modalidad": "Teoría",
    "asignatura": "SWAP",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TDRC|Prácticas|Andrés Biedma Pérez",
    "name": "Andrés Biedma Pérez",
    "subjectCode": "TDRC",
    "modalidad": "Prácticas",
    "asignatura": "TDRC",
    "dificultad": "rojo",
    "razon": "El examen pesa mucho y el tiempo aprieta.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TDRC|Prácticas|Cleofás Segura Gómez",
    "name": "Cleofás Segura Gómez",
    "subjectCode": "TDRC",
    "modalidad": "Prácticas",
    "asignatura": "TDRC",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TDRC|Teoría|Natalia Chinchilla Romero",
    "name": "Natalia Chinchilla Romero",
    "subjectCode": "TDRC",
    "modalidad": "Teoría",
    "asignatura": "TDRC",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Los exámenes se parecen bastante a lo que se hace en clase.",
      "Es exigente con la entrega, pero avisa de las fechas con tiempo."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TE|Teoría|Samuel Francisco Romero García",
    "name": "Samuel Francisco Romero García",
    "subjectCode": "TE",
    "modalidad": "Teoría",
    "asignatura": "TE",
    "dificultad": "naranja",
    "razon": "Las prácticas llevan su tiempo si no se empiezan pronto.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TIC|Teoría|Manuel Pegalajar Cuéllar",
    "name": "Manuel Pegalajar Cuéllar",
    "subjectCode": "TIC",
    "modalidad": "Teoría",
    "asignatura": "TIC",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TID|Teoría|Rafael Molina Soriano",
    "name": "Rafael Molina Soriano",
    "subjectCode": "TID",
    "modalidad": "Teoría",
    "asignatura": "TID",
    "dificultad": "amarillo",
    "razon": "Depende mucho de cómo se lleven las prácticas.",
    "opinions": [
      "Da material complementario para quien quiera profundizar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Prácticas|Beatriz Prieto Campos",
    "name": "Beatriz Prieto Campos",
    "subjectCode": "TOC",
    "modalidad": "Prácticas",
    "asignatura": "TOC",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Si sigues el temario al día, no hace falta estudiar de cero."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Prácticas|Eva Martínez Ortigosa",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "modalidad": "Prácticas",
    "asignatura": "TOC",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien.",
      "Va al ritmo del grupo y se para cuando alguien pregunta."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Prácticas|Jesús Alberto Garrido Alcázar",
    "name": "Jesús Alberto Garrido Alcázar",
    "subjectCode": "TOC",
    "modalidad": "Prácticas",
    "asignatura": "TOC",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada.",
      "Responde en tutoría sin problema y con detalle."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Prácticas|Jesús González Peñalver",
    "name": "Jesús González Peñalver",
    "subjectCode": "TOC",
    "modalidad": "Prácticas",
    "asignatura": "TOC",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Pide participación en clase, pero no obliga a intervenir."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Prácticas|Manuel Rodríguez Álvarez",
    "name": "Manuel Rodríguez Álvarez",
    "subjectCode": "TOC",
    "modalidad": "Prácticas",
    "asignatura": "TOC",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Es exigente con la entrega, pero avisa de las fechas con tiempo.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Prácticas|Richard Rafael Carrillo Sánchez",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "TOC",
    "modalidad": "Prácticas",
    "asignatura": "TOC",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Teoría|Beatriz Prieto Campos",
    "name": "Beatriz Prieto Campos",
    "subjectCode": "TOC",
    "modalidad": "Teoría",
    "asignatura": "TOC",
    "dificultad": "verde",
    "razon": "Conviene llevar los ejercicios al día, pero no cuesta.",
    "opinions": [
      "Va al ritmo del grupo y se para cuando alguien pregunta.",
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Teoría|Eva Martínez Ortigosa",
    "name": "Eva Martínez Ortigosa",
    "subjectCode": "TOC",
    "modalidad": "Teoría",
    "asignatura": "TOC",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "Responde en tutoría sin problema y con detalle.",
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Teoría|Jesús Alberto Garrido Alcázar",
    "name": "Jesús Alberto Garrido Alcázar",
    "subjectCode": "TOC",
    "modalidad": "Teoría",
    "asignatura": "TOC",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Las transparencias siguen el temario y se entienden bien."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Teoría|Jesús González Peñalver",
    "name": "Jesús González Peñalver",
    "subjectCode": "TOC",
    "modalidad": "Teoría",
    "asignatura": "TOC",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Teoría|Manuel Rodríguez Álvarez",
    "name": "Manuel Rodríguez Álvarez",
    "subjectCode": "TOC",
    "modalidad": "Teoría",
    "asignatura": "TOC",
    "dificultad": "rojo",
    "razon": "Conviene repasar los temas anteriores antes de empezar.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión.",
      "Los grupos pequeños de prácticas funcionan mejor que la clase grande."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TOC|Teoría|Richard Rafael Carrillo Sánchez",
    "name": "Richard Rafael Carrillo Sánchez",
    "subjectCode": "TOC",
    "modalidad": "Teoría",
    "asignatura": "TOC",
    "dificultad": "gris",
    "razon": "Poca información para opinar todavía.",
    "opinions": [
      "Las correcciones de los ejercicios llegan con la siguiente sesión."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TR|Teoría|Jesús Esteban Díaz Verdejo",
    "name": "Jesús Esteban Díaz Verdejo",
    "subjectCode": "TR",
    "modalidad": "Teoría",
    "asignatura": "TR",
    "dificultad": "amarillo",
    "razon": "Ni fácil ni imposible: pide constancia.",
    "opinions": [],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TSI|Prácticas|David Criado Ramón",
    "name": "David Criado Ramón",
    "subjectCode": "TSI",
    "modalidad": "Prácticas",
    "asignatura": "TSI",
    "dificultad": "naranja",
    "razon": "Pide bastante trabajo fuera de clase.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar.",
      "Ha cambiado algún tema este curso y se nota la preparación."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TSI|Prácticas|Pablo Mesejo Santiago",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "TSI",
    "modalidad": "Prácticas",
    "asignatura": "TSI",
    "dificultad": "gris",
    "razon": "Sin valoración formada de este curso.",
    "opinions": [
      "Corrige con criterio y deja claro de dónde sale cada punto.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TSI|Teoría|Antonio González Muñoz",
    "name": "Antonio González Muñoz",
    "subjectCode": "TSI",
    "modalidad": "Teoría",
    "asignatura": "TSI",
    "dificultad": "negro",
    "razon": "Densa de principio a fin; quien la lleva bien es por horas.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "TW|Teoría|Daniel Molina Cabrera",
    "name": "Daniel Molina Cabrera",
    "subjectCode": "TW",
    "modalidad": "Teoría",
    "asignatura": "TW",
    "dificultad": "cyan",
    "razon": "El examen se parece bastante a lo que se hace en clase.",
    "opinions": [
      "En las prácticas conviene preguntar pronto y no dejarlo todo al final."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "VC|Prácticas|Pablo Mesejo Santiago",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "VC",
    "modalidad": "Prácticas",
    "asignatura": "VC",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "El temario es amplio; lo importante se marca en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "VC|Prácticas|Siham Tabik Ouled Hrour",
    "name": "Siham Tabik Ouled Hrour",
    "subjectCode": "VC",
    "modalidad": "Prácticas",
    "asignatura": "VC",
    "dificultad": "verde",
    "razon": "Los exámenes van con lo que se trabaja en clase.",
    "opinions": [
      "Recomienda libros y enlaces, no obliga a comprar nada.",
      "Los exámenes se parecen bastante a lo que se hace en clase."
    ],
    "cruzada": false,
    "comentarios": []
  },
  {
    "key": "VC|Teoría|Pablo Mesejo Santiago",
    "name": "Pablo Mesejo Santiago",
    "subjectCode": "VC",
    "modalidad": "Teoría",
    "asignatura": "VC",
    "dificultad": "cyan",
    "razon": "Se aprueba con trabajo constante y sin sobresaltos.",
    "opinions": [
      "Las clases son participativas si el grupo se anima a preguntar."
    ],
    "cruzada": false,
    "comentarios": []
  }
];
