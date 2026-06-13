use("admin");

db.createUser({

    user: "admin",
    pwd: "Admin123*",

    roles: [
        {
            role: "root",
            db: "admin"
        }
    ]
}
)

use("gestion_academica");

db.createUser({
    user: "docente",
    pwd: "Docente123*",
    roles: [
        {
            role: "readWrite",
            db: "gestion_academica"
        }
    ]
})

use("gestion_academica");

db.createUser({
    user: "Consulta",
    pwd: "Consulta123*",
    roles: [
        {
            role: "read",
            db: "gestion_academica"
        }
    ]
})

// Crear un usuario llamado coordinador con permisos dbAdmin sobre la base de datos gestion_academica.
use("gestion_academica");
db.createUser({
  user: "coordinador",
  pwd: "coordinador123",
  roles: [
    { role: "dbAdmin", db: "gestion_academica" }
  ]
})

//Crear un usuario llamado auditor con permisos únicamente de lectura.
use("gestion_academica");
db.createUser({
  user: "auditor",
  pwd: "auditor123",
  roles: [
    { role: "read", db: "gestion_academica" }
  ]
})

//Investigue el comando para todos los usuarios creados en MongoDB.
use("gestion_academica");
db.getUsers()

use("biblioteca_estrella_de_la_manana");
db.getUsers()

//Investigue cómo poder crear roles personalizados y cómo se pueden asignar a nuevos usuarios. 

use("gestion_academica");
db.createRole({
  role: "lectorCursos",
  privileges: [
    { resource: { db: "gestion_academica", collection: "cursos" }, actions: ["find"] }
  ],
  roles: []
})

db.createUser({
  user: "usuarioCursos",
  pwd: "cursos123",
  roles: [ { role: "lectorCursos", db: "gestion_academica" } ]
})

//Investigue cómo actualizar las credenciales y privilegios de un usuario.

db.updateUser("auditor", { pwd: "nuevoPass123" })


db.updateUser("auditor", {
  roles: [
    { role: "readWrite", db: "gestion_academica" }
  ]
})
