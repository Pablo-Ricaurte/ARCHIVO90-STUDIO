/* ------------------------------------------------------------------
   ARCHIVO 90 STUDIO · Datos de la tienda
   Todo lo que cambia seguido vive aquí. No hace falta tocar app.js.
------------------------------------------------------------------- */

const TIENDA = {
  whatsapp: "593987451659",            // código de país + número, sin + ni espacios
  coleccion: "Colección 1: Retro Magic Collection",
  precio: 48
};

/* ------------------------------------------------------------------
   FOTOS DE CADA CAMISETA  →  imagenes: [ ]

   La primera foto es la portada: sale en la tarjeta y abre la galería.
   El orden de la lista es el orden en que se ven.

   · Para poner las fotos: guárdalas en assets/img/ con los nombres que ya
     están escritos abajo (jersey-01-frente.webp, jersey-01-espalda.webp...).
     Aparecen solas, no hay que cambiar nada más.
   · Para agregar otra vista: suma una línea a la lista, separada por coma:
        "assets/img/jersey-01-escudo.webp"
     La última palabra del nombre (escudo) se usa como descripción.
   · Con una sola foto:  imagenes: ["assets/img/jersey-01-frente.webp"]
     Las flechas y las miniaturas se ocultan solas.
   · Si una foto de la lista aún no existe, se salta. Si no hay ninguna,
     se muestra la camiseta oscura con el dorsal.
   · Medida recomendada: vertical 4:5, 1200 x 1500 px, en .webp o .jpg.

   DORSALES
   El primero sale elegido. { nombre, numero } se imprime en la camiseta oscura.
   { lisa: true } va sin estampado. { libre: true } deja escribir uno.
------------------------------------------------------------------- */
const CATALOGO = [
  { id: "01", equipo: "AC Milan", temporada: "2006/07", detalle: "Local", talla: "M", version: "Retro",
    imagenes: ["assets/img/jersey-01-frente.webp", "assets/img/jersey-01-espalda.webp", "assets/img/Milan-dorsal.webp", "assets/img/Milan-estampado-1.webp", "assets/img/Milan-estampado-2.webp"],
    dorsales: [{ nombre: "Kaká", numero: 22 }, { nombre: "Maldini", numero: 3 }] },

  { id: "02", equipo: "Manchester United", temporada: "2007/08", detalle: "Local", talla: "M", version: "Retro",
    imagenes: ["assets/img/jersey-02-frente.webp", "assets/img/jersey-02-espalda.webp", "assets/img/Manchester-estampado-1.webp", "assets/img/Manchester-estampado-2.webp", "assets/img/Manchester-estampado-3.webp", "assets/img/Manchester-estampado-4.webp"],
    nota: "Incluye parches de Champions.",
    dorsales: [{ nombre: "Ronaldo", numero: 7 }] },

  { id: "03", equipo: "Real Madrid", temporada: "2001/02", detalle: "Local, final de Champions en Glasgow", talla: "M", version: "Retro",
    imagenes: ["assets/img/jersey-03-frente.webp", "assets/img/jersey-03-espalda.webp", "assets/img/RM01-estampado-1.webp", "assets/img/RM01-estampado-3.webp"],
    nota: "Sin sponsor en el pecho.",
    dorsales: [{ nombre: "Zidane", numero: 5 }] },

  { id: "04", equipo: "Real Madrid", temporada: "2016/17", detalle: "Visitante morada, final de Cardiff", talla: "S", version: "Retro",
    imagenes: ["assets/img/jersey-04-frente.webp", "assets/img/jersey-04-espalda.webp", "assets/img/RM16-estampado-1.webp", "assets/img/RM16-estampado-2.webp", "assets/img/RM16-estampado-3.webp", "assets/img/RM16-estampado-4.webp", "assets/img/RM16-estampado-5.webp"],
    dorsales: [{ lisa: true }, { libre: true }] },

  { id: "05", equipo: "FC Barcelona", temporada: "2014/15", detalle: "Local, Triplete", talla: "M", version: "Retro",
    imagenes: ["assets/img/jersey-05-frente.webp", "assets/img/jersey-05-espalda.webp", "assets/img/FCB14-estampado-1.webp", "assets/img/FCB14-estampado-2.webp", "assets/img/FCB14-estampado-3.webp", "assets/img/FCB14-estampado-4.webp", "assets/img/FCB14-estampado-5.webp"],
    dorsales: [{ nombre: "Messi", numero: 10 }, { lisa: true }] },

  { id: "06", equipo: "FC Barcelona", temporada: "2008/09", detalle: "Local, Sextete", talla: "S", version: "Retro",
    imagenes: ["assets/img/jersey-06-frente.webp", "assets/img/jersey-06-espalda.webp", "assets/img/FCB09-estampado-1.webp", "assets/img/FCB09-estampado-2.webp", "assets/img/FCB09-estampado-3.webp", "assets/img/FCB09-estampado-4.webp", "assets/img/FCB09-estampado-5.webp"],
    dorsales: [{ lisa: true }] },

  { id: "07", equipo: "Brasil", temporada: "2002", detalle: "Local", talla: "L", version: "Retro",
    imagenes: ["assets/img/jersey-07-frente.webp", "assets/img/jersey-07-espalda.webp", "assets/img/Brasil-estampado-1.webp"],
    dorsales: [{ nombre: "Ronaldo", numero: 9 }, { nombre: "Ronaldinho", numero: 11 }] },

  { id: "08", equipo: "Argentina", temporada: "2006", detalle: "Local", talla: "M", version: "Fan Version",
    imagenes: ["assets/img/jersey-08-frente.webp", "assets/img/jersey-08-espalda.webp", "assets/img/Argentina-estampado-1.webp", "assets/img/Argentina-estampado-2.webp"],
    dorsales: [{ nombre: "Messi", numero: 19 }] },

  { id: "09", equipo: "Francia", temporada: "1998", detalle: "Local", talla: "S", version: "Fan Version",
    imagenes: ["assets/img/jersey-09-frente.webp", "assets/img/jersey-09-espalda.webp", "assets/img/Francia98-estampado-2.webp", "assets/img/Francia98-estampado-3.webp", "assets/img/Francia98-estampado-4.webp"],
    dorsales: [{ nombre: "Zidane", numero: 10 }] },

  { id: "10", equipo: "PSG", temporada: "2018/19", detalle: "Tercera, negra Jordan", talla: "S", version: "Player Version",
    imagenes: ["assets/img/jersey-10-frente.webp", "assets/img/jersey-10-espalda.webp", "assets/img/PSG19-estampado-1.webp", "assets/img/PSG19-estampado-2.webp", "assets/img/PSG19-estampado-3.webp", "assets/img/PSG19-estampado-4.webp"],
    dorsales: [{ nombre: "Neymar Jr.", numero: 10 }] }
];
