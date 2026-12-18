"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Radio,
  Sparkles,
  Activity,
  Sliders,
  FolderTree,
  Mic,
  Cpu,
  Layers,
  RefreshCw,
  Video,
  Bot,
  Palette,
  Usb,
  Music2,
  ArrowUpDown,
  Waves,
  ListMusic,
  Timer,
  Megaphone,
  Keyboard,
  QrCode
} from "lucide-react";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/animations";

export default function FeaturesGrid() {
  const coreFeatures = [
    {
      id: "fx-rack",
      title: "Rack de Efectos FX: 3 Slots por Deck",
      category: "PERFORMANCE CREATIVO",
      badge: "Modos Manual & Instant",
      accent: "from-acid-500/20 to-transparent",
      borderColor: "border-acid-500/30",
      tagColor: "text-acid-400 bg-acid-500/10 border-acid-500/20",
      description:
        "Procesamiento DSP de audio en tiempo real con 3 slots de efectos independientes por cada deck. Modula parámetros continuos con el potenciómetro Dry/Wet en modo Manual o dispara efectos rítmicos al compás en modo Instantáneo para drops y cortes en vivo.",
      points: [
        "Cadena dual de 3 procesadores de efectos por canal con medidor Dry/Wet",
        "Modo Instantáneo para disparar builds, barridos y filtros al compás",
        "Algoritmos de baja latencia ejecutados en punto flotante nativo en C++20",
      ],
      icon: Sliders,
    },
    {
      id: "sampler-pads",
      title: "Sampler: One-Shot & Loops Sincronizados",
      category: "PERFORMANCE CREATIVO",
      badge: "8 Pads · Sync por Bandeja",
      accent: "from-purple-500/20 to-transparent",
      borderColor: "border-purple-500/30",
      tagColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      description:
        "Dispará samples una vez o repetilos al compás de la pista. Los pads 1–4 siguen el beat grid de Deck 1 y los pads 5–8 el de Deck 2. Cargá WAV, MP3 o FLAC con un clic o arrastrando desde la biblioteca.",
      points: [
        "Primer golpe cuantizado al beat y repetición cada 1/2, 1, 2 o 4 beats por pad",
        "Los loops siguen el tempo de su bandeja cuando cambia el pitch",
        "Clic derecho para activar Loop sincronizado; STOP detiene todos los samples",
      ],
      icon: Layers,
    },
    {
      id: "unified-library",
      title: "Biblioteca 4-en-1: Local, USB, SoundCloud & YouTube",
      category: "BIBLIOTECA & FUENTES",
      badge: "Streaming & Offline",
      accent: "from-orangeDeck-500/20 to-transparent",
      borderColor: "border-orangeDeck-500/30",
      tagColor: "text-orangeDeck-400 bg-orangeDeck-500/10 border-orangeDeck-500/20",
      description:
        "Unifica todas tus fuentes musicales en un solo panel lateral. Explora tu colección en disco, conecta memorias USB con detección automática, busca millones de canciones en SoundCloud con carátulas y BPM, o reproduce video en directo con YouTube.",
      points: [
        "Navegación nativa de pendrives USB con árbol de carpetas y carga directa sin copiar",
        "SoundCloud integrado: buscador por artista/título con carátulas HD y BPM analizado",
        "Descarga de YouTube con guardado instantáneo en Biblioteca → Descargas para pinchar sin conexión",
      ],
      icon: FolderTree,
    },
    {
      id: "automix-queue",
      title: "AutoMix No Invasivo & Cola Interactiva Drag & Drop",
      category: "INTELIGENCIA DE AUDIO",
      badge: "Transición Inteligente",
      accent: "from-cyanDeck-500/20 to-transparent",
      borderColor: "border-cyanDeck-500/30",
      tagColor: "text-cyanDeck-400 bg-cyanDeck-500/10 border-cyanDeck-500/20",
      description:
        "Diseñado para sesiones donde la música nunca puede detenerse. No corta la canción actual: precarga automáticamente en la bandeja libre y realiza la transición suave con modulación de crossfader y rampa de tempo (TempoBlend) en los últimos 15 segundos.",
      points: [
        "Cola interactiva con scroll ilimitado y reordenamiento de temas arrastrando y soltando",
        "Etiquetas dinámicas ON AIR y NEXT con botón de borrado individual de pistas (×)",
        "Filtro inteligente de samples: ignora pistas de menos de 60 segundos para evitar jingles",
      ],
      icon: Sparkles,
    },
    {
      id: "hardware-ready",
      title: "Hardware Ready: Controladoras DJ USB & Audio 4-Ch",
      category: "HARDWARE DE CABINA",
      badge: "Plug & Play USB",
      accent: "from-emerald-500/20 to-transparent",
      borderColor: "border-emerald-500/30",
      tagColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      description:
        "Conecta tu controlador físico por cable USB y toma el control de los jog wheels, pitch faders y pads. Perfiles por controladora (Pioneer DDJ, Denon MC, genérica) que se autodetectan por nombre y aplican sus mapeos de fábrica, con detección de conflictos y monitor de actividad MIDI en vivo.",
      points: [
        "Selector de perfil con badge Detectado / Manual y mapeos por defecto por familia",
        "Contador de conflictos ⚠ y diálogo Reemplazar / Cancelar al aprender un control ocupado",
        "Enrutamiento estéreo independiente: Canales 1-2 a Master y Canales 3-4 a Auriculares",
      ],
      icon: Cpu,
    },
    {
      id: "ai-smart-match",
      title: "AI Smart Match: Recomendaciones Multi-Proveedor",
      category: "INTELIGENCIA DE SESIÓN",
      badge: "Gemini / Claude / GPT / DeepSeek",
      accent: "from-acid-500/20 to-transparent",
      borderColor: "border-acid-500/30",
      tagColor: "text-acid-400 bg-acid-500/10 border-acid-500/20",
      description:
        "Asistente nativo en C++ que analiza en tiempo real la pista activa en Deck 1, Deck 2, YouTube o SoundCloud. Genera transiciones armónicas en la rueda Camelot, lectura de energía de pista y sugerencias de género cruzando tu biblioteca local.",
      points: [
        "Soporte nativo para Gemini 2.5 Flash, Claude 3.5 Haiku, GPT-4o-mini, DeepSeek y OpenRouter",
        "Resolución híbrida inmediata: detecta y carga pistas locales con 1 clic a Deck A/B",
        "Fallback determinístico sin conexión ni API: garantizado incluso sin acceso a internet",
      ],
      icon: Bot,
    },
    {
      id: "in-app-updater",
      title: "Aviso de Actualizaciones In-App contra GitHub Releases",
      category: "SISTEMA & ACTUALIZACIONES",
      badge: "Sin Interrumpir tu Mezcla",
      accent: "from-amber-500/20 to-transparent",
      borderColor: "border-amber-500/30",
      tagColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      description:
        "Cuando hay una versión nueva en GitHub Releases, DiscNativePro muestra una tarjeta discreta en la esquina inferior derecha con Descargar, Recordar más tarde y el progreso de la descarga. No pausa la reproducción, no bloquea la sesión y cerrarla no cancela una descarga en curso.",
      points: [
        "Pestaña 'Versión' en Ajustes para consultar changelogs completos y notas de lanzamiento",
        "Descarga directa del nuevo instalador con barra de progreso integrada dentro de la app",
        "Ejecución asistida del instalador en Windows (Setup.exe) o descompresión en macOS/Linux",
      ],
      icon: RefreshCw,
    },
    {
      id: "waveform-themes",
      title: "Precision Waves: Modo Ondas",
      category: "INTERFAZ & VISUALIZACIÓN",
      badge: "Beatmatch Visual",
      accent: "from-pink-500/20 to-transparent",
      borderColor: "border-pink-500/30",
      tagColor: "text-pink-400 bg-pink-500/10 border-pink-500/20",
      description:
        "Alterná entre la consola clásica y Modo Ondas desde el selector de la barra superior. Dos ondas panorámicas apiladas muestran el beat grid real de cada pista, con los decks y el mixer debajo para hacer beatmatch a mano.",
      points: [
        "Zoom compartido con la rueda del mouse y arrastre relativo sin saltos al hacer clic",
        "Downbeats, compás.beat, loop activo e indicador de fase entre bandejas",
        "Colores por banda y presets RGB Multicolor, Azul Neón y Plata Monocromático",
      ],
      icon: Palette,
    },
    {
      id: "lossless-recorder",
      title: "Grabación en Directo Lossless (WAV de 24 Bits)",
      category: "PRODUCCIÓN Y SETS",
      badge: "Sin Pérdida",
      accent: "from-emerald-500/20 to-transparent",
      borderColor: "border-emerald-500/30",
      tagColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      description:
        "Captura tus sesiones en directo directamente desde la salida Master a un archivo WAV sin compresión. La arquitectura asíncrona de grabación escribe en disco en un hilo secundario para evitar interrupciones o microcortes de audio en la sala.",
      points: [
        "Grabación Master directa a WAV de 24 bits / 44.1 o 48 kHz",
        "Cero impacto en el buffer de reproducción en vivo ni en la latencia del escenario",
        "Medidor de tiempo transcurrido y estado visual en la barra superior",
      ],
      icon: Mic,
    },
    {
      id: "key-shift",
      title: "Key Shift: Transposición ±6 Semitonos",
      category: "PERFORMANCE CREATIVO",
      badge: "Mezcla Armónica",
      accent: "from-purple-500/20 to-transparent",
      borderColor: "border-purple-500/30",
      tagColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      description:
        "Cambiá el tono de una pista en ±6 semitonos sin tocar el tempo. Con Key Lock activado, el motor desplaza la tonalidad manteniendo el BPM intacto — perfecto para mezclas armónicas en la rueda Camelot o para ajustar canciones que no tienen versión compatible.",
      points: [
        "Rango de ±6 semitonos con indicador ámbar cuando el desplazamiento está activo",
        "Key Lock ON: cambia la tonalidad con calidad de estudio; OFF: resampleo clásico",
        "Click en el valor para resetear al instante y mapping MIDI dedicado (up/down/reset)",
      ],
      icon: ArrowUpDown,
    },
    {
      id: "fx-beat-sync",
      title: "FX Sincronizados al Beat: Echo & Gate Rítmicos",
      category: "PERFORMANCE CREATIVO",
      badge: "1/4 · 1/2 · 3/4 · 2/1",
      accent: "from-acid-500/20 to-transparent",
      borderColor: "border-acid-500/30",
      tagColor: "text-acid-400 bg-acid-500/10 border-acid-500/20",
      description:
        "El Echo y el Gate se sincronizan solos con el beat real del deck: elegí la división musical (1/4, 1/2, 3/4, 2/1) y el efecto queda anclado a la grilla de la pista, sin calibrar tiempos a mano ni quedar desfasado cuando el pitch cambia.",
      points: [
        "Delay del Echo = división musical × beat, con selector nominado en el botón PARAM",
        "Gate anclado al downbeat de la pista para builds rítmicos que siempre caen a tiempo",
        "Anclaje por fase real del deck: el efecto sigue al tempo aunque muevas el pitch",
      ],
      icon: Waves,
    },
    {
      id: "playlists",
      title: "Playlists con Drag & Drop y Árbol de Carpetas",
      category: "BIBLIOTECA & FUENTES",
      badge: "Guardado Local",
      accent: "from-cyanDeck-500/20 to-transparent",
      borderColor: "border-cyanDeck-500/30",
      tagColor: "text-cyanDeck-400 bg-cyanDeck-500/10 border-cyanDeck-500/20",
      description:
        "Organizá tus sets en playlists persistentes con reordenamiento arrastrando y soltando, tanto dentro de la lista como hacia el árbol de carpetas. Las playlists viven en tu disco como JSON portable y se cargan con la biblioteca al iniciar la app.",
      points: [
        "Reordenamiento drag & drop completo: dentro de la lista y hacia el árbol de carpetas",
        "Menú contextual para agregar, quitar y administrar pistas de cada playlist",
        "Persistencia local en JSON: tus sets sobreviven reinstalaciones y se comparten entre máquinas",
      ],
      icon: ListMusic,
    },
    {
      id: "beat-grid-editor",
      title: "Editor de Beat Grid Visual",
      category: "PREPARACIÓN DE PISTAS",
      badge: "Cuantización Exacta",
      accent: "from-orangeDeck-500/20 to-transparent",
      borderColor: "border-orangeDeck-500/30",
      tagColor: "text-orangeDeck-400 bg-orangeDeck-500/10 border-orangeDeck-500/20",
      description:
        "Corregí la grilla de beats sin cargar la pista a una bandeja: clic derecho en la biblioteca → Editar BPM / beat grid, ajustá BPM y offset sobre la forma de onda y audicioná el resultado por el canal de preview. La corrección se guarda por pista y los hotcues se cuantizan al beat más cercano automáticamente.",
      points: [
        "Clic derecho → editar grid al instante, con botón PLAY de audición por preview",
        "Hotcues cuantizados al beatgrid: nunca más un cue fuera de compás",
        "Magic Cues: preset automático de 8 cues desde la estructura de la pista y Phrase Loop/Jump (SEC/JMP) para saltar entre secciones",
        "Grilla persistente por pista: la corrección se recarga automáticamente con el tema",
      ],
      icon: Timer,
    },
    {
      id: "mic-talkover",
      title: "Micrófono + Talkover con Auto-Ducking",
      category: "VOZ & BROADCAST",
      badge: "Auto-Duck",
      accent: "from-pink-500/20 to-transparent",
      borderColor: "border-pink-500/30",
      tagColor: "text-pink-400 bg-pink-500/10 border-pink-500/20",
      description:
        "Anunciá, presentá y hablá sobre la mezcla con un canal de micrófono dedicado. El talkover automático baja la música cuando hablás y la sube al soltar, con margen dinámico y limitador master para que tu voz nunca sature la sala.",
      points: [
        "Auto-ducking inteligente: la mezcla baja suave mientras el micrófono detecta tu voz",
        "Controles completos del canal en Ajustes → Sonido (ganancia, ducking y margen)",
        "Limitador master brickwall con medidor LUFS para voz y música sin clipping",
      ],
      icon: Megaphone,
    },
    {
      id: "midi-mapping-import",
      title: "Importá tus Mappings: VirtualDJ & Mixxx",
      category: "HARDWARE DE CABINA",
      badge: "Migración Fácil",
      accent: "from-emerald-500/20 to-transparent",
      borderColor: "border-emerald-500/30",
      tagColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      description:
        "¿Venís de otro software? Importá la configuración de tu controladora sin configurar nada de cero: DiscNativePro traduce los archivos definition + mapper de VirtualDJ y los presets de comunidad de Mixxx a sus propios bindings, con reporte de lo importado.",
      points: [
        "Importador nativo de VirtualDJ: parsea definition + mapper XML y traduce las acciones",
        "Catálogo de presets Mixxx con ~70 controladoras reconocidas y descarga desde la app",
        "Detección de dispositivo por nombre + LED feedback y hotplug MIDI en vivo",
      ],
      icon: Keyboard,
    },
    {
      id: "qr-codedj-requests",
      title: "Pedidos del Público: QRCodeDj",
      category: "INTERACCIÓN CON EL PÚBLICO",
      badge: "Automatizado",
      accent: "from-cyanDeck-500/20 to-transparent",
      borderColor: "border-cyanDeck-500/30",
      tagColor: "text-cyanDeck-400 bg-cyanDeck-500/10 border-cyanDeck-500/20",
      description:
        "Tus invitados piden canciones desde la web de QRCodeDj y la app se encarga sola: reclama el pedido, busca el tema en YouTube, descarga el audio y lo deja en Biblioteca → Descargas, en la playlist 'Pedidos QRCodeDj' y en la cola de Automix. Solo se procesan pedidos de eventos activos.",
      points: [
        "Reclamo automático con cada estado reportado de vuelta a la web del evento",
        "Notificación flotante 'Descargando N %' y panel 'Últimos pedidos' con historial",
        "Configuración en Ajustes → QRCodeDj, con el token del evento guardado en el llavero del sistema",
      ],
      icon: QrCode,
    },
    {
      id: "ui-usability",
      title: "Interfaz Unificada: Tipografía, Idioma & Buscador",
      category: "INTERFAZ & USABILIDAD",
      badge: "ES / EN en Caliente",
      accent: "from-purple-500/20 to-transparent",
      borderColor: "border-purple-500/30",
      tagColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      description:
        "La misma identidad visual en macOS, Windows y Linux: tipografía Sora + JetBrains Mono embebida en el binario, sin depender de las fuentes del sistema. Cambiá el idioma español / inglés en caliente y encontrá cualquier opción con el buscador de Ajustes.",
      points: [
        "Tooltips bilingües en los controles, actualizados al cambiar de idioma sin reiniciar",
        "Buscador de Ajustes con salto a la pestaña y resaltado de la opción encontrada",
        "Marquesina para títulos y artistas largos en los decks",
      ],
      icon: Palette,
    },
    {
      id: "magic-cues-v2",
      title: "Magic Cues v2: 8 Cues por Sección",
      category: "PREPARACIÓN DE SETS",
      badge: "Ajuste al Compás",
      accent: "from-acid-500/20 to-transparent",
      borderColor: "border-acid-500/30",
      tagColor: "text-acid-400 bg-acid-500/10 border-acid-500/20",
      description:
        "Un solo botón analiza la estructura del tema y reparte los 8 pads de hot cue del deck: intro, primer vocal, buildup hacia el drop, coro, puente, outro y punto de mix out. Cada cue cae sobre el compás más cercano usando el BPM detectado.",
      points: [
        "Orden fijo de pads: Intro, primer vocal, Buildup→Drop, Drop→Coro, Puente, Outro, Mix Out y últimas 8 barras",
        "Cues repetidos descartados, y la intro en 0:00 deja el pad libre en vez de un cue invisible",
        "Se activa por deck con el botón MAG y se configura en Ajustes → General",
      ],
      icon: Sparkles,
    },
    {
      id: "sync-continuo",
      title: "SYNC Continuo con Indicador",
      category: "MEZCLA & SINCRONÍA",
      badge: "Enganche Visible",
      accent: "from-cyanDeck-500/20 to-transparent",
      borderColor: "border-cyanDeck-500/30",
      tagColor: "text-cyanDeck-400 bg-cyanDeck-500/10 border-cyanDeck-500/20",
      description:
        "El enganche de tempo ya no es un instante invisible: la bandeja esclava queda pintada en azul mientras siga sincronizada con la otra, y el botón avisa en ámbar cuando el sync no se puede aplicar.",
      points: [
        "Indicador permanente en la bandeja esclava; la master es la referencia y no se pinta enganchada",
        "Se suelta con el propio botón, al cargar otra pista, al tocar el fader de pitch o con TEMPO BLEND",
        "Ámbar de 0,8 s solo cuando el sync no es aplicable: otra bandeja sin cargar o BPM inválido",
      ],
      icon: RefreshCw,
    },
  ];

  return (
    <section id="features" className="py-24 sm:py-32 bg-obsidian-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/5 text-zinc-300 border border-white/10 mb-4">
            <Layers className="w-3.5 h-3.5 text-acid-400" />
            ARQUITECTURA & CARACTERÍSTICAS
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Diseñado Para El Escenario, <br />
            <span className="text-acid-500">Compilado Para El Rendimiento</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            Cada módulo de DiscNativePro fue desarrollado en C++ nativo utilizando el framework de audio profesional JUCE 8. Sin intermediarios, sin scripts lentos y con acceso directo a tu hardware de sonido.
          </motion.p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {coreFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                id={feat.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`bg-obsidian-900 border ${feat.borderColor} rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:bg-obsidian-850 transition-colors duration-300 group hover:shadow-2xl hover:shadow-black/60 relative overflow-hidden`}
              >
                {/* Glow accent */}
                <div
                  className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${feat.accent} rounded-full blur-2xl pointer-events-none opacity-40 group-hover:opacity-75 transition-opacity`}
                />

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-zinc-500">
                      {feat.category}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${feat.tagColor}`}
                    >
                      {feat.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-obsidian-950 border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/20 transition-colors">
                    <Icon className="w-6 h-6 text-white group-hover:text-acid-400 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-black uppercase text-white mb-3 tracking-tight">
                    {feat.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                {/* Points list */}
                <ul className="space-y-2.5 pt-4 border-t border-white/5 text-xs text-zinc-300 font-mono">
                  {feat.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="text-acid-500 font-bold shrink-0">&gt;</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
