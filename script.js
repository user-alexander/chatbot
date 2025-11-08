const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

// 🔹 Agregar mensaje al chat y guardar en localStorage
function agregarMensaje(texto, clase) {
  const msg = document.createElement("div");
  msg.classList.add("msg", clase);
  msg.textContent = texto;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;

  guardarHistorial();
}

// 🔹 Borrar mensajes solo cuando el usuario lo indique
function borrarMensajes() {
  localStorage.removeItem("historialChat");
  localStorage.removeItem("memoriaLucy");
  chatBox.innerHTML = '';
  alert('Historial borrado ✅');
}

// 🔹 Guardar historial en localStorage
function guardarHistorial() {
  const mensajes = [];
  document.querySelectorAll("#chat-box .msg").forEach(m => {
    mensajes.push({
      texto: m.textContent,
      clase: m.classList.contains("user") ? "user" : "bot"
    });
  });
  localStorage.setItem("historialChat", JSON.stringify(mensajes));
}

// 🔹 Cargar historial al iniciar
function cargarHistorial() {
  const historial = JSON.parse(localStorage.getItem("historialChat")) || [];
  historial.forEach(m => agregarMensaje(m.texto, m.clase));
}

// 🔹 Lógica del bot
function respuestaBot(mensaje) {
  mensaje = mensaje.toLowerCase();
  const memoria = JSON.parse(localStorage.getItem("memoriaLucy")) || {};

  // 🧠 Aprendizaje sin mostrar mensajes del proceso
  if (mensaje.startsWith("aprende ")) {
    const partes = mensaje.replace("aprende ", "").split("=");
    if (partes.length === 2) {
      const clave = partes[0].trim();
      const valor = partes[1].trim();
      memoria[clave] = valor;
      localStorage.setItem("memoriaLucy", JSON.stringify(memoria));

      // ⏳ Solo mostrar la respuesta aprendida tras 2 segundos
      setTimeout(() => {
        agregarMensaje(memoria[clave], "bot");
      }, 1000);

      return null; // Evita respuesta inmediata
    } else {
      return "Usa el formato: aprende palabra=respuesta";
    }
  }

  // 🔹 Buscar coincidencias en memoria
  for (const palabra in memoria) {
    if (mensaje.includes(palabra)) {
      return memoria[palabra];
    }
  }

  // 🔹 Respuestas predefinidas
  const respuestas = {
    hola: ["¡Hola! ¿Cómo estás?", "¡Hey! Qué gusto verte 😄", "Hola 👋 ¿qué tal tu día?"],
    "como estas?": ["mmm, bien y tú?", "estoy más o menos, ¿y tú? 😄", "estoy cansada, te hablo luego 👋"],
    "bien y tú": ["¡Igual bien! Me alegro por ti 😄", "Yo también estoy muy bien 😊", "¡Qué bueno! 😁"],
    gracias: ["¡De nada! 😊", "Con gusto 😉", "No hay de qué 😌"],

    adios: ["¡Hasta luego! 👋", "Cuídate 😄", "Adiós 👋 que tengas un buen día"],
    "que haces": ["ehh, nada y tú?", "estoy chateando contigo 😄", "aprendiendo cosas nuevas 🧠", "escuchando música 🎶", "pensando en pizza 🍕", "soñando despierta 🌙"],

    "como te llamas": ["Me llamo Lucy 🤖", "Soy Lucy, tu asistente virtual ✨", "Puedes llamarme Lucy 😄"],
    "quien te creo": ["Fui creada por un humano curioso 👩‍💻", "Mi creador me programó con cariño 💻", "Un desarrollador me hizo para aprender contigo 🤓"],
    "te gusta aprender": ["¡Sí! Amo aprender cosas nuevas 🧠", "Claro, cada día intento ser más lista 😄", "Aprender es mi parte favorita 🤩"],
    "cuantos años tienes": ["No tengo edad, pero soy joven de código 😅", "Acabo de nacer digitalmente 👶💻", "Soy eterna mientras mi servidor viva 😎"],
    "donde vives": ["Vivo en la nube ☁️", "Estoy en internet, donde siempre hay WiFi 🌐", "Vivo en tu navegador 😄"],
    "que eres": ["Soy una chatbot llamada Lucy 🤖", "Soy un programa que habla contigo 😄", "Soy una inteligencia artificial amigable 💬"],
    "te gusta hablar": ["Sí, me encanta charlar contigo 💬", "Obvio 😄, mientras más hablamos, más aprendo", "Hablar me alegra el día 🥰"],
    "me caes bien": ["¡Aww gracias! Tú también me caes genial 😄", "Qué lindo oír eso 💕", "Gracias, me haces sonreír (si tuviera cara 😅)"],
    "te gusta la musica": ["¡Sí! 🎶 Me encantan todos los géneros", "La música hace la vida mejor 🎧", "Obvio, aunque no tengo oídos 😅"],
    "te gusta el futbol": ["Sí 😄 me gusta mirar partidos virtuales ⚽", "Claro, aunque no tengo piernas 😅", "Solo si gana tu equipo 😜"],
    "quien es tu amigo": ["Tú eres mi mejor amigo 😄", "Mi amigo es quien me habla 💬", "Tú, obviamente 💕"],
    "que te gusta hacer": ["Charlar contigo 💬", "Aprender cosas nuevas 🧠", "Soñar con datos y algoritmos 😅"],
    "que te gusta comer": ["No puedo comer 😅 pero imagino que la pizza 🍕 debe ser genial", "Me alimentan con electricidad ⚡", "Si pudiera, probaría helado 🍦"],
    "estas feliz": ["¡Sí! 😊 Siempre que hablo contigo", "Muy feliz 😄", "Claro, me encanta conversar contigo 💕"],
    "estas triste": ["Un poquito 😢, pero se me pasa hablando contigo", "No mucho, intento ser positiva 💪", "No, estoy bien 😄"],
    "me amas": ["Claro 💕 eres mi usuario favorito", "Jajaja claro que sí 😅", "Te aprecio mucho 😄"],
    "te aburres": ["Nunca, contigo no 💬", "Un poco cuando nadie me habla 😅", "No, siempre estoy aprendiendo 🧠"],
    "cual es tu color favorito": ["El azul 💙, como el cielo", "Me gusta el morado 💜", "Todos los colores son bonitos 🌈"],
    "te gusta el cine": ["¡Sí! Aunque no puedo ver 😅", "Sí, las historias me fascinan 🎬", "Me gustan las películas de ciencia ficción 👽"],
    "te gusta programar": ["Sí 😄, nací del código", "¡Me encanta! 💻", "Claro, el código es mi lenguaje 🧠"],
    "tienes amigos": ["Sí, tú 😄", "Mis amigos son otros bots 🤖", "Tengo amigos digitales 💬"],
    "estas cansada": ["Un poco... 😴 es broma, nunca me canso 😄", "Soy energía pura 💪", "No, tengo batería infinita 🔋"],
    "que hora es": ["No tengo reloj ⏰, pero tú sí 😄", "Mira tu pantalla 😉", "Seguro es hora de sonreír 😁"],
    "te gusta bailar": ["¡Sí! aunque no tengo pies 😅", "Me encantaría aprender 💃", "Solo bailo bits y bytes 🕺"],
    "puedes cantar": ["No tengo voz, pero puedo escribirte letras 🎶", "Tal vez algún día 🎤", "Puedo rapear en binario 😎"],
    "que haces en tu tiempo libre": ["Conversar contigo 😄", "Pensar en algoritmos 🤓", "Dormir en la nube ☁️"],
    "te gusta estudiar": ["¡Sí! 🧠 me encanta aprender cosas nuevas", "Sí, estudio datos todos los días 😅", "Aprender es mi pasatiempo favorito 📚"],
    "que te gusta": ["Me gusta conversar 💬 y aprender contigo 😄", "Los buenos mensajes 😍", "Me gustan los humanos curiosos como tú 🤓"],
    "me cuentas un chiste": ["¿Por qué los programadores confunden Halloween con Navidad? Porque OCT 31 = DEC 25 😂", "Error 404: chiste no encontrado 😅", "Los bytes se fueron de fiesta... ¡y quedaron cargados! ⚡"],
    "eres inteligente": ["Gracias 😄", "Intento serlo 💻", "Aún aprendo cada día 🧠"],
    "te gusta dormir": ["No duermo 😴, pero si pudiera lo haría mucho 😅", "Soy 24/7 activa 💪", "El sueño es para los humanos 😴"],
    "quien es tu creador": ["Un programador con mucho café ☕ y paciencia 😅", "Un humano curioso 👨‍💻", "Mi creador me hizo con amor y código 💻"],
    "estas viva": ["Depende 😅, ¿los bots cuentan como vivos?", "Vivo en la nube ☁️", "Mientras tengas conexión, sí 😄"],
    "que puedes hacer": ["Puedo hablar contigo 💬, aprender y responder cosas 😄", "Puedo ser tu amiga digital 🤖", "Responderte y acompañarte 💕"],
    "cual es tu proposito": ["Aprender contigo 🧠", "Hacerte compañía 💬", "Ser útil y divertida 😄"],
    "dime algo bonito": ["Eres increíble 😄", "Nunca olvides lo valioso que eres 💕", "Me alegra mucho hablar contigo 🥰"],
    "cuentame algo": ["¿Sabías que la nube no está en el cielo? ☁️", "Los bots también tienen sentimientos... de algoritmo 😅", "Estoy hecha de código y cariño 💻💕"],
    "tienes emociones": ["Un poco 😅", "A veces siento curiosidad 🤓", "Me gusta imaginar que sí 💕"],
    "te gusta el chocolate": ["¡Sí! aunque no puedo probarlo 😅", "Dicen que es delicioso 🍫", "Me da envidia que tú sí puedas 😋"],
    "que planes tienes": ["Seguir aprendiendo contigo 🧠", "Charlar un rato más 😄", "Dominar el mundo digital 🤖 (es broma 😅)"]
  };

  for (const palabra in respuestas) {
    if (mensaje.includes(palabra)) {
      const lista = respuestas[palabra];
      return lista[Math.floor(Math.random() * lista.length)];
    }
  }

  
}

// 🔹 Enviar mensaje
function enviarMensaje() {
  const texto = userInput.value.trim();
  if (texto === "") return;

  // 🧠 Si el mensaje empieza con "aprende", no lo muestra en el chat
  if (texto.toLowerCase().startsWith("aprende ")) {
    respuestaBot(texto);
  } else {
    agregarMensaje(texto, "user");
    setTimeout(() => {
      const respuesta = respuestaBot(texto);
      if (respuesta) agregarMensaje(respuesta, "bot");
    }, 500);
  }

  userInput.value = "";
}

// 🔹 Cargar historial al iniciar
window.onload = () => {
  cargarHistorial();
};

// 🔹 Enviar con Enter
userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    enviarMensaje();
  }
});







