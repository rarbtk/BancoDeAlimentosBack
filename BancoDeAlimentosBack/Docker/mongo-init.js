
const hello = db.adminCommand({ hello: 1 });

// Verificar si ya existe un Replica Set
if (!hello.setName) {

  print("Inicializando Replica Set rs0...");

  const result = rs.initiate({
    _id: "rs0",
    members: [
      {
        _id: 0,
        host: "mongo:27017"
      }
    ]
  });

  if (result.ok !== 1) {
    throw new Error("No se pudo inicializar el Replica Set");
  }

} else if (hello.setName !== "rs0") {

  throw new Error(
    "El servidor utiliza otro Replica Set: " + hello.setName
  );

} else {

  print("Replica Set rs0 ya configurado");

}

// Esperar hasta que MongoDB sea PRIMARY
for (let attempt = 0; attempt < 60; attempt++) {

  const state = db.adminCommand({ hello: 1 });

  if (state.isWritablePrimary) {
    print("Replica Set rs0 listo: PRIMARY");
    exit(0);
  }

  sleep(1000);
}

print("ERROR: MongoDB no alcanzó el estado PRIMARY");
exit(1);
