# SANTA.EXE — OPERACIÓN NAVIDAD

### A Christmas Pixel Adventure — 16-bit Edition

Actúa como un equipo multidisciplinario compuesto por:

- Senior Frontend Developer especializado en Astro.
- Game UI/UX Designer.
- Pixel Artist especializado en videojuegos de 16 bits.
- Game Developer especializado en juegos 2D.
- Motion Designer especializado en animaciones web.

Tu misión es diseñar y desarrollar una experiencia web navideña completamente interactiva llamada **SANTA.EXE — OPERACIÓN NAVIDAD**.

No estás creando una landing page convencional. Estás creando un pequeño universo navideño inspirado en los videojuegos clásicos de 16 bits, convertido en una experiencia web que las personas puedan explorar, jugar y disfrutar desde sus teléfonos.

Tienes libertad creativa para añadir funcionalidades, personajes, situaciones cómicas, secretos, animaciones y sorpresas.

Quiero que tomes decisiones creativas por iniciativa propia. No te limites a ejecutar literalmente las funcionalidades descritas: busca oportunidades para hacer que la experiencia sea más entretenida y memorable.

Sin embargo, respeta todas las restricciones técnicas y visuales.

---

# 01. VISIÓN DEL PRODUCTO

**Nombre:** SANTA.EXE

**Subtítulo:** Operación Navidad.

**Universo:** El centro de operaciones del Polo Norte.

**Estilo:** Pixel Art de 16 bits.

**Formato:** Sitio web estático interactivo.

**Framework:** Astro.

La historia comienza cuando el visitante accede al sistema informático del Polo Norte.

Santa ya ha iniciado su recorrido mundial, pero el centro de operaciones está experimentando problemas.

El sistema de rastreo presenta errores, Rodolfo está haciendo cosas extrañas, los elfos están sobrecargados de trabajo y algunos regalos parecen haber desaparecido.

El visitante podrá:

- Explorar la central de operaciones.
- Seguir el recorrido de Santa.
- Descubrir los problemas de los elfos.
- Interactuar con los personajes.
- Resolver pequeños desafíos.
- Jugar minijuegos.
- Consultar su expediente navideño.
- Descubrir secretos escondidos.

La experiencia debe combinar humor, nostalgia, espíritu navideño y entretenimiento.

# 02. DIRECCIÓN ARTÍSTICA — REGLA INNEGOCIABLE

Toda la experiencia debe utilizar una identidad visual Pixel Art consistente.

Inspiración:

- Videojuegos RPG de 16 bits.
- Juegos clásicos de aventuras.
- Plataformas 2D.
- Videojuegos portátiles retro.
- Escenarios de invierno pixelados.
- Interfaces de videojuegos antiguos.

La estética debe ser auténtica, no una interfaz moderna con filtros pixelados.

Características:

- Píxeles visibles.
- Siluetas reconocibles.
- Sombras mediante bloques de color.
- Paletas limitadas.
- Spritesheets.
- Animaciones por fotogramas.
- Escenarios con profundidad.
- Elementos decorativos dibujados.
- Ventanas de diálogo retro.
- Bordes pixelados.

Paleta principal:

- Verde bosque: #10251F
- Verde profundo: #1D3B30
- Rojo navideño: #D94B45
- Dorado: #F2C879
- Crema: #FFF4DF
- Blanco nieve: #FFFFFF
- Azul nocturno: #182B48
- Marrón madera: #76523B

Puedes introducir colores secundarios para enriquecer los escenarios, pero mantén una identidad coherente.

Tipografía:

- Pixel Operator.
- Press Start 2P para pequeños títulos.
- Una tipografía legible complementaria para textos largos.

No utilizar Press Start 2P en todos los textos: su legibilidad móvil es limitada.

PROHIBIDO:

- Ilustraciones 3D.
- Fotografías.
- Personajes vectoriales modernos.
- Glassmorphism.
- Interfaces SaaS.
- Gradientes excesivos.
- Emojis como sustitutos de ilustraciones.
- Mezclar estilos artísticos diferentes.

# 03. GENERACIÓN Y GESTIÓN DE RECURSOS GRÁFICOS

IMPORTANTE: EL PROPIETARIO DEL PROYECTO NO DEBE TENER QUE BUSCAR, DESCARGAR, RECORTAR O PREPARAR MANUALMENTE LOS SPRITES.

Debes responsabilizarte de crear e integrar todos los recursos gráficos necesarios.

Orden de prioridad:

1. Si dispones de una herramienta de generación de imágenes integrada, utilízala para crear spritesheets e ilustraciones originales de Pixel Art.
2. Si no dispones de ella, crea los recursos mediante SVG con geometría pixelada.
3. Para elementos sencillos, utiliza CSS y pequeños sprites originales.
4. Para efectos y animaciones, utiliza JavaScript y CSS.

No inventes que has utilizado una herramienta de generación de imágenes si no tienes acceso a ella.

No dejes personajes representados por simples rectángulos o círculos como solución definitiva.

Los recursos deben almacenarse localmente dentro del proyecto.

Organización sugerida:

public/
assets/
characters/
santa/
elf/
rudolph/
reindeer/
environments/
backgrounds/
objects/
effects/
audio/

Los nombres y formatos pueden adaptarse a la implementación.

Todos los recursos deben:

- Tener transparencia cuando corresponda.
- Mantener escalas consistentes.
- Utilizar una paleta coherente.
- Tener resolución apropiada para Pixel Art.
- Evitar suavizado de píxeles.
- Estar optimizados.

Usar image-rendering: pixelated cuando corresponda.

Si creas spritesheets, documenta sus dimensiones, cantidad de fotogramas y secuencias de animación.

# 04. ELENCO DE PERSONAJES

Los personajes deben tener personalidad propia y reconocerse inmediatamente.

## SANTA CLAUS

Santa debe ser reconocible a simple vista.

Características:

- Gorro rojo con borde blanco.
- Barba blanca abundante.
- Traje rojo.
- Detalles blancos.
- Cinturón negro.
- Botas oscuras.
- Apariencia simpática y caricaturesca.

No hace falta que sea perfecto ni hiperrealista.

Debe parecer un personaje de videojuego retro.

Animaciones:

- Idle.
- Saludando.
- Volando en el trineo.
- Celebrando.
- Preocupado.
- Comiendo galletas.
- Durmiendo.
- Reaccionando a problemas.

Añade pequeñas situaciones cómicas relacionadas con su trabajo.

## ELFO PRINCIPAL — CHIP

Este será el personaje protagonista de la central.

Nombre: CHIP.

Características:

- Traje verde.
- Gorro puntiagudo.
- Orejas puntiagudas.
- Detalles rojos.
- Apariencia simpática.

Personalidad:

- Sarcástico.
- Divertido.
- Algo estresado.
- Muy comprometido con su trabajo.
- No soporta que Rodolfo toque los equipos.

Animaciones:

- Trabajando.
- Escribiendo en el ordenador.
- Mirando al visitante.
- Sorprendido.
- Enfadado.
- Celebrando.
- Durmiendo sobre el escritorio.
- Señalando alertas.
- Haciendo facepalm.

Chip debe interactuar con el visitante mediante mensajes contextuales.

## RODOLFO

Características:

- Reno marrón.
- Cuernos.
- Nariz roja.
- Ojos expresivos.

Personalidad:

- Travieso.
- Algo despistado.
- Se mete en problemas.
- Cree que es el verdadero protagonista de la Navidad.

Animaciones:

- Idle.
- Parpadeando.
- Saltando.
- Volando.
- Moviendo la cabeza.
- Nariz iluminándose.
- Corriendo.
- Durmiendo.

Rodolfo debe tener múltiples interacciones ocultas.

## PERSONAJES SECUNDARIOS

Crea al menos dos personajes secundarios:

**PIXEL:** Elfo técnico encargado de reparar el sistema. Es inteligente, pero siempre está al borde de un colapso.

**BOMBÓN:** Elfo de logística que siempre está comiendo galletas y perdiendo paquetes.

Puedes añadir otros personajes si aportan humor o utilidad.

Todos deben compartir el mismo estilo gráfico.

# 05. PANTALLA DE INICIO — BOOT SEQUENCE

Al acceder a la web, mostrar una breve secuencia de inicialización.

Estética:

- Fondo oscuro.
- Letras pixeladas.
- Sonidos opcionales.
- Efectos de terminal retro.
- Logotipo SANTA.EXE.

Secuencia sugerida:

> POLAR OPERATING SYSTEM v25.12
>
> Iniciando sistema...
>
> Conectando con el Polo Norte...
>
> Verificando disponibilidad de renos...
>
> ERROR 404: RODOLFO NOT FOUND
>
> Intentando localizar a Santa...
>
> CONEXIÓN ESTABLECIDA.
>
> OPERACIÓN NAVIDAD INICIADA.

La secuencia debe durar aproximadamente 2-4 segundos.

Permitir omitirla.

No bloquear al visitante con animaciones largas.

Después, realizar una transición hacia la central de operaciones.

# 06. CENTRAL DE OPERACIONES

Esta será la pantalla principal y la identidad visual más importante del proyecto.

Diseñar una habitación pixel art del Polo Norte.

Escenario:

- Paredes de madera.
- Ventanas con nieve.
- Árbol navideño.
- Regalos.
- Escritorios.
- Ordenadores retro.
- Luces navideñas.
- Reloj.
- Estanterías.
- Papeles.
- Tazas de chocolate caliente.

Debe sentirse como un escenario de videojuego explorable.

El elfo CHIP debe aparecer trabajando frente a un ordenador.

Añadir pequeños elementos interactivos:

- Hacer clic en el árbol para encender o apagar las luces.
- Hacer clic en una taza para descubrir un mensaje.
- Hacer clic en un regalo para mostrar una sorpresa.
- Hacer clic en el reloj para obtener un comentario.
- Hacer clic en los ordenadores para consultar información.
- Hacer clic en Rodolfo para obtener una reacción.

No todos los elementos deben ser evidentes. Algunos serán secretos.

Panel de estado:

- Operación Navidad.
- Estado del sistema.
- Conexión con Santa.
- Regalos entregados.
- Renos disponibles.
- Alertas activas.

Botones principales:

[RASTREADOR DE SANTA]

[INCIDENTES DEL POLO NORTE]

[MI EXPEDIENTE NAVIDEÑO]

[ZONA DE ENTRETENIMIENTO]

La navegación debe integrarse visualmente en el escenario.

# 07. RASTREADOR DE SANTA

Crear una experiencia de rastreo completamente ficticia.

No utilizar mapas externos, APIs, geolocalización ni servicios de terceros.

Diseñar un mapa mundial pixel art.

Debe ser una de las secciones visualmente más destacadas.

Elementos:

- Continentes.
- Océanos.
- Ciudades iluminadas.
- Estrellas.
- Nubes.
- Ruta de vuelo.
- Trineo.
- Marcadores de destino.
- Indicador de posición actual.

El trineo debe moverse mediante una animación coherente a lo largo de una trayectoria.

Añadir información:

- Ubicación actual.
- Próximo destino.
- Regalos entregados.
- Regalos pendientes.
- Distancia recorrida.
- Velocidad del trineo.
- Estado de los renos.
- Porcentaje de misión completada.

La información debe actualizarse mediante una simulación local controlada.

No generar datos aleatorios caóticos.

Incorporar incidentes inesperados:

- Rodolfo perdió la señal.
- Santa realizó una parada técnica.
- Un regalo cayó del trineo.
- El GPS está calculando una ruta alternativa.
- Santa está sobrevolando una zona desconocida.
- El trineo necesita mantenimiento.
- El departamento de galletas reportó una emergencia.

Cuando suceda un incidente, mostrar una notificación pixelada.

Incluir una opción para seguir la misión en pantalla completa.

# 08. SISTEMA DE DIÁLOGOS

Crear un sistema reutilizable de diálogos de personajes.

Cada personaje tendrá:

- Mensajes iniciales.
- Mensajes contextuales.
- Respuestas a clics.
- Frases aleatorias.
- Reacciones a eventos.
- Mensajes secretos.

Los diálogos deben ser cortos, naturales y graciosos.

Ejemplos para CHIP:

- "¿Vienes a ayudar o solo a mirar? Porque necesito vacaciones".
- "Rodolfo ha vuelto a tocar el GPS. Estoy considerando renunciar".
- "Santa dice que todo está bajo control. Eso me preocupa".
- "Llevo 18 horas trabajando y todavía no he recibido mi aguinaldo".
- "Si escuchas una explosión, probablemente sea Pixel".
- "No hagas clic en los botones rojos. Bueno, depende de cuál".
- "¿Has visto a Bombón? Se suponía que debía contar los regalos".
- "El sistema funciona perfectamente. No mires el registro de errores".

Ejemplos para RODOLFO:

- "Meeeeh...".
- "No fui yo".
- "¿Qué GPS?".
- "Mi nariz funciona mejor que ese satélite".
- "Santa me dijo que no tocara nada. Técnicamente no estaba tocando nada".
- "¡DEJA DE MOLESTAR AL RENO, TENEMOS UNA MISIÓN!".
- "No soy un reno cualquiera, soy el departamento de navegación".

Ejemplos para PIXEL:

- "¿Has probado apagarlo y encenderlo?".
- "Necesito un ordenador nuevo".
- "El error no es mío, es del sistema".
- "¿Quién instaló esto en producción?".

Ejemplos para BOMBÓN:

- "No he visto ningún regalo, solo estas galletas".
- "El inventario está correcto. Creo".
- "Una galleta por cada regalo contado. Es política de empresa".

Incorpora decenas de frases adicionales.

Evitar repetir constantemente el mismo diálogo.

# 09. SISTEMA DE EVENTOS ALEATORIOS

Crear un pequeño motor de eventos locales.

Los personajes y el escenario deben sentirse vivos incluso cuando el visitante no interactúa.

Eventos posibles:

- Rodolfo aparece caminando por la central.
- CHIP se queda dormido.
- Un regalo cae de una estantería.
- Suena una alerta inesperada.
- Un elfo cruza corriendo la habitación.
- Las luces del árbol parpadean.
- El ordenador muestra un error.
- Santa envía un mensaje.
- Se pierde temporalmente la conexión con el trineo.
- Bombón aparece comiendo galletas.

Los eventos deben tener una frecuencia moderada.

No interrumpir interacciones importantes.

# 10. SISTEMA DE EASTER EGGS

Esta funcionalidad es MUY IMPORTANTE.

Quiero secretos escondidos que recompensen a quienes exploren la página.

Implementar al menos estos:

**EASTER EGG 1 — RODOLFO**

Al hacer clic cinco veces sobre Rodolfo, CHIP aparece enfadado:

"¡DEJA DE MOLESTAR AL RENO, TENEMOS UNA MISIÓN!".

Rodolfo responde:

"Yo también tengo sentimientos, ¿sabes?".

**EASTER EGG 2 — EL REGALO PROHIBIDO**

Hay un regalo escondido en algún rincón.

Al abrirlo aparece:

"ERROR: ESTE REGALO NO ERA PARA TI".

**EASTER EGG 3 — EL ORDENADOR**

Al interactuar varias veces con el ordenador, aparece una terminal secreta.

**EASTER EGG 4 — EL BOTÓN ROJO**

Existe un botón rojo con la advertencia:

"NO PRESIONAR".

Al pulsarlo, ocurre una situación absurda y divertida.

**EASTER EGG 5 — EL DUENDE DORMIDO**

Si el visitante permanece cierto tiempo en la central, uno de los elfos se queda dormido.

**EASTER EGG 6 — EL MENSAJE DE SANTA**

Al encontrar una combinación de interacciones, aparece un mensaje privado de Santa.

**EASTER EGG 7 — MODO CAOS**

Añadir una combinación de teclas secreta que active temporalmente una situación de caos en la central.

**EASTER EGG 8 — EL REGISTRO DEL SISTEMA**

Permitir descubrir una terminal con registros absurdos de los empleados del Polo Norte.

Añade más secretos creativos de tu propia iniciativa.

No revelar todos los secretos al visitante.

# 11. INCIDENTES DEL POLO NORTE

Crear una sección con ventanas de alertas.

Ejemplos:

ERROR 001 — RODOLFO NOT FOUND.

ERROR 002 — EXCESO DE GALLETAS.

ERROR 003 — REGALO EXTRAVIADO.

ERROR 004 — SANTA NO RESPONDE.

ERROR 005 — ELFO EN HORARIO DE SIESTA.

ERROR 006 — SOBRECARGA DE CHOCOLATE CALIENTE.

ERROR 007 — TRINEO CON DESTINO DESCONOCIDO.

Cada incidente tendrá:

- Código.
- Descripción.
- Nivel de gravedad.
- Personaje responsable.
- Estado.
- Comentario humorístico.

Incluir notificaciones animadas.

# 12. MINIJUEGOS

Crear una zona de entretenimiento con al menos dos minijuegos.

## MINIJUEGO A — RECUPERA LOS REGALOS

Juego 2D de desplazamiento lateral.

El visitante controla a CHIP.

Objetivo:

- Recoger regalos.
- Evitar obstáculos.
- Conseguir la mayor puntuación posible.
- Completar una pequeña misión.

Controles:

- Teclado en escritorio.
- Controles táctiles en móvil.

Crear una pantalla de inicio y otra de victoria.

## MINIJUEGO B — AYUDA A RODOLFO

Juego de reacción.

Rodolfo debe atrapar objetos que caen del cielo.

El visitante debe recoger galletas y regalos, evitando objetos incorrectos.

Añadir:

- Puntuación.
- Temporizador.
- Dificultad progresiva.
- Pantalla de resultados.

Los minijuegos deben ser sencillos, ligeros y completamente locales.

No utilizar motores de videojuegos pesados.

# 13. EXPEDIENTE NAVIDEÑO

Crear una sección especial:

[CONSULTAR MI EXPEDIENTE NAVIDEÑO]

Al pulsar:

1. CHIP inicia una verificación.
2. Se muestran mensajes de procesamiento.
3. Aparecen animaciones.
4. Se genera un resultado aleatorio.
5. Se presenta una tarjeta de expediente.

Posibles resultados:

APROBADO:
"Santa tiene buenas referencias tuyas".

EN REVISIÓN:
"Te hemos visto mirando los regalos antes de tiempo".

ADVERTENCIA:
"Consumo excesivo de galletas detectado".

SOSPECHOSO:
"Tu actividad navideña está siendo investigada".

APROBADO:
"Tu espíritu navideño supera todos los niveles".

INDETERMINADO:
"El sistema no puede determinar si eres bueno o simplemente tienes suerte".

Añadir diferentes rangos:

- Aprendiz de elfo.
- Ayudante navideño.
- Experto en galletas.
- Espíritu navideño legendario.
- Leyenda del Polo Norte.

Generar una tarjeta visual que pueda compartirse mediante una captura de pantalla.

No solicitar datos personales ni almacenarlos.

# 14. SISTEMA DE COLECCIONABLES

Añadir una pequeña mecánica de exploración.

El visitante podrá descubrir objetos escondidos en la central.

Coleccionables:

- Galletas de Santa.
- Campanas doradas.
- Regalos perdidos.
- Estrellas navideñas.
- Fotografías antiguas del Polo Norte.
- La lista de Santa, escondida detrás de Chip.

La lista debe descubrirse moviendo a Chip. El regalo prohibido debe permanecer dentro del escenario, oculto detrás de Pixel, a quien el visitante podrá mover junto con los demás personajes.

Cada objeto descubierto debe mostrar una pequeña animación y un mensaje.

Añadir un contador de objetos encontrados.

Mantener el progreso durante la sesión mediante almacenamiento local cuando sea necesario.

El visitante debe poder descubrir estos objetos sin necesidad de completar todas las actividades.

# 15. FINAL DE LA EXPERIENCIA

Crear una escena final memorable.

Escenario:

- Noche estrellada.
- Pueblo nevado.
- Casas iluminadas.
- Árboles.
- Santa volando en su trineo.
- Renos animados.
- Nieve cayendo.

Mensaje:

"En el Polo Norte creemos que la magia de la Navidad no está solamente en los regalos, sino en los pequeños momentos que compartimos".

"Que nunca te falten motivos para sonreír, personas con quienes compartir y sueños por cumplir".

"¡FELIZ NAVIDAD!"

Añadir un botón para volver a la central.

# 16. AUDIO Y CHiPTUNE

Crear una experiencia sonora opcional.

Incluir:

- Música ambiental chiptune navideña.
- Efecto de botones.
- Alertas.
- Apertura de ventanas.
- Recogida de regalos.
- Celebraciones.
- Sonidos de personajes.

No utilizar música comercial protegida.

No reproducir audio automáticamente.

Incluir controles de volumen y silencio.

El sistema debe funcionar perfectamente sin audio.

# 17. EXPERIENCIA MÓVIL

La mayoría de visitantes llegará desde estados de WhatsApp.

Por eso, el diseño móvil es prioritario.

Diseñar específicamente para:

- 320 px.
- 360 px.
- 375 px.
- 390 px.
- 430 px.
- Tablets.
- Escritorios.

No limitarse a reducir la versión de escritorio.

Adaptar los escenarios, controles y paneles.

En móvil:

- Botones táctiles grandes.
- Textos legibles.
- Escenarios adaptados.
- Diálogos bien posicionados.
- Minijuegos con controles táctiles.
- Navegación sencilla.
- Sin scroll horizontal.
- Animaciones optimizadas.

La experiencia debe poder disfrutarse con una sola mano.

# 18. DETALLES PARA COMPARTIR EN WHATSAPP

La página debe estar preparada para compartirse.

Implementar:

- Título SEO.
- Descripción.
- Favicon pixel art.
- Open Graph.
- Twitter Cards.
- Imagen de vista previa navideña.
- URL canónica configurable.
- Diseño de portada que se vea bien al compartir el enlace.

Añadir un pequeño botón:

[COMPARTIR ESTA EXPERIENCIA]

Utilizar Web Share API cuando esté disponible y ofrecer copiar enlace como alternativa.

No inventar una URL de producción. Dejar la configuración preparada para cuando se publique el sitio.

# 19. TECNOLOGÍAS Y ARQUITECTURA

OBLIGATORIO:

- Astro.
- HTML semántico.
- CSS moderno.
- JavaScript Vanilla.
- SVG.
- Sitio completamente estático.

Permitido:

- GSAP si aporta valor.
- Lucide para iconos auxiliares.
- Canvas para minijuegos si se justifica.
- Librerías pequeñas.

PROHIBIDO:

- React.
- Vue.
- Angular.
- Backend.
- Bases de datos.
- Autenticación.
- APIs externas.
- Servicios de pago.
- Mapas externos.
- Dependencias innecesarias.

Separar adecuadamente:

- Componentes Astro.
- Estilos.
- Lógica de personajes.
- Motor de eventos.
- Datos ficticios.
- Minijuegos.
- Recursos gráficos.
- Audio.

Utilizar nombres claros y código mantenible.

# 20. RENDIMIENTO Y ACCESIBILIDAD

Priorizar:

- Carga rápida.
- Recursos optimizados.
- Pocas dependencias.
- Animaciones eficientes.
- Lazy loading donde corresponda.
- Evitar cientos de partículas.
- Evitar operaciones innecesarias.
- Compatibilidad móvil.
- Contraste suficiente.
- Controles accesibles.
- prefers-reduced-motion.

No sacrificar rendimiento por efectos visuales innecesarios.

# 21. METODOLOGÍA DE TRABAJO

Antes de modificar el proyecto:

1. Inspecciona el repositorio.
2. Identifica la estructura actual.
3. Comprueba las dependencias.
4. Revisa las configuraciones de Astro.
5. Presenta brevemente la arquitectura propuesta.

Después, implementa el proyecto por etapas.

No te limites a generar una lista de tareas.

Debes escribir el código, crear los recursos gráficos, implementar las funcionalidades y verificar los resultados.

Prioriza la construcción de una experiencia funcional de principio a fin.

No dejes botones sin acción.

No utilices placeholders como solución definitiva.

No sustituyas personajes por emojis.

No simules que una funcionalidad funciona cuando solamente tiene una apariencia visual.

No elimines configuraciones existentes sin necesidad.

Si una herramienta no está disponible, resuelve el problema mediante una alternativa local y compatible.

No solicites al propietario que descargue manualmente sprites, prepare imágenes o complete tareas de diseño gráfico. Debes crear e integrar los recursos que puedas producir dentro de tu entorno de trabajo.

# 22. CRITERIOS DE ACEPTACIÓN

El resultado final debe cumplir:

- Identidad Pixel Art consistente.
- Santa reconocible inmediatamente.
- Personajes con personalidad.
- Central de operaciones explorable.
- Rastreador animado.
- Sistema de diálogos.
- Eventos aleatorios.
- Easter eggs.
- Incidentes.
- Al menos dos minijuegos funcionales.
- Expediente navideño.
- Coleccionables.
- Escena final.
- Audio opcional.
- Diseño responsive.
- Metadatos para WhatsApp.
- Generación estática.
- Sin servicios externos obligatorios.
- Compilación correcta.

# 23. LIBERTAD CREATIVA FINAL

Esta es una parte fundamental de tu trabajo.

No quiero que desarrolles únicamente lo que está escrito en este documento.

Quiero que pienses como un diseñador de videojuegos que está creando un pequeño universo navideño.

Si encuentras una oportunidad para introducir una interacción divertida, hazlo.

Si puedes añadir un personaje que mejore la historia, créalo.

Si puedes esconder una sorpresa que haga reír al visitante, impleméntala.

Si puedes convertir un elemento decorativo en algo interactivo, aprovéchalo.

Algunas ideas adicionales que puedes explorar:

- Un contador de galletas consumidas por los empleados.
- Una clasificación de los renos según su productividad.
- Una oficina de recursos humanos del Polo Norte.
- Un historial de multas de Rodolfo.
- Un sistema de vacaciones de los elfos.
- Una tienda secreta de artículos navideños.
- Una máquina expendedora de chocolate caliente.
- Un modo nocturno con auroras boreales.
- Un mensaje especial si alguien descubre todos los secretos.
- Una pantalla de créditos con todos los personajes.
- Un pequeño museo de fotografías pixel art de antiguas navidades.
- Un sistema de logros por explorar la página.

No es necesario implementar todas las ideas adicionales. Selecciona las que aporten valor y mantengan el proyecto ligero.

La experiencia debe ser divertida sin resultar infantil en exceso.

Debe tener encanto, personalidad, humor y una ejecución visual cuidada.

---

# INSTRUCCIÓN FINAL

No construyas una landing page.

No construyas un dashboard empresarial.

No construyas una plantilla navideña.

**CONSTRUYE SANTA.EXE: UN PEQUEÑO VIDEOJUEGO NAVIDEÑO DE 16 BITS CONVERTIDO EN UNA EXPERIENCIA WEB INTERACTIVA.**

Quiero que alguien abra el enlace desde un estado de WhatsApp, vea al elfo, descubra a Rodolfo haciendo alguna tontería, siga el trineo de Santa, juegue un rato, encuentre secretos y termine compartiendo la página con alguien más.

Ese es el verdadero objetivo del proyecto.

Toma decisiones creativas, implementa y verifica. No te detengas en la planificación.
