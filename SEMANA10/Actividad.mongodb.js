use("gestion_academica");

// Paso 1. identificar una colección: materias

// Paso 2. Identificar campos obligatorios: codigo, nombre, uv, ciclo, area, activo

// Paso 3. Definir rangos, enum, longitud o pattern segun corresponda

// codigo: obligatorio, string, pattern: "^[A-Z]{3}\\d{3}$", ejemplo: 
// nombre: obligatorio, string, minLength: 5, ejemplo: "Bases de Datos No Relacionales"
// uv: obligatorio, int-double, rango: 1 a 6, ejemplo: 4
// area: obligatorio, string, enum: ["Base de Datos", "Programacion", "Analisis y Diseno"], ejemplo: "Programacion"
// activo: obligatorio, boolean, ejemplo: true

use("gestion_academica");

db.runCommand({
   collMod: "materias",
   validator: {
      $jsonSchema: {
         bsonType: "object",
         required: ["codigo", "nombre", "uv", "ciclo", "area", "activo"],
         properties: {
            codigo: {
               bsonType: "string",
               pattern: "^[A-Z]{3}\\d{3}$",
               description: "Debe ser un string de 6 caracteres con formato de código (ej. MDB101)"
            },
            nombre: {
               bsonType: "string",
               minLength: 5,
               description: "El nombre es obligatorio y debe tener al menos 5 caracteres"
            },
            uv: {
               bsonType: ["double", "int"],
               minimum: 1,
               maximum: 6,
               description: "Las Unidades Valorativas (UV) deben estar entre 1 y 6"
            },
            ciclo: {
               bsonType: "int",
               description: "Debe ser un número entero para el ciclo lectivo"
            },
            area: {
               bsonType: "string",
               enum: ["Base de Datos", "Programacion", "Analisis y Diseno"], 
               description: "El área debe pertenecer a las categorías permitidas"
            },
            prerequisitos: {
               bsonType: "array",
               description: "Arreglo opcional que almacena códigos de materias correlativas"
            },
            activo: {
               bsonType: "bool",
               description: "Debe ser un valor booleano (true/false)"
            }
         }
      }
   },
   validationLevel: "strict",
   validationAction: "error"
});


// Paso 4. ingresar un documento valido  y comprobar que se guarda
use("gestion_academica");

db.materias.insertOne({
  "codigo": "DIS401",
  "nombre": "Diseño de Interfaces de Usuario",
  "uv": 4,
  "ciclo": 4,
  "area": "Programacion",
  "prerequisitos": [],
  "activo": true
});


// Paso 5. Ingresar un documento no válido e interpretar el error
use("gestion_academica");

db.materias.insertOne({
  "codigo": "PRG202",
  "nombre": "POO", // Falla: menos de 5 caracteres (minLength: 5)
  "uv": 8,// Falla: supera el máximo permitido (maximum: 6)
  "ciclo": 2,
  "area": "Redes",// Falla: no existe en el enum de áreas
  "prerequisitos": [],
  "activo": false
});