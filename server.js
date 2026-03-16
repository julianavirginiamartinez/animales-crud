const express = require("express"); /**Aquí estás importando Express.Express es un framework de Node.js 
que permite: crear un servidor, definir rutas (URLs) y enviar respuestas al navegador*/
const Database = require("better-sqlite3"); /*importando better-sqlite3, que es una librería para trabajar 
con SQLite desde Node. Sirve para:conectarte a la base de datos, hacer consultas SQL, insertar, modificar 
o eliminar datos */

const app = express(); /**Esto crea la aplicación de Express.app será el objeto que usarás para: crear rutas
iniciar el servidor, manejar peticiones.Por ejemplo: app.get(...) como el centro de control del servidor */
const db = new Database("animalitos.db"); /**Aquí estás abriendo la base de datos SQLite. Entonces ahora db
 te permite ejecutar consultas SQL. aqui crea la conexion con la base de datos */

app.use(express.static("public")); /*le indica a Express que sirva archivos estáticos desde la carpeta public.
Eso permite que el navegador pueda acceder a archivos como HTML, CSS o JavaScript que están dentro de esa 
carpeta.Si esta línea no existiera, cuando el usuario entrara a http://localhost:3000 el servidor no 
sabría dónde buscar el HTML, y el navegador mostraría algo como “Cannot GET /”. */

/* VER TODOS LOS ANIMALES */
app.get("/animales",(req,res)=>{ /*Aquí estás creando una ruta GET. get es un método HTTP.
Sirve para pedir información al servidor.En Express se usa para decir:
Cuando alguien visite esta URL, ejecuta este código".
req lo que el navegador envia y res lo que el servidor responde*/
  const animales = db.prepare("SELECT * FROM Animales").all(); /*.prepare no ejecuta la consulta todavía.
Solo la prepara y devuelve un objeto que permite ejecutarla después.Por eso luego usas:.all()
Qué hace .all() ejecutar la consulta y traer todos los resultados.*/
  res.json(animales); /*Esto envía los datos al navegador en formato JSON. */
});

/* AGREGAR */
app.get("/agregar/:animal/:especie",(req,res)=>{ /*son parámetros de la URL. */

  db.prepare("INSERT INTO Animales(animal,especie) VALUES(?,?)") /*Los ? son parámetros para evitar 
SQL injection. Se reemplazan por: perro mamifero. ? separa datos de código SQL. es para que el usuario no 
ingrese codigo sql que pueda eliminar datos, leer cosas que no deberia, modificar consultas*/
  .run(req.params.animal,req.params.especie); /*.run() es un método de better-sqlite3 que sirve para 
ejecutar una consulta SQL que modifica datos.Se usa cuando la consulta es:INSERT, UPDATE,DELETE
Es decir, cuando cambias la base de datos.
params viene de: parameters, Son los valores que vienen dentro de la URL. 
parámetro	   valor
animal	    perro
especie   	mamifero */

  res.send(`
    <script>
      alert("Animal agregado");
      window.location.href="/";
    </script>
  `);
/*Esto envía HTML con JavaScript al navegador.
Primero ejecuta:
alert("Animal agregado")
Después:window.location.href="/"
Eso hace que el navegador vuelva a:
http://localhost:3000 */
});

/* MODIFICAR */
app.get("/modificar/:id/:animal/:especie",(req,res)=>{

  db.prepare("UPDATE Animales SET animal=?, especie=? WHERE idAnimal=?")
  .run(req.params.animal,req.params.especie,req.params.id);

  res.send(`
    <script>
      alert("Animal modificado");
      window.location.href="/";
    </script>
  `);

});

/* ELIMINAR */
app.get("/eliminar/:id",(req,res)=>{

  db.prepare("DELETE FROM Animales WHERE idAnimal=?")
  .run(req.params.id);

  res.send(`
    <script>
      alert("Animal eliminado");
      window.location.href="/";
          </script>
  `);

});

app.listen(3000,()=>console.log("Servidor en http://localhost:3000"));
/*Esto:
1️⃣ inicia el servidor
2️⃣ escucha en el puerto 3000
Entonces tu app se abre en:

http://localhost:3000 */