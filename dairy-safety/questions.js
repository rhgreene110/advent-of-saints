/* Calendar type definition: December 2026 Dairy Farm Safety Calendar (served at /dairy-safety/).
   Bilingual content (English + Español); behavior lives in dairy-safety/app.js and shared/. */
(function (g) {
  g.CALENDAR_TYPES = g.CALENDAR_TYPES || {};
  g.CALENDAR_TYPES["dairy-safety"] = {
 "id": "dairy-safety",
 "year": 2026,
 "month": 12,
 "days": 31,
 "tiers": [
  {
   "id": "easy",
   "from": 1,
   "to": 10,
   "label": {
    "en": "Core Hazards",
    "es": "Riesgos esenciales"
   },
   "short": {
    "en": "Core",
    "es": "Esencial"
   }
  },
  {
   "id": "medium",
   "from": 11,
   "to": 20,
   "label": {
    "en": "Operational Scenarios",
    "es": "Escenarios operativos"
   },
   "short": {
    "en": "Operational",
    "es": "Operativo"
   }
  },
  {
   "id": "hard",
   "from": 21,
   "to": 31,
   "label": {
    "en": "Emergency & Complex Decisions",
    "es": "Emergencias y decisiones complejas"
   },
   "short": {
    "en": "Emergency",
    "es": "Emergencia"
   }
  }
 ],
 "greetings": {
  "en": [
   "Hi {to}! I found a free December calendar with one dairy farm safety question a day. Can you beat me on the emergency ones? — {from}",
   "{to}, one short farm safety scenario each day this month. Worth a minute with the crew. — {from}",
   "Merry December, {to}! Here is a farm safety calendar I thought you and your family would find useful. — {from}",
   "{to}, I got Day 1 wrong. Try the slurry gas question and tell me your answer. — {from}"
  ],
  "es": [
   "¡Hola, {to}! Encontré un calendario gratuito de diciembre con una pregunta de seguridad en la granja lechera cada día. ¿Me ganas en las de emergencia? — {from}",
   "{to}, un escenario corto de seguridad agrícola cada día de este mes. Vale la pena un minuto con el equipo. — {from}",
   "¡Feliz diciembre, {to}! Te comparto un calendario de seguridad agrícola que creo que les será útil a ti y a tu familia. — {from}",
   "{to}, fallé el día 1. Prueba la pregunta de los gases del estiércol y dime tu respuesta. — {from}"
  ]
 },
 "questions": [
  {
   "d": 1,
   "t": "Slurry Agitation Gases",
   "q": "Agitating stored dairy slurry in a confined reception pit suddenly releases trapped gases. Which set of gases poses the primary acute inhalation and explosion hazard during agitation?",
   "o": [
    "Chlorine gas, phosgene, hydrogen chloride, and ammonia",
    "Nitrogen dioxide, sulfur dioxide, ozone, and carbon monoxide",
    "Argon, nitrous oxide, sulfur hexafluoride, and methane",
    "Hydrogen sulfide, methane, ammonia, and carbon dioxide"
   ],
   "c": 3,
   "h": "Think about the toxic, flammable, and asphyxiating gases produced as organic waste breaks down and gets stirred up.",
   "e": "Decomposing manure produces hydrogen sulfide (toxic, can drop a worker in one or two breaths), methane (flammable and explosive), ammonia (irritant) and carbon dioxide (displaces oxygen). Agitation releases them in sudden bursts. Keep people and animals out of the building, run maximum ventilation, remove ignition sources, and never enter a pit.",
   "es": {
    "t": "Gases al agitar el estiércol",
    "q": "Al agitar estiércol líquido almacenado en una fosa de recepción cerrada, se liberan de golpe gases atrapados. ¿Qué grupo de gases representa el principal riesgo agudo de inhalación y de explosión durante la agitación?",
    "o": [
     "Cloro gaseoso, fosgeno, cloruro de hidrógeno y amoníaco",
     "Dióxido de nitrógeno, dióxido de azufre, ozono y monóxido de carbono",
     "Argón, óxido nitroso, hexafluoruro de azufre y metano",
     "Sulfuro de hidrógeno, metano, amoníaco y dióxido de carbono"
    ],
    "h": "Piensa en los gases tóxicos, inflamables y asfixiantes que se forman cuando los desechos orgánicos se descomponen y se remueven.",
    "e": "El estiércol en descomposición produce sulfuro de hidrógeno (tóxico; puede derribar a una persona en una o dos respiraciones), metano (inflamable y explosivo), amoníaco (irritante) y dióxido de carbono (desplaza el oxígeno). La agitación los libera de golpe. Saca a personas y animales del edificio, ventila al máximo, elimina las fuentes de ignición y nunca entres a una fosa."
   }
  },
  {
   "d": 2,
   "t": "Silo Gas",
   "q": "A worker needs to enter a newly filled upright forage silo three days after chopping corn silage to level the surface. What is the primary acute hazard, and what is the required precaution before entry?",
   "o": [
    "Carbon monoxide buildup near the roof; leave the top hatch open for 5 minutes before climbing in.",
    "Nitrogen dioxide (silo gas) pooling at the silage surface; ventilate with the silo blower for at least 15–30 minutes, test the air, and use a self-contained breathing apparatus (SCBA) if entry is unavoidable.",
    "Oxygen enrichment from fermenting corn; wear spark-proof boots and avoid metal tools.",
    "Ammonia vapor rising to the top of the chute; wear a standard N95 dust mask while leveling."
   ],
   "c": 1,
   "h": "Think about the heavy, yellowish-brown gas formed during the first few days of silage fermentation, where it settles inside the silo, and why a standard dust mask won't stop it.",
   "e": "Fermenting forage makes nitrogen dioxide (NO₂), peaking in the first 48–72 hours. It is heavier than air, so it settles on the silage and flows down the chute. Dust masks do not filter gas. Stay out during peak fermentation whenever possible, ventilate, test the air, and never enter without safe air or SCBA. Fermentation uses up oxygen; it does not add it.",
   "es": {
    "t": "Gas de silo",
    "q": "Un trabajador necesita entrar a un silo vertical recién llenado, tres días después de picar el ensilaje de maíz, para nivelar la superficie. ¿Cuál es el principal riesgo agudo y qué precaución se requiere antes de entrar?",
    "o": [
     "Acumulación de monóxido de carbono cerca del techo; dejar la escotilla superior abierta 5 minutos antes de entrar.",
     "Dióxido de nitrógeno (gas de silo) acumulado sobre la superficie del ensilaje; ventilar con el soplador del silo durante al menos 15–30 minutos, medir el aire y usar un equipo de respiración autónomo (SCBA) si la entrada es inevitable.",
     "Enriquecimiento de oxígeno por la fermentación del maíz; usar botas antichispas y evitar herramientas metálicas.",
     "Vapor de amoníaco que sube a la parte alta del ducto; usar una mascarilla N95 común mientras se nivela."
    ],
    "h": "Piensa en el gas pesado, de color amarillo pardo, que se forma en los primeros días de fermentación del ensilaje, en dónde se asienta dentro del silo y por qué una mascarilla contra polvo no lo detiene.",
    "e": "El forraje en fermentación produce dióxido de nitrógeno (NO₂), con un pico en las primeras 48–72 horas. Es más pesado que el aire, así que se asienta sobre el ensilaje y baja por el ducto. Las mascarillas contra polvo no filtran gases. Mantente fuera durante el pico de fermentación siempre que puedas, ventila, mide el aire y nunca entres sin aire seguro o SCBA. La fermentación consume oxígeno; no lo aumenta."
   }
  },
  {
   "d": 3,
   "t": "PTO Shaft",
   "q": "A mixer's PTO driveline shield is cracked and missing, and the operator wants to run it for “just a quick job” while wearing a loose jacket with dangling drawstrings. What is the main hazard and the correct action?",
   "o": [
    "A spinning shaft can snag clothing or hair and wind a body in within seconds; shut off the tractor, remove the key, replace the shield, and wear fitted clothing before running it.",
    "Only the heat from the shaft; wear gloves and keep going.",
    "It is only dangerous above 1,000 rpm; at 540 rpm you can safely step over it.",
    "It is only dangerous while the tractor is moving; a stationary PTO can be stepped across."
   ],
   "c": 0,
   "h": "A PTO turns 540 rpm, about nine turns every second. Think about what a loose sleeve does at that speed.",
   "e": "An unshielded PTO shaft can wrap clothing or hair faster than you can react, and entanglements cause amputations and deaths. Keep every shield in place, never step over a turning shaft, and wear snug clothing with long hair tied back. Shut down and remove the key to repair a shield.",
   "es": {
    "t": "Eje de la toma de fuerza",
    "q": "A la transmisión de la toma de fuerza (TDF) de una mezcladora le falta la protección, que está rota, y el operador quiere usarla para “un trabajo rápido” con una chaqueta suelta y cordones colgando. ¿Cuál es el riesgo principal y la acción correcta?",
    "o": [
     "Un eje que gira puede enganchar la ropa o el cabello y enrollar el cuerpo en segundos; apaga el tractor, quita la llave, reemplaza la protección y usa ropa ajustada antes de operarla.",
     "Solo el calor del eje; usa guantes y sigue trabajando.",
     "Solo es peligroso por encima de 1,000 rpm; a 540 rpm puedes pasar por encima sin riesgo.",
     "Solo es peligroso cuando el tractor está en movimiento; si el tractor está detenido, se puede pasar por encima del eje."
    ],
    "h": "Una TDF gira a 540 rpm, unas nueve vueltas por segundo. Piensa en lo que le pasa a una manga suelta a esa velocidad.",
    "e": "Un eje de TDF sin protección puede enrollar ropa o cabello más rápido de lo que puedes reaccionar, y los atrapamientos causan amputaciones y muertes. Mantén todas las protecciones en su lugar, nunca pases por encima de un eje que gira y usa ropa ajustada con el cabello largo recogido. Para reparar una protección, apaga el tractor y quita la llave."
   }
  },
  {
   "d": 4,
   "t": "ROPS + Seatbelt",
   "q": "Why should you always wear the seatbelt on a tractor that has a rollover protective structure (ROPS)?",
   "o": [
    "The belt is only needed to keep you from bouncing on rough ground.",
    "A ROPS protects you the same with or without the belt, so the belt is optional.",
    "The ROPS only protects you inside its protective zone; the belt keeps you in the seat so you are not thrown out and crushed by the tractor or frame during a rollover.",
    "The belt lets you steer better on slopes by holding you upright."
   ],
   "c": 2,
   "h": "A roll bar leaves a safe zone, but only if you stay inside it.",
   "e": "A rollover can happen in under a second. Without a belt you can be thrown out and crushed by the tractor or the ROPS. Always buckle up with a ROPS (and fold-down ROPS raised and locked). Never wear the seatbelt on a tractor that has no ROPS, because you would be trapped under it.",
   "es": {
    "t": "ROPS y cinturón",
    "q": "¿Por qué siempre debes usar el cinturón de seguridad en un tractor que tiene estructura de protección contra vuelcos (ROPS)?",
    "o": [
     "El cinturón solo sirve para no rebotar en terreno irregular.",
     "La ROPS protege igual con o sin cinturón, así que el cinturón es opcional.",
     "La ROPS solo te protege dentro de su zona de protección; el cinturón te mantiene en el asiento para que no salgas despedido y quedes aplastado por el tractor o la estructura durante un vuelco.",
     "El cinturón te ayuda a manejar mejor en pendientes porque te mantiene derecho."
    ],
    "h": "Una barra antivuelco deja una zona segura, pero solo si te quedas dentro de ella.",
    "e": "Un vuelco puede ocurrir en menos de un segundo. Sin cinturón puedes salir despedido y quedar aplastado por el tractor o por la ROPS. Abróchate siempre el cinturón si hay ROPS (y si es plegable, que esté levantada y asegurada). Nunca uses el cinturón en un tractor sin ROPS, porque quedarías atrapado debajo."
   }
  },
  {
   "d": 5,
   "t": "Acid + Chlorine Mix",
   "q": "After a chlorinated alkaline pipeline wash, a worker wants to save time by pouring acid cleaner into the same wash vat where chlorinated detergent residue is still present. What is the danger?",
   "o": [
    "Only excess foam; there is no health risk.",
    "It only weakens the cleaning power of both products.",
    "It produces harmless water vapor and salt.",
    "Mixing acid with a chlorinated (hypochlorite) cleaner releases toxic chlorine gas that burns the eyes and lungs; never mix them, rinse thoroughly between steps, and follow the label sequence with good ventilation."
   ],
   "c": 3,
   "h": "A pool-cleaner smell that makes you cough hard is a warning sign of one chemical reaction.",
   "e": "Acid plus hypochlorite gives off chlorine gas, which can injure the lungs within minutes. Keep products in their original labeled containers, read the label and safety data sheet, flush the system between chemicals, and ventilate the milk house. Never combine cleaners to “save a step.”",
   "es": {
    "t": "Mezcla de ácido y cloro",
    "q": "Después de lavar la tubería con detergente alcalino clorado, un trabajador quiere ahorrar tiempo vertiendo limpiador ácido en la misma tina de lavado donde todavía quedan restos del detergente clorado. ¿Cuál es el peligro?",
    "o": [
     "Solo exceso de espuma; no hay riesgo para la salud.",
     "Solo reduce el poder de limpieza de ambos productos.",
     "Produce vapor de agua y sal inofensivos.",
     "Mezclar ácido con un limpiador clorado (hipoclorito) libera cloro gaseoso tóxico que quema los ojos y los pulmones; nunca los mezcles, enjuaga bien entre pasos y sigue el orden de la etiqueta con buena ventilación."
    ],
    "h": "Un olor a cloro de alberca que te hace toser fuerte es la señal de advertencia de una reacción química.",
    "e": "El ácido más el hipoclorito liberan cloro gaseoso, que puede dañar los pulmones en minutos. Guarda los productos en sus envases originales etiquetados, lee la etiqueta y la hoja de datos de seguridad (SDS), enjuaga el sistema entre químicos y ventila la sala de leche. Nunca combines limpiadores para “ahorrar un paso”."
   }
  },
  {
   "d": 6,
   "t": "Blind Spot and Kick Zone",
   "q": "You must pass behind a cow in a stall. Which approach is safest?",
   "o": [
    "Walk up quickly from directly behind so she does not have time to react.",
    "Announce yourself, approach at an angle inside her field of vision, and keep a hand on her hip as you move close, not at kicking distance.",
    "Stop one step directly behind her and wait until she moves.",
    "Wave your arms and shout to make her move away first."
   ],
   "c": 1,
   "h": "A cow can’t see directly behind her, and a kick lands hardest at a distance.",
   "e": "Cows have a blind spot directly behind them and kick when startled. A kick at close range, with your hand on her hip so she feels where you are, has far less force than one at a step or two away. Speak calmly, avoid sudden moves, and leave an escape route.",
   "es": {
    "t": "Punto ciego y zona de patada",
    "q": "Debes pasar por detrás de una vaca en su cubículo. ¿Cuál es la forma más segura?",
    "o": [
     "Acercarte rápido por detrás para que no tenga tiempo de reaccionar.",
     "Avisar con la voz, acercarte en ángulo dentro de su campo de visión y mantener una mano en su cadera al pasar cerca, no a distancia de patada.",
     "Detenerte a un paso justo detrás de ella y esperar a que se mueva.",
     "Agitar los brazos y gritar para que se aparte primero."
    ],
    "h": "Una vaca no ve justo detrás de ella, y una patada golpea con más fuerza a cierta distancia.",
    "e": "Las vacas tienen un punto ciego justo detrás y patean cuando se asustan. Una patada de cerca, con tu mano en su cadera para que sienta dónde estás, tiene mucha menos fuerza que una a uno o dos pasos. Habla con calma, evita movimientos bruscos y deja una ruta de escape."
   }
  },
  {
   "d": 7,
   "t": "Bull Handling",
   "q": "Which is the safest rule for working around a dairy bull, even a “gentle” one?",
   "o": [
    "Never trust a bull: don’t turn your back, don’t work alone, keep a barrier or escape route, and use a bull pole or restraint when handling.",
    "A hand-raised bull is safe once he knows you.",
    "If he charges, run in a straight line across the pen.",
    "Look him in the eye to show you are in charge."
   ],
   "c": 0,
   "h": "Dairy bulls account for a large share of animal-related deaths. Temperament can change in a second.",
   "e": "Dairy bulls are unpredictable and powerful regardless of how they were raised. Always keep a fence or gate between you and the bull, never turn your back, work with a partner, and have a planned exit. Do not use a bull as a pet and do not stare him down.",
   "es": {
    "t": "Manejo del toro",
    "q": "¿Cuál es la regla más segura para trabajar cerca de un toro lechero, incluso uno “manso”?",
    "o": [
     "Nunca confíes en un toro: no le des la espalda, no trabajes solo, mantén una barrera o ruta de escape y usa una vara para toros o un sistema de sujeción al manejarlo.",
     "Un toro criado a mano es seguro una vez que te conoce.",
     "Si embiste, corre en línea recta a través del corral.",
     "Míralo a los ojos para demostrar que tú mandas."
    ],
    "h": "Los toros lecheros causan una gran parte de las muertes relacionadas con animales. Su temperamento puede cambiar en un segundo.",
    "e": "Los toros lecheros son impredecibles y muy fuertes, sin importar cómo se criaron. Mantén siempre una cerca o puerta entre tú y el toro, nunca le des la espalda, trabaja con un compañero y planea una salida. No trates a un toro como mascota y no lo desafíes con la mirada."
   }
  },
  {
   "d": 8,
   "t": "Lockout / Tagout",
   "q": "A barn alley scraper jams, and a worker wants to free it by hand after flipping the wall switch off. What must happen first?",
   "o": [
    "Leave the switch off and ask a coworker to watch it.",
    "Turn the machine on briefly in reverse to loosen the jam.",
    "Lock and tag the power source with your own lock, release or block stored energy, then try the start switch to verify the machine will not move before you reach in.",
    "Reduce the speed to its slowest setting and reach in carefully."
   ],
   "c": 2,
   "h": "A switch that is only “off” can be turned on again by someone else. Think about who holds the key.",
   "e": "Lockout/tagout means the person doing the work controls the power. Use your own lock and tag, release stored energy (springs, tension, hydraulics), and verify with a test start. A coworker who doesn’t know you’re in the machine can restart it in seconds.",
   "es": {
    "t": "Bloqueo y etiquetado",
    "q": "El raspador del pasillo del establo se atasca y un trabajador quiere liberarlo a mano después de apagar el interruptor de la pared. ¿Qué debe hacerse primero?",
    "o": [
     "Dejar el interruptor apagado y pedirle a un compañero que lo vigile.",
     "Encender la máquina un momento en reversa para aflojar el atasco.",
     "Bloquear y etiquetar la fuente de energía con tu propio candado, liberar o bloquear la energía almacenada y luego probar el arranque para verificar que la máquina no se mueva antes de meter la mano.",
     "Bajar la velocidad al mínimo y meter la mano con cuidado."
    ],
    "h": "Un interruptor que solo está “apagado” lo puede volver a encender otra persona. Piensa en quién tiene la llave.",
    "e": "El bloqueo y etiquetado (lockout/tagout) significa que la persona que trabaja controla la energía. Usa tu propio candado y etiqueta, libera la energía almacenada (resortes, tensión, hidráulica) y verifica con una prueba de arranque. Un compañero que no sabe que estás dentro de la máquina puede volver a encenderla en segundos."
   }
  },
  {
   "d": 9,
   "t": "Wet Floors",
   "q": "Which combination best prevents slips and falls in a wet milking parlor and alleys?",
   "o": [
    "Smooth leather-soled boots and walking quickly to get done sooner.",
    "Deep-tread non-slip boots, grooved or textured flooring kept clean, standing water and manure squeegeed away, hoses coiled, and walking instead of running.",
    "Plain rubber boots with worn tread and hosing the floor once a day.",
    "Leaving hoses stretched across the floor so they are within reach."
   ],
   "c": 1,
   "h": "Grip, drainage, and tidiness all matter.",
   "e": "Falls are one of the most common farm injuries. Wear boots with deep tread and replace worn ones, keep floors grooved, clean and draining, put hoses on reels or hooks, and walk. A small spill left for later is where the next fall happens.",
   "es": {
    "t": "Pisos mojados",
    "q": "¿Qué combinación previene mejor los resbalones y caídas en una sala de ordeño y pasillos mojados?",
    "o": [
     "Botas con suela lisa de cuero y caminar rápido para terminar antes.",
     "Botas antideslizantes de suela profunda, piso ranurado o texturizado y limpio, agua estancada y estiércol retirados con jalador, mangueras enrolladas y caminar en lugar de correr.",
     "Botas de hule comunes con la suela gastada y lavar el piso una vez al día.",
     "Dejar las mangueras extendidas en el piso para tenerlas a la mano."
    ],
    "h": "El agarre, el drenaje y el orden importan.",
    "e": "Las caídas están entre las lesiones más comunes en la granja. Usa botas con suela profunda y reemplaza las gastadas, mantén el piso ranurado, limpio y con buen drenaje, cuelga las mangueras en carretes o ganchos y camina. Un pequeño derrame que se deja para después es donde ocurre la próxima caída."
   }
  },
  {
   "d": 10,
   "t": "Chemical PPE + Eyewash",
   "q": "Before mixing concentrated acid sanitizer in the milk house, what should be in place?",
   "o": [
    "Cotton gloves and everyday safety glasses.",
    "A dust mask only, because splashes are rare.",
    "Nothing special, as long as you pour slowly.",
    "Splash goggles or a face shield, chemical-resistant gloves and apron, the product’s safety data sheet, and a working eyewash station within a few seconds’ reach."
   ],
   "c": 3,
   "h": "Think about what you’d need if the jug slipped, and how fast the eyes must be rinsed.",
   "e": "Concentrates can burn skin and permanently injure eyes in seconds. Use splash-proof eye protection, chemical-resistant gloves and apron, have the SDS handy, and keep an eyewash within about 10 seconds (roughly 55 feet) clear of obstacles. Cotton soaks chemicals against the skin.",
   "es": {
    "t": "EPP químico y lavaojos",
    "q": "Antes de mezclar desinfectante ácido concentrado en la sala de leche, ¿qué debe estar listo?",
    "o": [
     "Guantes de algodón y lentes de seguridad comunes.",
     "Solo una mascarilla contra polvo, porque las salpicaduras son raras.",
     "Nada especial, siempre que viertas despacio.",
     "Gafas contra salpicaduras o careta, guantes y delantal resistentes a químicos, la hoja de datos de seguridad del producto y un lavaojos funcionando a unos segundos de distancia."
    ],
    "h": "Piensa en lo que necesitarías si el galón se resbalara, y en qué tan rápido hay que enjuagar los ojos.",
    "e": "Los concentrados pueden quemar la piel y dañar los ojos de forma permanente en segundos. Usa protección ocular contra salpicaduras, guantes y delantal resistentes a químicos, ten a la mano la SDS y mantén un lavaojos a unos 10 segundos (unos 17 metros) sin obstáculos. El algodón mantiene el químico pegado a la piel."
   }
  },
  {
   "d": 11,
   "t": "Bunker Silage Face",
   "q": "A loader operator feeding out of a bunker silo wants to dig a notch at the base of the face so the top will fall into the bucket. What is the right practice?",
   "o": [
    "Never undercut the face; remove silage in layers from the top down with a sloped face, and keep people and equipment out of the fall zone below it.",
    "Dig a notch at the bottom so gravity does the loading work.",
    "Have a coworker stand near the face to spot the overhang.",
    "Park the tractor right at the face so it is quick to reload."
   ],
   "c": 0,
   "h": "Tons of packed silage hang above any cut you make at the bottom.",
   "e": "A silage face can collapse without warning, and an undercut makes it far more likely. Shave the face from the top down in a way that keeps it sloped, never stand, park, or work in the fall zone, and keep children well away. A collapse can bury a person or machine in seconds.",
   "es": {
    "t": "Frente del silo búnker",
    "q": "Un operador de cargador que saca ensilaje de un silo búnker quiere hacer una muesca en la base del frente para que la parte de arriba caiga en el cucharón. ¿Cuál es la práctica correcta?",
    "o": [
     "Nunca socavar el frente; retirar el ensilaje en capas de arriba hacia abajo con el frente inclinado y mantener a personas y equipo fuera de la zona de caída.",
     "Hacer una muesca abajo para que la gravedad haga el trabajo de carga.",
     "Pedir a un compañero que se pare junto al frente para vigilar la saliente.",
     "Estacionar el tractor justo frente al ensilaje para recargar más rápido."
    ],
    "h": "Hay toneladas de ensilaje compactado sobre cualquier corte que hagas abajo.",
    "e": "Un frente de ensilaje puede derrumbarse sin aviso, y socavarlo lo hace mucho más probable. Rebaja el frente de arriba hacia abajo manteniéndolo inclinado, nunca te pares, estaciones ni trabajes en la zona de caída y mantén a los niños lejos. Un derrumbe puede sepultar a una persona o una máquina en segundos."
   }
  },
  {
   "d": 12,
   "t": "Skid Steer Exit",
   "q": "A skid steer operator needs to open a gate while the bucket is raised with a bale. What is the safe way to get out?",
   "o": [
    "Lift the seat bar and climb out under the raised arms.",
    "Leave the machine running with the bucket raised and step out quickly.",
    "Lower the loader arms and bucket fully to the ground, set the brake, stop the engine, and exit only when the restraint bar is raised and everything has stopped.",
    "Bypass the seat-bar interlock so you can reach the gate from the seat."
   ],
   "c": 2,
   "h": "Gravity doesn’t take a break while the arms are up. Think about where your body is when they come down.",
   "e": "Raised loader arms and a load can drop on someone exiting beneath them, and bypassing the seat-bar or restraint interlock removes the safeguard built for that moment. Lower the arms to the ground, park, stop, and then exit. Never carry loads high or stand under them.",
   "es": {
    "t": "Salir de la minicargadora",
    "q": "Un operador de minicargadora necesita abrir una puerta mientras el cucharón está levantado con una paca. ¿Cuál es la forma segura de bajarse?",
    "o": [
     "Levantar la barra del asiento y salir por debajo de los brazos levantados.",
     "Dejar la máquina encendida con el cucharón arriba y bajarse rápido.",
     "Bajar los brazos y el cucharón por completo hasta el suelo, poner el freno, apagar el motor y salir solo cuando la barra de sujeción esté levantada y todo se haya detenido.",
     "Anular el interbloqueo de la barra del asiento para alcanzar la puerta desde el asiento."
    ],
    "h": "La gravedad no descansa mientras los brazos están arriba. Piensa dónde queda tu cuerpo cuando bajan.",
    "e": "Los brazos levantados del cargador y la carga pueden caer sobre alguien que sale por debajo, y anular la barra del asiento o el interbloqueo elimina la protección diseñada para ese momento. Baja los brazos al suelo, estaciona, apaga y luego sal. Nunca lleves cargas altas ni te pares debajo de ellas."
   }
  },
  {
   "d": 13,
   "t": "Pinhole Injection",
   "q": "A worker feels a tiny prick from a hydraulic hose and sees only a small drop of oil under the skin. It barely hurts. What should happen?",
   "o": [
    "Wipe it clean, bandage it, and watch it for a day.",
    "Squeeze out the oil and continue working.",
    "Soak the hand in warm soapy water.",
    "Treat it as a surgical emergency: go to the emergency room immediately and tell staff it was a high-pressure injection injury."
   ],
   "c": 3,
   "h": "Small wound, large problem: the fluid goes under the skin under pressure.",
   "e": "A pinhole leak can inject fluid at enough pressure to pierce skin, and it can spread through tissue and cause serious damage or amputation. The wound often looks and feels minor at first. Treat it as an emergency. Never check for leaks with your hand: relieve pressure and use cardboard.",
   "es": {
    "t": "Inyección por fuga hidráulica",
    "q": "Un trabajador siente un pequeño piquete de una manguera hidráulica y solo ve una gotita de aceite bajo la piel. Casi no le duele. ¿Qué debe hacer?",
    "o": [
     "Limpiarla, ponerle una venda y observarla un día.",
     "Exprimir el aceite y seguir trabajando.",
     "Remojar la mano en agua tibia con jabón.",
     "Tratarlo como una emergencia quirúrgica: ir de inmediato a urgencias y decir al personal que fue una lesión por inyección a alta presión."
    ],
    "h": "Herida pequeña, problema grande: el fluido entra bajo la piel a presión.",
    "e": "Una fuga del tamaño de un poro puede inyectar fluido con suficiente presión para atravesar la piel, y puede extenderse por el tejido y causar daño grave o una amputación. Al principio la herida suele verse y sentirse leve. Trátala como emergencia. Nunca busques fugas con la mano: libera la presión y usa un cartón."
   }
  },
  {
   "d": 14,
   "t": "Flowing Feed",
   "q": "A grain or feed bin is bridged and a worker wants to step in to break it up while the unloading auger is still running. What is the main hazard and the safe action?",
   "o": [
    "It’s only a dust problem; a mask is enough protection.",
    "Flowing material can bury a person in seconds; lock out all unloading equipment first, then use a harness and lifeline with an outside attendant, and never enter alone.",
    "Walk on the surface to compress it while the auger keeps it moving.",
    "Keep the auger running so the feed stays loose."
   ],
   "c": 1,
   "h": "Moving feed has no handholds. The bridge underneath may be hollow.",
   "e": "Grain and feed flow like quicksand and can pull a person under in seconds, and a bridge can collapse beneath you. Lock out and tag all equipment, never walk on stored feed, use a harness and line with an attendant, and use a pole from outside to break bridges.",
   "es": {
    "t": "Alimento en movimiento",
    "q": "Un silo de grano o alimento está apelmazado (formó un puente) y un trabajador quiere entrar a romperlo mientras el sinfín de descarga sigue funcionando. ¿Cuál es el riesgo principal y la acción segura?",
    "o": [
     "Solo es un problema de polvo; basta con una mascarilla.",
     "El material que fluye puede sepultar a una persona en segundos; primero bloquear todo el equipo de descarga, luego usar arnés y cuerda de vida con un vigilante afuera, y nunca entrar solo.",
     "Caminar sobre la superficie para compactarla mientras el sinfín la mantiene en movimiento.",
     "Dejar el sinfín funcionando para que el alimento se mantenga suelto."
    ],
    "h": "El alimento en movimiento no tiene de dónde agarrarse. El puente de abajo puede estar hueco.",
    "e": "El grano y el alimento fluyen como arena movediza y pueden jalar a una persona hacia abajo en segundos, y un puente puede colapsar bajo tus pies. Bloquea y etiqueta todo el equipo, nunca camines sobre el alimento almacenado, usa arnés y cuerda con un vigilante y rompe los puentes con una pértiga desde afuera."
   }
  },
  {
   "d": 15,
   "t": "Stray Voltage",
   "q": "A worker feels a tingle from a metal rail with a wet hand in the milking parlor, and cows are balking at certain stalls. What is the right response?",
   "o": [
    "It is static from dry air; ignore it.",
    "Spray more water on the floor to ground it.",
    "Take it seriously as a possible electrical fault or stray voltage; stop using the affected equipment and have a qualified electrician test and correct it, including GFCI protection and bonding of metal parts.",
    "Wear dry gloves and keep milking."
   ],
   "c": 2,
   "h": "If you can feel it, an animal standing in water can feel more.",
   "e": "Wet floors, metal stalls, and animals make a milking parlor a high-risk place for electric shock. A tingle means a fault. Use GFCI-protected receptacles, keep wiring and cords in good condition, and call a qualified electrician. Do not tape over the problem.",
   "es": {
    "t": "Voltaje parásito",
    "q": "Un trabajador siente un cosquilleo al tocar un barandal metálico con la mano mojada en la sala de ordeño, y las vacas se resisten a entrar en ciertos lugares. ¿Cuál es la respuesta correcta?",
    "o": [
     "Es estática por el aire seco; ignorarlo.",
     "Rociar más agua en el piso para hacer tierra.",
     "Tomarlo en serio como una posible falla eléctrica o voltaje parásito; dejar de usar el equipo afectado y que un electricista calificado lo revise y corrija, incluyendo la protección GFCI y la conexión equipotencial de las partes metálicas.",
     "Usar guantes secos y seguir ordeñando."
    ],
    "h": "Si tú lo sientes, un animal parado en agua puede sentir más.",
    "e": "Los pisos mojados, los cubículos metálicos y los animales hacen de la sala de ordeño un lugar de alto riesgo de descarga eléctrica. Un cosquilleo significa una falla. Usa contactos con protección GFCI (interruptor de falla a tierra), mantén el cableado y las extensiones en buen estado y llama a un electricista calificado. No tapes el problema con cinta."
   }
  },
  {
   "d": 16,
   "t": "Trimming Chute",
   "q": "Which habit best prevents crush and pinch injuries when working a cow in a hoof-trimming chute?",
   "o": [
    "Keep hands and body clear of gate, head-catch, and strap pinch points while it moves, operate the controls from a place with a clear view, and never leave a restrained cow unattended.",
    "Reach through the head gate to steady her nose while it closes.",
    "Bypass the latch so the gate releases faster.",
    "Put your arm under the belly strap to keep it straight while she lifts."
   ],
   "c": 0,
   "h": "Hydraulics and gates don’t stop when a hand is in the way.",
   "e": "Chute gates, head catches, and belly straps can crush fingers and arms, and a stressed cow can thrash. Follow the maker’s instructions, keep hands out of pinch points, use two people when raising a leg, and keep the exit path clear. Never defeat a latch or lock.",
   "es": {
    "t": "Trampa de despezuñado",
    "q": "¿Qué hábito previene mejor las lesiones por aplastamiento y pellizco al trabajar una vaca en una trampa de despezuñado?",
    "o": [
     "Mantener manos y cuerpo lejos de los puntos de pellizco de puertas, cepo y correas mientras se mueven, operar los controles desde un lugar con buena vista y nunca dejar sola a una vaca sujetada.",
     "Meter el brazo por el cepo para sostenerle la nariz mientras se cierra.",
     "Anular el seguro para que la puerta se abra más rápido.",
     "Meter el brazo bajo la correa del vientre para mantenerla derecha mientras se levanta."
    ],
    "h": "La hidráulica y las puertas no se detienen si hay una mano en medio.",
    "e": "Las puertas, el cepo y las correas del vientre pueden aplastar dedos y brazos, y una vaca estresada puede patalear. Sigue las instrucciones del fabricante, mantén las manos fuera de los puntos de pellizco, trabaja con dos personas al levantar una pata y deja libre la ruta de salida. Nunca anules un seguro o candado."
   }
  },
  {
   "d": 17,
   "t": "Needle-Stick",
   "q": "A worker accidentally sticks herself with a syringe containing tilmicosin, an antibiotic used in cattle. What is the correct response?",
   "o": [
    "Nothing; a small amount can’t hurt you.",
    "Wash the spot with soap and carry on with the day.",
    "Apply antibiotic ointment and watch it for 24 hours.",
    "Treat it as an emergency: get to the emergency room immediately and take the product label or bottle; do not wait for symptoms."
   ],
   "c": 3,
   "h": "Some animal drugs are far more dangerous to people than to cattle, especially through the heart.",
   "e": "Tilmicosin injection in a human can be fatal by affecting the heart, and the label says to seek medical help right away. Other products matter too: prostaglandins can cause miscarriage or asthma attacks in people, so pregnant workers should avoid handling. Use restraint, careful sharps handling, and gloves.",
   "es": {
    "t": "Piquete de aguja",
    "q": "Una trabajadora se pica accidentalmente con una jeringa que contiene tilmicosina, un antibiótico para ganado. ¿Cuál es la respuesta correcta?",
    "o": [
     "Nada; una cantidad pequeña no puede hacerte daño.",
     "Lavar el sitio con jabón y seguir con el día.",
     "Aplicar pomada antibiótica y observar 24 horas.",
     "Tratarlo como emergencia: ir de inmediato a urgencias y llevar la etiqueta o el frasco del producto; no esperar a tener síntomas."
    ],
    "h": "Algunos medicamentos veterinarios son mucho más peligrosos para las personas que para el ganado, sobre todo para el corazón.",
    "e": "La inyección de tilmicosina en una persona puede ser mortal porque afecta el corazón, y la etiqueta indica buscar atención médica de inmediato. Otros productos también importan: las prostaglandinas pueden causar aborto espontáneo o crisis de asma en las personas, así que las trabajadoras embarazadas deben evitar manejarlas. Sujeta bien al animal, maneja las agujas con cuidado y usa guantes."
   }
  },
  {
   "d": 18,
   "t": "Hitch Height",
   "q": "To pull a heavy load out of a rut, a worker wants to wrap a chain around the tractor’s rear axle housing or seat bracket. Why is that dangerous?",
   "o": [
    "It only damages the paint on the axle housing.",
    "Pulling from above the drawbar height creates leverage that can flip the tractor over backward in seconds; hitch only to the drawbar, below axle height, and pull from the front when possible.",
    "It is fine as long as you pull slowly with the engine at low speed.",
    "It is safe if you stand well away from the chain."
   ],
   "c": 1,
   "h": "The higher the pull point, the more the front lifts when the rear tires bite.",
   "e": "Rear overturns happen fast: the front rises, the tractor pivots on the rear axle, and the operator has no time to react. Always hitch to the drawbar, use a chain with enough strength, start slowly and smoothly, and back out if the front lifts. Do not use the top link, axle, or seat.",
   "es": {
    "t": "Altura del enganche",
    "q": "Para sacar una carga pesada de un bache, un trabajador quiere enredar una cadena alrededor de la carcasa del eje trasero o del soporte del asiento del tractor. ¿Por qué es peligroso?",
    "o": [
     "Solo daña la pintura de la carcasa del eje.",
     "Jalar desde más arriba de la barra de tiro crea una palanca que puede voltear el tractor hacia atrás en segundos; engancha solo a la barra de tiro, por debajo del eje, y jala desde el frente cuando sea posible.",
     "No pasa nada si jalas despacio con el motor a baja velocidad.",
     "Es seguro si te mantienes lejos de la cadena."
    ],
    "h": "Entre más alto el punto de tiro, más se levanta el frente cuando las llantas traseras agarran.",
    "e": "Los vuelcos hacia atrás pasan rápido: el frente se levanta, el tractor gira sobre el eje trasero y el operador no tiene tiempo de reaccionar. Engancha siempre a la barra de tiro, usa una cadena con resistencia suficiente, arranca despacio y con suavidad, y retrocede si el frente se levanta. No uses el tercer punto, el eje ni el asiento."
   }
  },
  {
   "d": 19,
   "t": "Mixer Wagon",
   "q": "Twine is wrapped around the auger of a TMR mixer wagon, and the PTO is still turning. What should be done?",
   "o": [
    "Disengage the PTO, shut off the tractor, remove the key, wait for all motion to stop, and only then clear the twine; never reach or climb into a running mixer.",
    "Reach in with a hook while the auger turns slowly.",
    "Poke the twine with a pitchfork while it turns.",
    "Tie your hair back and clear it quickly."
   ],
   "c": 0,
   "h": "Slow is still strong. Augers don’t stop for an arm.",
   "e": "Mixer augers and knives can catch clothing or a hand with enough force to cause amputation or death. Shut down, remove the key, wait for motion to stop, and keep guards in place. Never reach in or climb into the mixer while it is connected to power.",
   "es": {
    "t": "Carro mezclador",
    "q": "Hay hilo de empacar enredado en el sinfín de un carro mezclador TMR, y la toma de fuerza sigue girando. ¿Qué se debe hacer?",
    "o": [
     "Desembragar la TDF, apagar el tractor, quitar la llave, esperar a que todo deje de moverse y solo entonces quitar el hilo; nunca meter la mano ni subirse a un mezclador en marcha.",
     "Meter un gancho mientras el sinfín gira despacio.",
     "Picar el hilo con un bieldo mientras gira.",
     "Recogerse el cabello y quitarlo rápido."
    ],
    "h": "Lento también es fuerte. Un sinfín no se detiene por un brazo.",
    "e": "Los sinfines y cuchillas del mezclador pueden atrapar ropa o una mano con fuerza suficiente para causar una amputación o la muerte. Apaga, quita la llave, espera a que todo se detenga y mantén las protecciones en su lugar. Nunca metas la mano ni te subas al mezclador mientras esté conectado a la potencia."
   }
  },
  {
   "d": 20,
   "t": "Bulk Tank Entry",
   "q": "A worker must climb into a bulk milk tank to scrub it after a chlorinated wash. Which rule applies?",
   "o": [
    "It only needs a flashlight because the tank is small.",
    "Hold your breath for the short time inside.",
    "Treat it as a confined space: lock out the agitator and wash pumps, rinse out chemical residue and ventilate, keep an attendant outside, and never enter alone.",
    "No precautions are needed because the tank is stainless steel."
   ],
   "c": 2,
   "h": "Small opening, chemical residue, and moving parts: all three apply.",
   "e": "Tanks have limited entry and exit, can hold chemical vapors after washing, and have agitators that can start. Lock out the agitator and wash pumps, ventilate, test or rinse out residue, and keep an attendant outside who can call for help without entering.",
   "es": {
    "t": "Entrada al tanque de leche",
    "q": "Un trabajador debe meterse a un tanque de leche a granel para tallarlo después de un lavado clorado. ¿Qué regla aplica?",
    "o": [
     "Solo necesita una linterna porque el tanque es pequeño.",
     "Aguantar la respiración el poco tiempo que esté adentro.",
     "Tratarlo como espacio confinado: bloquear el agitador y las bombas de lavado, enjuagar los residuos químicos y ventilar, tener un vigilante afuera y nunca entrar solo.",
     "No se necesitan precauciones porque el tanque es de acero inoxidable."
    ],
    "h": "Entrada pequeña, residuos químicos y piezas móviles: aplican las tres cosas.",
    "e": "Los tanques tienen entrada y salida limitadas, pueden guardar vapores químicos después del lavado y tienen agitadores que pueden arrancar. Bloquea el agitador y las bombas de lavado, ventila, mide o enjuaga los residuos y ten un vigilante afuera que pueda pedir ayuda sin entrar."
   }
  },
  {
   "d": 21,
   "t": "Pit Rescue",
   "q": "A coworker collapses inside a manure pit. What should you do?",
   "o": [
    "Hold your breath and climb down quickly to pull them out.",
    "Call 911, do not enter, ventilate from outside if possible, and let trained rescuers with SCBA, a harness, and a lifeline go in.",
    "Tie a rope around your waist and go in without breathing protection.",
    "Send a second person in wearing a dust mask."
   ],
   "c": 1,
   "h": "Most manure-pit fatalities include would-be rescuers.",
   "e": "The gas that overcame your coworker will overcome you. Many pit deaths are second and third victims. Call emergency services, shut off agitation, ventilate from outside, and keep everyone back. Entry requires SCBA or supplied air, a harness and lifeline, and an attendant.",
   "es": {
    "t": "Rescate en la fosa",
    "q": "Un compañero se desploma dentro de una fosa de estiércol. ¿Qué debes hacer?",
    "o": [
     "Aguantar la respiración y bajar rápido a sacarlo.",
     "Llamar al 911, no entrar, ventilar desde afuera si es posible y dejar que entren rescatistas capacitados con SCBA, arnés y cuerda de vida.",
     "Amarrarte una cuerda a la cintura y entrar sin protección respiratoria.",
     "Mandar a una segunda persona con una mascarilla contra polvo."
    ],
    "h": "La mayoría de las muertes en fosas de estiércol incluyen a quienes intentaron rescatar.",
    "e": "El gas que derribó a tu compañero también te derribará a ti. Muchas muertes en fosas son la segunda y tercera víctima. Llama a emergencias, apaga la agitación, ventila desde afuera y mantén a todos alejados. Para entrar se requiere SCBA o aire suministrado, arnés, cuerda de vida y un vigilante."
   }
  },
  {
   "d": 22,
   "t": "Delayed Lung Injury",
   "q": "After a short time near a silo chute, a worker coughs and has mild chest tightness, then feels fine and wants to keep working. What should happen?",
   "o": [
    "Nothing; symptoms are gone, so there’s no problem.",
    "Drink a glass of milk to coat the lungs and keep going.",
    "Rest and take cough syrup.",
    "Get medical evaluation the same day even if symptoms fade; nitrogen dioxide can cause fluid in the lungs hours later, and further lung damage can follow weeks afterward."
   ],
   "c": 3,
   "h": "The gas goes deep into the lungs, where damage may not show for hours.",
   "e": "Nitrogen dioxide injures the deep lung. Symptoms may vanish, then pulmonary edema can appear 4–24 hours later and sometimes lead to a second illness weeks after. Anyone exposed should be seen by a doctor and told about the silo gas. Milk is a myth.",
   "es": {
    "t": "Lesión pulmonar tardía",
    "q": "Después de un rato cerca del ducto de un silo, un trabajador tose y siente algo de opresión en el pecho; luego se siente bien y quiere seguir trabajando. ¿Qué debe pasar?",
    "o": [
     "Nada; los síntomas ya se fueron, así que no hay problema.",
     "Tomar un vaso de leche para proteger los pulmones y seguir.",
     "Descansar y tomar jarabe para la tos.",
     "Recibir evaluación médica ese mismo día aunque los síntomas desaparezcan; el dióxido de nitrógeno puede causar líquido en los pulmones horas después, y puede haber más daño pulmonar semanas más tarde."
    ],
    "h": "El gas llega a lo profundo de los pulmones, donde el daño puede tardar horas en notarse.",
    "e": "El dióxido de nitrógeno daña la parte profunda del pulmón. Los síntomas pueden desaparecer y luego aparecer un edema pulmonar 4–24 horas después, y a veces una segunda enfermedad semanas más tarde. Toda persona expuesta debe ver a un médico y mencionar el gas de silo. Lo de la leche es un mito."
   }
  },
  {
   "d": 23,
   "t": "The Smell Disappears",
   "q": "While pumping a lagoon, a worker smells rotten eggs, then notices the smell has suddenly gone. What does it mean?",
   "o": [
    "It may mean the hydrogen sulfide concentration has risen so high it deadens your sense of smell; leave at once and don’t rely on your nose, use a gas monitor.",
    "The gas has cleared, so it’s safe to continue.",
    "Hydrogen sulfide only has a smell when it’s harmless.",
    "The pump is working and the lagoon is now empty."
   ],
   "c": 0,
   "h": "At high concentrations, the nose gives up. That’s the most dangerous moment.",
   "e": "Hydrogen sulfide smells like rotten eggs at low levels, but at around 100 ppm it paralyzes the sense of smell, and higher levels can knock a person down quickly. Smell is not a safety test. Use a personal H₂S monitor, ventilate, and keep away.",
   "es": {
    "t": "El olor desaparece",
    "q": "Mientras bombea una laguna de estiércol, un trabajador huele a huevo podrido y luego nota que el olor desapareció de repente. ¿Qué significa?",
    "o": [
     "Puede significar que el sulfuro de hidrógeno subió tanto que adormeció el olfato; sal de inmediato y no confíes en tu nariz: usa un monitor de gas.",
     "El gas ya se disipó, así que es seguro continuar.",
     "El sulfuro de hidrógeno solo tiene olor cuando es inofensivo.",
     "La bomba está funcionando y la laguna ya está vacía."
    ],
    "h": "En concentraciones altas, la nariz se rinde. Ese es el momento más peligroso.",
    "e": "El sulfuro de hidrógeno huele a huevo podrido en niveles bajos, pero alrededor de 100 ppm paraliza el olfato, y niveles más altos pueden derribar a una persona rápidamente. El olfato no es una prueba de seguridad. Usa un monitor personal de H₂S, ventila y mantente alejado."
   }
  },
  {
   "d": 24,
   "t": "Chlorine Release",
   "q": "A greenish-yellow, sharp-smelling cloud forms in the milk house wash area after chemicals mixed, and a coworker begins coughing. What is the best response?",
   "o": [
    "Open a window and finish the wash.",
    "Add more water to the vat to dilute it and stay close.",
    "Hold your breath as you leave, move upwind and to fresh air, alert others, call 911 or Poison Control, and flush skin and eyes; do not go back in without proper protection.",
    "Add more cleaner to neutralize it."
   ],
   "c": 2,
   "h": "Chlorine is heavier than air. Get out and up and into the wind.",
   "e": "Chlorine gas damages airways and eyes quickly and is heavier than air, so it hangs low. Evacuate, warn others, call for help, and treat exposed skin and eyes with water. Re-entry requires protective equipment and ventilation. Never try to neutralize by mixing other chemicals.",
   "es": {
    "t": "Fuga de cloro",
    "q": "Después de mezclar químicos se forma una nube verde amarillenta de olor penetrante en el área de lavado de la sala de leche, y un compañero empieza a toser. ¿Cuál es la mejor respuesta?",
    "o": [
     "Abrir una ventana y terminar el lavado.",
     "Agregar más agua a la tina para diluirlo y quedarse cerca.",
     "Aguantar la respiración al salir, moverse contra el viento hacia aire fresco, avisar a los demás, llamar al 911 o a Control de Envenenamientos y enjuagar piel y ojos; no volver a entrar sin protección adecuada.",
     "Agregar más limpiador para neutralizarlo."
    ],
    "h": "El cloro es más pesado que el aire. Sal, sube y ve contra el viento.",
    "e": "El cloro gaseoso daña rápido las vías respiratorias y los ojos, y es más pesado que el aire, así que se queda abajo. Evacúa, avisa a los demás, pide ayuda y lava con agua la piel y los ojos expuestos. Volver a entrar requiere equipo de protección y ventilación. Nunca intentes neutralizarlo mezclando otros químicos."
   }
  },
  {
   "d": 25,
   "t": "Side-Slope Rollover",
   "q": "A loader tractor is working across a slope with a heavy bucket raised high. What is the safest practice?",
   "o": [
    "Raise the bucket for better visibility while crossing.",
    "Keep the load low, drive straight up or down slopes instead of across, use proper ballast and wide wheel settings, avoid sharp turns, and stay belted in the ROPS.",
    "Speed up so momentum carries you across.",
    "Plan to jump off the high side if it starts tipping."
   ],
   "c": 1,
   "h": "The center of gravity rises with the load and shifts toward the downhill side.",
   "e": "A raised load and a side slope are how tractors tip. Keep loads low, use ballast, travel straight on slopes, and slow down for turns. If it rolls, stay in the seat with the belt on and hold the wheel. Jumping puts you in the path of the tractor.",
   "es": {
    "t": "Vuelco lateral en pendiente",
    "q": "Un tractor con cargador trabaja atravesando una pendiente con un cucharón pesado levantado. ¿Cuál es la práctica más segura?",
    "o": [
     "Levantar el cucharón para ver mejor mientras cruzas.",
     "Mantener la carga baja, subir o bajar las pendientes de frente en lugar de cruzarlas, usar el lastre adecuado y la trocha ancha, evitar vueltas cerradas y quedarte con el cinturón puesto dentro de la ROPS.",
     "Acelerar para que el impulso te haga cruzar.",
     "Planear saltar por el lado alto si empieza a inclinarse."
    ],
    "h": "El centro de gravedad sube con la carga y se desplaza hacia el lado de abajo.",
    "e": "Una carga levantada y una pendiente lateral son la receta para un vuelco. Mantén las cargas bajas, usa lastre, avanza de frente en las pendientes y baja la velocidad al dar vuelta. Si se vuelca, quédate en el asiento con el cinturón puesto y sujeta el volante. Saltar te pone en el camino del tractor."
   }
  },
  {
   "d": 26,
   "t": "Frozen Lagoon Crust",
   "q": "After a cold snap, a manure lagoon has a crust of ice and snow, and a worker wants to walk across it to retrieve a tool. What is the correct decision?",
   "o": [
    "Walk quickly, because a thick crust will hold.",
    "Test it with one foot first, then walk across.",
    "Wear a safety harness without an anchor.",
    "Don’t walk on it; the crust can look solid but may not hold a person, and it hides liquid manure and gas; use a pole or equipment from the bank and keep the area fenced."
   ],
   "c": 3,
   "h": "What you see as ground might be a few inches of crust over a deep liquid.",
   "e": "Crusted manure and ice are unreliable and can break unexpectedly, dropping a person into liquid manure with no way out. Disturbed manure can release gas. Keep fences and signs, use tools and equipment from the bank, and never work alone near a lagoon.",
   "es": {
    "t": "Costra congelada en la laguna",
    "q": "Después de una helada, una laguna de estiércol tiene una costra de hielo y nieve, y un trabajador quiere cruzarla caminando para recuperar una herramienta. ¿Cuál es la decisión correcta?",
    "o": [
     "Caminar rápido, porque una costra gruesa aguanta.",
     "Probarla primero con un pie y luego cruzar.",
     "Usar un arnés sin punto de anclaje.",
     "No caminar sobre ella; la costra puede verse firme pero no aguantar a una persona, y esconde estiércol líquido y gases; usar una pértiga o equipo desde la orilla y mantener el área cercada."
    ],
    "h": "Lo que parece suelo puede ser unos centímetros de costra sobre un líquido profundo.",
    "e": "El estiércol encostrado y el hielo no son confiables y pueden romperse de repente, hundiendo a una persona en estiércol líquido sin forma de salir. El estiércol removido puede liberar gases. Mantén cercas y letreros, usa herramientas y equipo desde la orilla y nunca trabajes solo cerca de una laguna."
   }
  },
  {
   "d": 27,
   "t": "Zoonotic Exposure",
   "q": "A worker with a small cut on her hand helps with a calving that ends in a suspected leptospirosis abortion, then goes to eat lunch. What is the best prevention?",
   "o": [
    "Wear gloves, sleeves, and eye protection, cover cuts, remove protective gear, and wash hands and forearms with soap and water before eating or drinking.",
    "Use hand sanitizer wipes only and eat right away.",
    "Rely on a human vaccine, which prevents leptospirosis.",
    "Rinse the hand with milk from the same cow."
   ],
   "c": 0,
   "h": "Birth fluids and aborted calves can carry germs that pass into people through cuts and mucous membranes.",
   "e": "Leptospirosis, cryptosporidium, Q fever, and others can pass from animals to people through birth fluids, manure, and raw milk. Use gloves, cover wounds, wash well before eating, keep sick calves separate, and don’t drink raw milk. There is no leptospirosis vaccine for people in the US.",
   "es": {
    "t": "Exposición a zoonosis",
    "q": "Una trabajadora con una cortadita en la mano ayuda en un parto que termina en un aborto con sospecha de leptospirosis, y luego se va a comer. ¿Cuál es la mejor prevención?",
    "o": [
     "Usar guantes, mangas y protección para los ojos, cubrir las heridas, quitarse el equipo de protección y lavarse manos y antebrazos con agua y jabón antes de comer o beber.",
     "Usar solo toallitas desinfectantes y comer de inmediato.",
     "Confiar en una vacuna para humanos que previene la leptospirosis.",
     "Enjuagarse la mano con leche de la misma vaca."
    ],
    "h": "Los líquidos del parto y los becerros abortados pueden portar gérmenes que pasan a las personas por cortaduras y mucosas.",
    "e": "La leptospirosis, la criptosporidiosis, la fiebre Q y otras enfermedades pueden pasar de los animales a las personas por los líquidos del parto, el estiércol y la leche cruda. Usa guantes, cubre las heridas, lávate bien antes de comer, separa a los becerros enfermos y no tomes leche cruda. En EE. UU. no existe una vacuna contra la leptospirosis para personas."
   }
  },
  {
   "d": 28,
   "t": "Lone-Worker Check-In",
   "q": "You are the only person milking at 2 a.m. Which lone-worker plan is best?",
   "o": [
    "Leave your phone in the truck so it doesn’t get wet.",
    "Tell nobody; you’ll be quick.",
    "Set check-in times with a named person who knows your location and finish time, carry a charged phone or radio on your body, and agree what they do if you miss a check-in.",
    "Lock the barn door from the inside so no one disturbs you."
   ],
   "c": 2,
   "h": "If something goes wrong, the question is who will notice, and how long it takes.",
   "e": "Night work is when injuries go unnoticed longest. Set scheduled check-ins, give your contact your location and expected finish time, carry a phone or radio on your body, and agree on an action if you miss a check-in. Avoid high-risk tasks alone.",
   "es": {
    "t": "Reporte del trabajador solo",
    "q": "Eres la única persona ordeñando a las 2 a. m. ¿Cuál es el mejor plan para trabajar solo?",
    "o": [
     "Dejar el teléfono en la camioneta para que no se moje.",
     "No avisarle a nadie; vas a terminar rápido.",
     "Acordar horas de reporte con una persona específica que sepa dónde estás y a qué hora terminas, llevar contigo un teléfono o radio cargado y acordar qué hará esa persona si no te reportas.",
     "Cerrar la puerta del establo por dentro para que nadie te moleste."
    ],
    "h": "Si algo sale mal, la pregunta es quién se dará cuenta y cuánto tardará.",
    "e": "El trabajo nocturno es cuando las lesiones pasan más tiempo sin que nadie lo note. Programa reportes, dale a tu contacto tu ubicación y la hora en que piensas terminar, lleva un teléfono o radio contigo y acuerden qué hacer si no te reportas. Evita las tareas de alto riesgo cuando estés solo."
   }
  },
  {
   "d": 29,
   "t": "Ammonia Splash",
   "q": "While hooking up a nurse tank, anhydrous ammonia sprays into a worker’s eyes and onto his skin. What is the first response?",
   "o": [
    "Neutralize the burn with vinegar or lemon juice.",
    "Move to fresh air upwind and flush eyes and skin with large amounts of clean water for at least 15 minutes, remove contaminated clothing, and call 911.",
    "Wipe the skin dry and apply ointment.",
    "Wait to see if the pain settles before treating it."
   ],
   "c": 1,
   "h": "Water, a lot of it, and as fast as possible.",
   "e": "Anhydrous ammonia burns by freezing and by caustic injury, and it draws water from tissue. Flush with large volumes of water for at least 15 minutes, do not use neutralizers (the reaction creates heat), keep flushing while waiting for help, and wear splash goggles, gloves, and have water within reach.",
   "es": {
    "t": "Salpicadura de amoníaco",
    "q": "Al conectar un tanque nodriza, el amoníaco anhidro le salpica los ojos y la piel a un trabajador. ¿Cuál es la primera respuesta?",
    "o": [
     "Neutralizar la quemadura con vinagre o jugo de limón.",
     "Ir a aire fresco contra el viento y enjuagar ojos y piel con abundante agua limpia durante al menos 15 minutos, quitar la ropa contaminada y llamar al 911.",
     "Secar la piel y aplicar pomada.",
     "Esperar a ver si el dolor se calma antes de tratarlo."
    ],
    "h": "Agua, mucha agua, y lo más rápido posible.",
    "e": "El amoníaco anhidro quema por congelación y por daño cáustico, y extrae el agua de los tejidos. Enjuaga con mucha agua durante al menos 15 minutos, no uses neutralizantes (la reacción produce calor) y sigue enjuagando mientras llega la ayuda. Usa gafas contra salpicaduras y guantes, y ten agua siempre a la mano."
   }
  },
  {
   "d": 30,
   "t": "Power Line Contact",
   "q": "A tall forage unloading auger touches an overhead power line, and the tractor is energized with the operator in the cab. What should the operator do?",
   "o": [
    "Step down carefully while holding the ladder.",
    "Climb out and run to a nearby coworker.",
    "Have a coworker pull you off the tractor by the arm.",
    "Stay in the cab, warn others to stay away, and call 911 and the utility; only if fire or immediate danger forces an exit, jump clear with feet together and hop or shuffle away without touching the machine and ground at the same time."
   ],
   "c": 3,
   "h": "The ground around the machine can carry dangerous voltage. Don’t become the path.",
   "e": "Contact with a line can energize the entire machine and the ground around it. The cab is the safest place to wait for the utility to de-energize. If you must leave because of fire, jump clear and shuffle away with feet together. Nobody should touch the machine. Survey for lines before raising equipment.",
   "es": {
    "t": "Contacto con línea eléctrica",
    "q": "Un sinfín alto de descarga de forraje toca una línea eléctrica aérea y el tractor queda energizado con el operador en la cabina. ¿Qué debe hacer el operador?",
    "o": [
     "Bajar con cuidado agarrándose de la escalera.",
     "Salir y correr hacia un compañero cercano.",
     "Pedir a un compañero que lo jale del tractor por el brazo.",
     "Quedarse en la cabina, advertir a los demás que se alejen y llamar al 911 y a la compañía eléctrica; solo si un incendio o peligro inmediato obliga a salir, saltar lejos con los pies juntos y alejarse dando saltitos o arrastrando los pies, sin tocar la máquina y el suelo al mismo tiempo."
    ],
    "h": "El suelo alrededor de la máquina puede tener voltaje peligroso. No te conviertas en el camino de la corriente.",
    "e": "El contacto con una línea puede energizar toda la máquina y el suelo a su alrededor. La cabina es el lugar más seguro para esperar a que la compañía eléctrica corte la energía. Si debes salir por un incendio, salta lejos y aléjate arrastrando los pies juntos. Nadie debe tocar la máquina. Revisa si hay líneas antes de levantar equipo."
   }
  },
  {
   "d": 31,
   "t": "Emergency Readiness",
   "q": "Which program best prepares a dairy farm to respond to an emergency?",
   "o": [
    "Posted emergency numbers and the farm’s physical address, everyone knows where e-stops, shutoffs, SCBA, first aid, and eyewash are, and the crew rehearses drills at least yearly with local fire and EMS.",
    "Rely on each worker to remember what to do.",
    "Only the owner knows where shutoffs and keys are.",
    "Plan to figure it out when an emergency happens."
   ],
   "c": 0,
   "h": "Think about what a stranger could do with your plan at 3 a.m.",
   "e": "Minutes matter in a farm emergency. Post the 911 address and phone numbers, mark and test e-stops and shutoffs, keep rescue gear and first aid ready, and practice drills with every worker, including seasonal help. Invite local fire and EMS for a tour and a rescue practice.",
   "es": {
    "t": "Preparación para emergencias",
    "q": "¿Qué programa prepara mejor a una granja lechera para responder a una emergencia?",
    "o": [
     "Números de emergencia y la dirección física de la granja a la vista; todos saben dónde están los paros de emergencia, los cortes de energía, el SCBA, el botiquín y el lavaojos, y el equipo practica simulacros al menos una vez al año con los bomberos y paramédicos locales.",
     "Confiar en que cada trabajador recuerde qué hacer.",
     "Solo el dueño sabe dónde están los cortes de energía y las llaves.",
     "Planear resolverlo cuando ocurra la emergencia."
    ],
    "h": "Piensa en lo que un desconocido podría hacer con tu plan a las 3 de la mañana.",
    "e": "En una emergencia en la granja, los minutos cuentan. Pon a la vista la dirección para el 911 y los teléfonos, marca y prueba los paros de emergencia y los cortes, ten listo el equipo de rescate y de primeros auxilios y practica simulacros con todos los trabajadores, incluido el personal temporal. Invita a los bomberos y paramédicos locales a recorrer la granja y practicar un rescate."
   }
  }
 ]
};
})(window);
