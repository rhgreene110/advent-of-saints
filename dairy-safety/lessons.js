/* Dairy Farm Safety v2 content: daily teach-then-confirm lessons (1-2 paragraphs) and
   previous-day recall challenges, English + Espanol.
   Entry d holds Day d's lesson (t, l). Entry d's recall (rq, ro, rc, re) tests Day d-1's lesson
   and is shown when Day d is opened (so entry 2's recall tests Day 1). Entry 1's recall tests Day 1 and is unused. */
(function (g) {
  g.DAIRY_LESSONS = [
 {
  "d": 1,
  "en": {
   "t": "Manure Gases: The Silent Danger",
   "l": [
    "Stirring or pumping stored dairy manure releases gases that were trapped in the slurry. The main ones are hydrogen sulfide (highly toxic; it can knock a person down in one or two breaths), methane (flammable and explosive), ammonia (an irritant to eyes and lungs) and carbon dioxide (it displaces oxygen). These gases can build up in pits, reception tanks, pump rooms and enclosed barns.",
    "Before agitation starts, get people and animals out of the building and run fans at full power. Remove anything that could spark a flame. Never go into a manure pit, tank or reception pit to rescue someone or retrieve a tool. Stay out of the building while agitating, and go back in only after it has been well ventilated."
   ],
   "rq": "Yesterday you learned about agitating stored manure. Which gases are the main toxic, flammable and suffocating hazards released, and what should you do before agitating?",
   "ro": [
    "Hydrogen sulfide, methane, ammonia and carbon dioxide; move people and animals out, ventilate fully, remove ignition sources, and never enter a pit",
    "Chlorine and ozone only; open one window for five minutes",
    "Carbon monoxide only; wear an N95 dust mask and stay inside to watch",
    "No dangerous gases; agitation is only a splash hazard"
   ],
   "rc": 0,
   "re": "Agitating manure releases hydrogen sulfide, methane, ammonia and carbon dioxide. Clear people and animals out, ventilate fully, remove ignition sources, and never enter a pit."
  },
  "es": {
   "t": "Gases del estiércol: el peligro silencioso",
   "l": [
    "Remover o bombear estiércol líquido almacenado libera gases que estaban atrapados en él. Los principales son el sulfuro de hidrógeno (muy tóxico; puede derribar a una persona en una o dos respiraciones), el metano (inflamable y explosivo), el amoníaco (irrita los ojos y los pulmones) y el dióxido de carbono (desplaza el oxígeno). Estos gases pueden acumularse en fosas, tanques de recepción, cuartos de bombas y establos cerrados.",
    "Antes de empezar a agitar, saca a las personas y a los animales del edificio y enciende los ventiladores a toda potencia. Retira cualquier cosa que pueda producir chispa. Nunca entres a una fosa de estiércol, tanque o fosa de recepción para rescatar a alguien o sacar una herramienta. Mantente fuera del edificio mientras se agita y vuelve a entrar solo cuando se haya ventilado bien."
   ],
   "rq": "Ayer aprendiste sobre la agitación del estiércol almacenado. ¿Qué gases son los principales peligros tóxicos, inflamables y asfixiantes que se liberan, y qué debes hacer antes de agitar?",
   "ro": [
    "Sulfuro de hidrógeno, metano, amoníaco y dióxido de carbono; sacar a personas y animales, ventilar al máximo, eliminar fuentes de ignición y nunca entrar a una fosa",
    "Solo cloro y ozono; abrir una ventana durante cinco minutos",
    "Solo monóxido de carbono; usar una mascarilla N95 y quedarse adentro a vigilar",
    "Ningún gas peligroso; agitar solo implica riesgo de salpicaduras"
   ],
   "rc": 0,
   "re": "Agitar el estiércol libera sulfuro de hidrógeno, metano, amoníaco y dióxido de carbono. Saca a personas y animales, ventila al máximo, elimina las fuentes de ignición y nunca entres a una fosa."
  }
 },
 {
  "d": 2,
  "en": {
   "t": "Silo Gas in Freshly Filled Silos",
   "l": [
    "When chopped forage ferments in a silo, it gives off nitrogen dioxide, often called silo gas. It is a heavy, yellowish-brown gas with a bleach-like smell, and it is most dangerous in the first two to three days after filling. Because it is heavier than air, it settles on top of the silage and can flow down the chute into the feed room. Fermentation also uses up oxygen, so the air inside can be low in oxygen.",
    "Stay out of a freshly filled silo during peak fermentation whenever you can. If you must enter, run the silo blower for at least 15 to 30 minutes first and keep it running while anyone is inside. Test the air if you can. A dust mask will not stop silo gas. If entry cannot be made safe, only trained people with a self-contained breathing apparatus (SCBA) should go in."
   ],
   "rq": "Yesterday's lesson was about silo gas. Which gas forms in the first days after filling a silo, where does it collect, and what must be done before anyone enters?",
   "ro": [
    "Carbon monoxide near the roof; leave the hatch open for five minutes",
    "Nitrogen dioxide (silo gas), which settles on the silage surface; run the blower 15–30 minutes, test the air, and use SCBA if entry is unavoidable",
    "Ammonia rising to the top; wear an N95 dust mask",
    "Extra oxygen from fermentation; no precaution needed"
   ],
   "rc": 1,
   "re": "Fermenting silage makes nitrogen dioxide (silo gas), heaviest in the first 48–72 hours, which settles on the silage and flows down the chute. Ventilate with the blower for 15–30 minutes, test the air, and never enter without safe air or SCBA."
  },
  "es": {
   "t": "Gas de silo en silos recién llenados",
   "l": [
    "Cuando el forraje picado fermenta dentro de un silo, produce dióxido de nitrógeno, conocido como gas de silo. Es un gas pesado, de color amarillo pardo y olor parecido al cloro, y es más peligroso en los primeros dos o tres días después del llenado. Como es más pesado que el aire, se asienta sobre el ensilaje y puede bajar por el ducto hasta el cuarto de alimento. La fermentación también consume oxígeno, así que el aire adentro puede tener poco oxígeno.",
    "Siempre que puedas, no entres a un silo recién llenado durante el pico de fermentación. Si tienes que entrar, primero enciende el soplador del silo durante al menos 15 a 30 minutos y déjalo funcionando mientras haya alguien adentro. Mide el aire si puedes. Una mascarilla contra polvo no detiene el gas de silo. Si no se puede hacer segura la entrada, solo deben entrar personas capacitadas con un equipo de respiración autónomo (SCBA)."
   ],
   "rq": "La lección de ayer fue sobre el gas de silo. ¿Qué gas se forma en los primeros días después de llenar un silo, dónde se acumula y qué hay que hacer antes de que alguien entre?",
   "ro": [
    "Monóxido de carbono cerca del techo; dejar la escotilla abierta cinco minutos",
    "Dióxido de nitrógeno (gas de silo), que se asienta sobre la superficie del ensilaje; encender el soplador 15–30 minutos, medir el aire y usar SCBA si la entrada es inevitable",
    "Amoníaco que sube a la parte alta; usar una mascarilla N95",
    "Oxígeno extra por la fermentación; no se necesita ninguna precaución"
   ],
   "rc": 1,
   "re": "El ensilaje en fermentación produce dióxido de nitrógeno (gas de silo), más intenso en las primeras 48–72 horas, que se asienta sobre el ensilaje y baja por el ducto. Ventila con el soplador 15–30 minutos, mide el aire y nunca entres sin aire seguro o SCBA."
  }
 },
 {
  "d": 3,
  "en": {
   "t": "PTO Shafts and Entanglement",
   "l": [
    "A power take-off (PTO) shaft turns at 540 revolutions per minute, about nine turns every second. At that speed, a loose sleeve, drawstring, pant leg or long hair can be caught and wrapped around the shaft faster than anyone can react. PTO entanglements often cause amputations and deaths.",
    "Keep the master shield on the tractor stub and the shaft shield on every driveline, and replace any shield that is cracked or missing before the machine runs. There is no such thing as a safe “quick job” without a shield. Never step over a turning shaft, even when the tractor is standing still. Wear close-fitting clothing, tie long hair back, and shut off the tractor and remove the key before you repair or adjust anything on a driveline."
   ],
   "rq": "Yesterday you learned about PTO shafts. Why is a turning PTO shaft with a missing shield so dangerous, and what should you do before running the machine?",
   "ro": [
    "It is only hot; wear gloves and keep working",
    "It is only dangerous above 1,000 rpm, so 540 rpm is safe",
    "A spinning shaft can catch clothing or hair and wrap a person in seconds; shut off the tractor, remove the key, replace the shield and wear fitted clothing",
    "It is only dangerous while the tractor is moving"
   ],
   "rc": 2,
   "re": "A PTO turns about nine times a second and can wrap clothing or hair before you can react. Replace missing shields, never step over a turning shaft, wear snug clothing, and shut off and remove the key before repairs."
  },
  "es": {
   "t": "Ejes de la toma de fuerza y atrapamientos",
   "l": [
    "Un eje de la toma de fuerza (TDF) gira a 540 revoluciones por minuto, unas nueve vueltas por segundo. A esa velocidad, una manga suelta, un cordón, la pierna del pantalón o el cabello largo pueden engancharse y enrollarse en el eje más rápido de lo que cualquiera puede reaccionar. Los atrapamientos en la TDF suelen causar amputaciones y muertes.",
    "Mantén la protección maestra en el eje de salida del tractor y la protección del eje en cada transmisión, y reemplaza cualquier protección rota o faltante antes de operar la máquina. No existe un “trabajo rápido” seguro sin protección. Nunca pases por encima de un eje que gira, aunque el tractor esté detenido. Usa ropa ajustada, recoge el cabello largo y apaga el tractor y quita la llave antes de reparar o ajustar cualquier parte de la transmisión."
   ],
   "rq": "Ayer aprendiste sobre los ejes de la toma de fuerza. ¿Por qué es tan peligroso un eje de TDF girando sin protección, y qué debes hacer antes de operar la máquina?",
   "ro": [
    "Solo está caliente; usa guantes y sigue trabajando",
    "Solo es peligroso por encima de 1,000 rpm, así que a 540 rpm es seguro",
    "Un eje que gira puede enganchar la ropa o el cabello y enrollar a una persona en segundos; apaga el tractor, quita la llave, reemplaza la protección y usa ropa ajustada",
    "Solo es peligroso cuando el tractor está en movimiento"
   ],
   "rc": 2,
   "re": "Una TDF gira unas nueve veces por segundo y puede enrollar ropa o cabello antes de que puedas reaccionar. Reemplaza las protecciones faltantes, nunca pases por encima de un eje que gira, usa ropa ajustada y apaga el tractor y quita la llave antes de reparar."
  }
 },
 {
  "d": 4,
  "en": {
   "t": "Rollover Protection and the Seatbelt",
   "l": [
    "Tractor rollovers are a leading cause of death on farms, and a rollover can happen in less than a second. A rollover protective structure (ROPS), such as a roll bar or cab, creates a protective zone around the operator. It only protects you if you stay inside that zone.",
    "That is why the seatbelt matters. On a tractor with ROPS, always buckle up so you are not thrown out and crushed by the tractor or the frame. If the ROPS folds down, keep it raised and locked whenever you can. The opposite is also true: never wear the seatbelt on a tractor that has no ROPS, because in a rollover the belt would hold you under the tractor."
   ],
   "rq": "Yesterday's lesson was about ROPS and seatbelts. Why must you wear the seatbelt on a tractor with ROPS, and when should you NOT wear it?",
   "ro": [
    "The belt only stops bouncing; it is otherwise optional",
    "Always wear it, even on tractors without ROPS",
    "The belt helps you steer on slopes; wear it whenever you like",
    "The ROPS protects only the zone around the seat, and the belt keeps you in it; never wear a belt on a tractor without ROPS, or you could be trapped underneath"
   ],
   "rc": 3,
   "re": "A ROPS only protects the zone around the seat, and the seatbelt keeps you inside it during a rollover. Never wear the belt on a tractor without ROPS, because it could trap you underneath."
  },
  "es": {
   "t": "Protección contra vuelcos y cinturón de seguridad",
   "l": [
    "Los vuelcos de tractores son una de las principales causas de muerte en las granjas, y un vuelco puede ocurrir en menos de un segundo. Una estructura de protección contra vuelcos (ROPS), como una barra antivuelco o una cabina, crea una zona de protección alrededor del operador. Solo te protege si permaneces dentro de esa zona.",
    "Por eso importa el cinturón. En un tractor con ROPS, abróchate siempre el cinturón para no salir despedido y quedar aplastado por el tractor o la estructura. Si la ROPS es plegable, mantenla levantada y asegurada siempre que puedas. Lo contrario también es cierto: nunca uses el cinturón en un tractor sin ROPS, porque en un vuelco el cinturón te dejaría atrapado debajo del tractor."
   ],
   "rq": "La lección de ayer fue sobre la ROPS y el cinturón. ¿Por qué debes usar el cinturón en un tractor con ROPS, y cuándo NO debes usarlo?",
   "ro": [
    "El cinturón solo evita los rebotes; por lo demás es opcional",
    "Úsalo siempre, incluso en tractores sin ROPS",
    "El cinturón ayuda a manejar en pendientes; úsalo cuando quieras",
    "La ROPS solo protege la zona alrededor del asiento y el cinturón te mantiene en ella; nunca uses cinturón en un tractor sin ROPS, porque podrías quedar atrapado debajo"
   ],
   "rc": 3,
   "re": "La ROPS solo protege la zona alrededor del asiento, y el cinturón te mantiene dentro de ella durante un vuelco. Nunca uses el cinturón en un tractor sin ROPS, porque podría dejarte atrapado debajo."
  }
 },
 {
  "d": 5,
  "en": {
   "t": "Never Mix Acid and Chlorine Cleaners",
   "l": [
    "Dairy equipment is cleaned with alkaline chlorinated detergents and then with acid rinses. If acid mixes with a chlorinated (hypochlorite) product, the reaction gives off chlorine gas. Chlorine gas burns the eyes, throat and lungs, and a strong exposure can injure the lungs within minutes.",
    "Never combine cleaners to save a step or save time. Keep every product in its original, labeled container, and read the label and the safety data sheet (SDS) before use. Rinse and flush the system thoroughly between the alkaline wash and the acid step, follow the order on the label, and keep the milk house well ventilated."
   ],
   "rq": "Yesterday you learned about mixing cleaning chemicals. What happens if acid cleaner meets chlorinated detergent residue, and how do you prevent it?",
   "ro": [
    "Nothing; the two cleaners cancel each other out",
    "It makes a harmless foam that cleans better",
    "It releases carbon dioxide, which only smells bad",
    "It releases toxic chlorine gas that burns the eyes and lungs; never mix them, rinse thoroughly between steps, and follow the label order with good ventilation"
   ],
   "rc": 3,
   "re": "Acid plus hypochlorite releases chlorine gas, which can injure the lungs within minutes. Never mix cleaners, flush the system between steps, and keep products labeled."
  },
  "es": {
   "t": "Nunca mezcles limpiadores ácidos y clorados",
   "l": [
    "El equipo de la lechería se limpia con detergentes alcalinos clorados y después con enjuagues ácidos. Si el ácido se mezcla con un producto clorado (hipoclorito), la reacción libera cloro gaseoso. El cloro gaseoso quema los ojos, la garganta y los pulmones, y una exposición fuerte puede dañar los pulmones en minutos.",
    "Nunca combines limpiadores para ahorrar un paso o ganar tiempo. Guarda cada producto en su envase original y etiquetado, y lee la etiqueta y la hoja de datos de seguridad (SDS) antes de usarlo. Enjuaga bien el sistema entre el lavado alcalino y el paso ácido, sigue el orden de la etiqueta y mantén bien ventilada la sala de leche."
   ],
   "rq": "Ayer aprendiste sobre la mezcla de químicos de limpieza. ¿Qué pasa si el limpiador ácido entra en contacto con restos de detergente clorado, y cómo lo previenes?",
   "ro": [
    "Nada; los dos limpiadores se neutralizan",
    "Se forma una espuma inofensiva que limpia mejor",
    "Se libera dióxido de carbono, que solo huele mal",
    "Se libera cloro gaseoso tóxico que quema los ojos y los pulmones; nunca los mezcles, enjuaga bien entre pasos y sigue el orden de la etiqueta con buena ventilación"
   ],
   "rc": 3,
   "re": "El ácido más el hipoclorito liberan cloro gaseoso, que puede dañar los pulmones en minutos. Nunca mezcles limpiadores, enjuaga el sistema entre pasos y mantén los productos etiquetados."
  }
 },
 {
  "d": 6,
  "en": {
   "t": "Cow Blind Spots and the Kick Zone",
   "l": [
    "Cows have a blind spot directly behind them, and a startled cow kicks. How hard that kick lands depends on how far away you are. At a step or two behind her, her leg reaches full swing and hits with the most force. Right up close, with a hand on her hip, the kick has much less power, and she knows where you are.",
    "When you must pass behind a cow in a stall, speak calmly so she hears you coming, and approach at an angle from the side so you stay in her field of vision. Keep a hand on her hip as you move past, and move close rather than at kicking distance. Avoid sudden movements and loud noises, and always leave yourself an escape route."
   ],
   "rq": "Yesterday's lesson was about passing behind a cow. What is the safest way to move behind a cow in a stall?",
   "ro": [
    "Sneak up quietly from directly behind so you don't disturb her",
    "Announce yourself, approach at an angle within her field of vision, and keep a hand on her hip as you pass close",
    "Walk past one or two steps behind her, which is outside kicking range",
    "Tap her tail to warn her, then step back quickly"
   ],
   "rc": 1,
   "re": "Cows have a blind spot directly behind them. Speak up, approach from the side in her view, and pass close with a hand on her hip; a kick at close range is weaker than one a step or two away."
  },
  "es": {
   "t": "Puntos ciegos de la vaca y zona de patada",
   "l": [
    "Las vacas tienen un punto ciego justo detrás de ellas, y una vaca asustada patea. La fuerza de esa patada depende de qué tan lejos estés. A uno o dos pasos detrás de ella, la pata alcanza su máximo impulso y golpea con más fuerza. Muy de cerca, con la mano en su cadera, la patada tiene mucha menos potencia, y ella sabe dónde estás.",
    "Cuando tengas que pasar por detrás de una vaca en su cubículo, háblale con calma para que te oiga llegar y acércate en ángulo desde un lado para mantenerte dentro de su campo de visión. Mantén una mano en su cadera mientras pasas y pasa cerca, no a distancia de patada. Evita los movimientos bruscos y los ruidos fuertes, y deja siempre una ruta de escape."
   ],
   "rq": "La lección de ayer fue sobre pasar por detrás de una vaca. ¿Cuál es la forma más segura de pasar por detrás de una vaca en su cubículo?",
   "ro": [
    "Acercarte en silencio justo por detrás para no molestarla",
    "Avisarle, acercarte en ángulo dentro de su campo de visión y mantener una mano en su cadera al pasar cerca",
    "Pasar a uno o dos pasos detrás de ella, fuera del alcance de la patada",
    "Darle un golpecito en la cola para avisarle y luego alejarte rápido"
   ],
   "rc": 1,
   "re": "Las vacas tienen un punto ciego justo detrás. Avisa, acércate desde un lado dentro de su visión y pasa cerca con la mano en su cadera; una patada de cerca es más débil que una a uno o dos pasos."
  }
 },
 {
  "d": 7,
  "en": {
   "t": "Never Trust a Bull",
   "l": [
    "Dairy bulls are large, powerful and unpredictable, even bulls that were raised by hand and seem gentle. Many serious farm injuries and deaths involve bulls that workers had handled for years without trouble. A bull's mood can change quickly, and he can charge, butt or crush a person against a wall or gate.",
    "The safest rule is simple: never trust a bull. Always keep a fence, gate or other solid barrier between you and the bull. Never turn your back on him, and never work around him alone. Plan your exit before you go in, and use a bull pole or proper restraint when he must be handled. Do not treat a bull like a pet, and do not try to stare him down."
   ],
   "rq": "Yesterday you learned about working around dairy bulls. What is the safest rule for working near a bull, even a “gentle” one?",
   "ro": [
    "Never trust a bull: keep a barrier or escape route, don't turn your back, don't work alone, and use a bull pole or restraint when handling",
    "A hand-raised bull is safe; treat him like a pet",
    "Stare the bull down so he knows you are in charge",
    "Work alone and quietly so the bull stays calm"
   ],
   "rc": 0,
   "re": "Dairy bulls are unpredictable no matter how they were raised. Keep a barrier between you and the bull, never turn your back, work with a partner, plan an exit, and use proper restraint."
  },
  "es": {
   "t": "Nunca confíes en un toro",
   "l": [
    "Los toros lecheros son grandes, fuertes e impredecibles, incluso los que se criaron a mano y parecen mansos. Muchas lesiones graves y muertes en granjas involucran toros que los trabajadores habían manejado durante años sin problemas. El humor de un toro puede cambiar rápido, y puede embestir, dar topetazos o aplastar a una persona contra una pared o puerta.",
    "La regla más segura es sencilla: nunca confíes en un toro. Mantén siempre una cerca, puerta u otra barrera sólida entre tú y el toro. Nunca le des la espalda y nunca trabajes cerca de él solo. Planea tu salida antes de entrar y usa una vara para toros o una sujeción adecuada cuando haya que manejarlo. No trates a un toro como mascota ni intentes desafiarlo con la mirada."
   ],
   "rq": "Ayer aprendiste sobre el trabajo cerca de toros lecheros. ¿Cuál es la regla más segura para trabajar cerca de un toro, incluso uno “manso”?",
   "ro": [
    "Nunca confiar en un toro: mantener una barrera o ruta de escape, no darle la espalda, no trabajar solo y usar una vara para toros o sujeción al manejarlo",
    "Un toro criado a mano es seguro; trátalo como mascota",
    "Desafiar al toro con la mirada para que sepa quién manda",
    "Trabajar solo y en silencio para que el toro esté tranquilo"
   ],
   "rc": 0,
   "re": "Los toros lecheros son impredecibles sin importar cómo se criaron. Mantén una barrera entre tú y el toro, nunca le des la espalda, trabaja con un compañero, planea una salida y usa una sujeción adecuada."
  }
 },
 {
  "d": 8,
  "en": {
   "t": "Lockout and Tagout",
   "l": [
    "Turning off a wall switch is not enough to make a machine safe to work on. Someone who does not know you are there can switch it back on, a control circuit can fail, or stored energy in springs, chains, belts or hydraulics can make the machine move. Barn cleaners, alley scrapers, augers and conveyors cause severe injuries this way.",
    "Lockout/tagout means the person doing the work controls the power. Shut the machine down, put your own lock and tag on the power source, and release or block any stored energy. Then try the start switch to prove the machine cannot move before you reach in. Remove your lock only when the work is finished and everyone is clear."
   ],
   "rq": "Yesterday's lesson was about lockout/tagout. A barn alley scraper jams. What must you do before reaching in to free it by hand?",
   "ro": [
    "Flip the wall switch off and ask a coworker to watch it",
    "Unplug nothing; just work quickly",
    "Lock and tag the power source with your own lock, release or block stored energy, then try the start switch to verify it will not move",
    "Turn it off at the breaker only if someone else is nearby"
   ],
   "rc": 2,
   "re": "Lockout/tagout puts the power under the control of the person doing the work: your own lock and tag, stored energy released, and a test start to verify the machine cannot move."
  },
  "es": {
   "t": "Bloqueo y etiquetado",
   "l": [
    "Apagar un interruptor de pared no basta para que una máquina sea segura para trabajar en ella. Alguien que no sabe que estás ahí puede volver a encenderla, un circuito de control puede fallar, o la energía almacenada en resortes, cadenas, bandas o sistemas hidráulicos puede hacer que la máquina se mueva. Los limpiadores de establo, raspadores de pasillo, sinfines y transportadores causan lesiones graves de esta manera.",
    "El bloqueo y etiquetado (lockout/tagout) significa que la persona que hace el trabajo controla la energía. Apaga la máquina, pon tu propio candado y tu etiqueta en la fuente de energía, y libera o bloquea cualquier energía almacenada. Luego prueba el interruptor de arranque para comprobar que la máquina no puede moverse antes de meter la mano. Quita tu candado solo cuando el trabajo esté terminado y todos estén fuera de peligro."
   ],
   "rq": "La lección de ayer fue sobre el bloqueo y etiquetado. Un raspador de pasillo se atasca. ¿Qué debes hacer antes de meter la mano para liberarlo?",
   "ro": [
    "Apagar el interruptor de pared y pedirle a un compañero que lo vigile",
    "No desconectar nada; solo trabajar rápido",
    "Bloquear y etiquetar la fuente de energía con tu propio candado, liberar o bloquear la energía almacenada y luego probar el interruptor de arranque para verificar que no se moverá",
    "Apagarlo en el tablero solo si hay alguien más cerca"
   ],
   "rc": 2,
   "re": "El bloqueo y etiquetado pone la energía bajo el control de quien hace el trabajo: tu propio candado y etiqueta, la energía almacenada liberada y una prueba de arranque para verificar que la máquina no puede moverse."
  }
 },
 {
  "d": 9,
  "en": {
   "t": "Slips, Trips and Falls",
   "l": [
    "Slips and falls are among the most common injuries on a dairy farm. Parlors, holding areas and alleys are wet much of the day, and water, manure, milk and feed make concrete slick. Hoses left across walkways and clutter in aisles add tripping hazards.",
    "Wear boots with deep, non-slip tread, and replace them when the tread wears smooth. Keep floors grooved or textured, clean and draining well, and squeegee standing water and manure away as you go instead of leaving it for later. Coil hoses or put them on reels and hooks. Walk, don't run, and keep walkways well lit."
   ],
   "rq": "Yesterday you learned about slips and falls. Which combination best prevents slips and falls in a wet parlor and alleys?",
   "ro": [
    "Smooth-soled boots for easy cleaning and hoses left along the wall",
    "Deep-tread non-slip boots, grooved and clean flooring, standing water and manure squeegeed away, hoses coiled, and walking instead of running",
    "Running to finish faster before the floor gets wet",
    "Spraying more water to wash spills toward the drain while working"
   ],
   "rc": 1,
   "re": "Falls are among the most common farm injuries. Wear deep-tread boots, keep floors grooved, clean and drained, put hoses away, and walk."
  },
  "es": {
   "t": "Resbalones, tropiezos y caídas",
   "l": [
    "Los resbalones y las caídas están entre las lesiones más comunes en una granja lechera. Las salas de ordeño, las áreas de espera y los pasillos están mojados gran parte del día, y el agua, el estiércol, la leche y el alimento hacen resbaloso el concreto. Las mangueras dejadas en los pasillos y el desorden agregan riesgos de tropiezo.",
    "Usa botas con suela profunda y antiderrapante, y reemplázalas cuando la suela se desgaste. Mantén los pisos ranurados o con textura, limpios y con buen drenaje, y retira con jalador el agua estancada y el estiércol a medida que trabajas, en lugar de dejarlos para después. Enrolla las mangueras o ponlas en carretes y ganchos. Camina, no corras, y mantén bien iluminados los pasillos."
   ],
   "rq": "Ayer aprendiste sobre resbalones y caídas. ¿Qué combinación previene mejor los resbalones y caídas en una sala de ordeño y pasillos mojados?",
   "ro": [
    "Botas de suela lisa para limpiarlas fácil y mangueras dejadas junto a la pared",
    "Botas antiderrapantes de suela profunda, piso ranurado y limpio, agua estancada y estiércol retirados con jalador, mangueras enrolladas y caminar en lugar de correr",
    "Correr para terminar más rápido antes de que el piso se moje",
    "Rociar más agua para empujar los derrames hacia el drenaje mientras trabajas"
   ],
   "rc": 1,
   "re": "Las caídas están entre las lesiones más comunes en la granja. Usa botas de suela profunda, mantén los pisos ranurados, limpios y drenados, guarda las mangueras y camina."
  }
 },
 {
  "d": 10,
  "en": {
   "t": "Chemical Protection and Eyewash",
   "l": [
    "Concentrated sanitizers, acids and alkalis used in the milk house can burn skin and permanently damage eyes in seconds. A splash can happen when pouring, mixing or carrying chemicals, or when a line or fitting leaks. Ordinary glasses and cotton clothing do not protect you; cotton soaks the chemical and holds it against the skin.",
    "Before you handle concentrated chemicals, put on splash goggles or a face shield, chemical-resistant gloves and a chemical-resistant apron. Know where the product's safety data sheet (SDS) is kept. Make sure a working eyewash station is within about 10 seconds' reach, roughly 55 feet, with a clear path to it. If a chemical gets in your eyes, flush them with water for at least 15 minutes and get medical help."
   ],
   "rq": "Yesterday's lesson was about chemical protection. What should be in place before mixing concentrated acid sanitizer in the milk house?",
   "ro": [
    "Regular eyeglasses, cotton gloves and a bucket of water nearby",
    "Chemical gloves only; eye protection is needed only for acids",
    "Nothing special if you pour slowly",
    "Splash goggles or a face shield, chemical-resistant gloves and apron, the product's SDS, and a working eyewash within a few seconds' reach"
   ],
   "rc": 3,
   "re": "Concentrates can burn skin and permanently injure eyes in seconds. Use splash eye protection, chemical-resistant gloves and apron, keep the SDS handy, and have an eyewash within about 10 seconds."
  },
  "es": {
   "t": "Protección contra químicos y lavaojos",
   "l": [
    "Los sanitizantes, ácidos y álcalis concentrados que se usan en la sala de leche pueden quemar la piel y dañar los ojos de forma permanente en segundos. Una salpicadura puede ocurrir al verter, mezclar o cargar químicos, o cuando una línea o conexión tiene una fuga. Los lentes comunes y la ropa de algodón no te protegen; el algodón absorbe el químico y lo mantiene contra la piel.",
    "Antes de manejar químicos concentrados, ponte gafas contra salpicaduras o una careta, guantes resistentes a químicos y un delantal resistente a químicos. Sabe dónde se guarda la hoja de datos de seguridad (SDS) del producto. Asegúrate de que haya un lavaojos que funcione a unos 10 segundos de distancia, aproximadamente 17 metros, con el camino libre. Si un químico te entra en los ojos, enjuágalos con agua durante al menos 15 minutos y busca atención médica."
   ],
   "rq": "La lección de ayer fue sobre la protección contra químicos. ¿Qué debe estar listo antes de mezclar sanitizante ácido concentrado en la sala de leche?",
   "ro": [
    "Lentes comunes, guantes de algodón y una cubeta de agua cerca",
    "Solo guantes para químicos; la protección ocular solo se necesita con ácidos",
    "Nada especial si viertes despacio",
    "Gafas contra salpicaduras o careta, guantes y delantal resistentes a químicos, la SDS del producto y un lavaojos que funcione a pocos segundos de distancia"
   ],
   "rc": 3,
   "re": "Los concentrados pueden quemar la piel y dañar los ojos de forma permanente en segundos. Usa protección ocular contra salpicaduras, guantes y delantal resistentes a químicos, ten la SDS a la mano y un lavaojos a unos 10 segundos."
  }
 },
 {
  "d": 11,
  "en": {
   "t": "Bunker Silo Faces",
   "l": [
    "A silage face in a bunker or pile can be many feet tall, and it can collapse without warning. Tons of silage can fall in seconds and bury a person, a vehicle or a child. Digging a notch at the bottom, called undercutting, makes the overhang above much more likely to fall.",
    "Never undercut the face. Remove silage from the top down, shaving it in layers and keeping the face sloped. Keep people and equipment out of the fall zone at the base of the face, and never park, stand or work there. Keep children well away from silage piles, and use equipment that lets the operator stay in a protected cab."
   ],
   "rq": "Yesterday you learned about bunker silo faces. Why is undercutting a silage face dangerous, and what is the right way to remove silage?",
   "ro": [
    "It is fine if done quickly with a loader",
    "The face only falls when wet, so undercutting is safe in dry weather",
    "Undercutting makes the overhang more likely to collapse; remove silage from the top down in layers, keep the face sloped, and keep people out of the fall zone",
    "Undercutting is safe as long as nobody stands directly under the bucket"
   ],
   "rc": 2,
   "re": "A silage face can collapse without warning, and undercutting makes it more likely. Shave from the top down, keep the face sloped, and stay out of the fall zone."
  },
  "es": {
   "t": "Frentes de silos búnker",
   "l": [
    "El frente de ensilaje de un búnker o una pila puede tener varios metros de alto y derrumbarse sin aviso. Toneladas de ensilaje pueden caer en segundos y sepultar a una persona, un vehículo o un niño. Cavar una muesca en la base, es decir, socavar el frente, hace mucho más probable que caiga la parte de arriba que queda en voladizo.",
    "Nunca socaves el frente. Retira el ensilaje de arriba hacia abajo, rebajándolo en capas y manteniendo el frente inclinado. Mantén a las personas y al equipo fuera de la zona de caída en la base del frente, y nunca te estaciones, te pares ni trabajes ahí. Mantén a los niños lejos de las pilas de ensilaje y usa equipo que permita al operador quedarse en una cabina protegida."
   ],
   "rq": "Ayer aprendiste sobre los frentes de silos búnker. ¿Por qué es peligroso socavar un frente de ensilaje, y cuál es la forma correcta de retirar el ensilaje?",
   "ro": [
    "Está bien si se hace rápido con un cargador",
    "El frente solo cae cuando está mojado, así que socavar es seguro en clima seco",
    "Socavar hace más probable que se derrumbe la parte en voladizo; retira el ensilaje de arriba hacia abajo en capas, mantén el frente inclinado y mantén a las personas fuera de la zona de caída",
    "Socavar es seguro mientras nadie esté justo debajo del cucharón"
   ],
   "rc": 2,
   "re": "Un frente de ensilaje puede derrumbarse sin aviso, y socavarlo lo hace más probable. Rebaja de arriba hacia abajo, mantén el frente inclinado y mantente fuera de la zona de caída."
  }
 },
 {
  "d": 12,
  "en": {
   "t": "Getting Out of a Skid Steer Safely",
   "l": [
    "Skid steers and loaders are often used to move bales, feed and manure, and operators sometimes climb out to open a gate or fix something while the bucket is raised. If the loader arms drop, the bucket or load can crush a person getting out or standing underneath. The seat bar and interlocks are built to stop the machine from moving when the operator is not seated.",
    "To get out safely, lower the loader arms and bucket fully to the ground, set the parking brake and stop the engine. Exit only after the restraint bar is raised and everything has stopped. Never bypass the seat bar or interlocks, never carry loads high while moving, and never stand or work under raised arms or a raised load."
   ],
   "rq": "Yesterday's lesson was about skid steers. What is the safe way to get out of a skid steer when the bucket is raised?",
   "ro": [
    "Climb out under the raised arms quickly while the engine idles",
    "Raise the seat bar and step out while the bucket stays up",
    "Lower the loader arms and bucket fully to the ground, set the brake, stop the engine, and exit only when everything has stopped",
    "Have someone hold the bucket up while you get out"
   ],
   "rc": 2,
   "re": "Raised arms and loads can drop on a person exiting below them. Lower the arms to the ground, park, stop the engine, then exit, and never bypass the seat-bar interlock."
  },
  "es": {
   "t": "Salir de la minicargadora con seguridad",
   "l": [
    "Las minicargadoras y los cargadores se usan a menudo para mover pacas, alimento y estiércol, y a veces los operadores bajan para abrir una puerta o arreglar algo mientras el cucharón está levantado. Si los brazos del cargador bajan, el cucharón o la carga pueden aplastar a una persona que sale o que está debajo. La barra del asiento y los interbloqueos están diseñados para impedir que la máquina se mueva cuando el operador no está sentado.",
    "Para salir con seguridad, baja por completo los brazos del cargador y el cucharón hasta el suelo, pon el freno de estacionamiento y apaga el motor. Sal solo después de levantar la barra de sujeción y de que todo se haya detenido. Nunca anules la barra del asiento ni los interbloqueos, nunca lleves cargas altas mientras te mueves y nunca te pares ni trabajes debajo de brazos o cargas levantadas."
   ],
   "rq": "La lección de ayer fue sobre las minicargadoras. ¿Cuál es la forma segura de salir de una minicargadora cuando el cucharón está levantado?",
   "ro": [
    "Salir rápido por debajo de los brazos levantados mientras el motor está en ralentí",
    "Levantar la barra del asiento y salir mientras el cucharón sigue arriba",
    "Bajar por completo los brazos y el cucharón hasta el suelo, poner el freno, apagar el motor y salir solo cuando todo se haya detenido",
    "Pedirle a alguien que sostenga el cucharón arriba mientras sales"
   ],
   "rc": 2,
   "re": "Los brazos y cargas levantados pueden caer sobre una persona que sale por debajo. Baja los brazos al suelo, estaciona, apaga el motor y luego sal, y nunca anules el interbloqueo de la barra del asiento."
  }
 },
 {
  "d": 13,
  "en": {
   "t": "High-Pressure Hydraulic Injection",
   "l": [
    "Hydraulic systems on loaders, tractors and balers run at very high pressure. A tiny pinhole leak in a hose can shoot a thin stream of fluid strong enough to pierce skin and inject oil deep into the tissue. The injury often looks like a small prick with a drop of oil and barely hurts at first, so people ignore it.",
    "A hydraulic injection injury is a surgical emergency. The fluid spreads through tissue and can cause severe damage, infection or amputation if it is not treated quickly. Go to the emergency room right away and tell the staff it was a high-pressure injection injury. Never use your hand to check for leaks; relieve the pressure and use a piece of cardboard or wood instead."
   ],
   "rq": "Yesterday you learned about hydraulic leaks. A pinhole hydraulic leak pricks a worker's skin and barely hurts. What should happen?",
   "ro": [
    "Wash it and keep working; see a doctor only if it swells",
    "Squeeze out the oil and bandage it",
    "Wait a day to see if it gets worse",
    "Treat it as a surgical emergency: go to the emergency room immediately and say it was a high-pressure injection injury"
   ],
   "rc": 3,
   "re": "High-pressure fluid can pierce skin and spread through tissue, causing serious damage or amputation, even when the wound looks minor. Get emergency care immediately."
  },
  "es": {
   "t": "Inyección hidráulica a alta presión",
   "l": [
    "Los sistemas hidráulicos de cargadores, tractores y empacadoras funcionan a muy alta presión. Una fuga diminuta, del tamaño de un poro, en una manguera puede lanzar un chorro fino de fluido con fuerza suficiente para atravesar la piel e inyectar aceite profundamente en el tejido. La lesión suele verse como un pequeño piquete con una gota de aceite y al principio casi no duele, así que la gente la ignora.",
    "Una lesión por inyección hidráulica es una emergencia quirúrgica. El fluido se extiende por el tejido y puede causar daño grave, infección o amputación si no se trata rápido. Ve de inmediato a la sala de emergencias y dile al personal que fue una lesión por inyección a alta presión. Nunca uses la mano para buscar fugas; libera la presión y usa un pedazo de cartón o madera."
   ],
   "rq": "Ayer aprendiste sobre las fugas hidráulicas. Una fuga hidráulica diminuta pica la piel de un trabajador y casi no duele. ¿Qué se debe hacer?",
   "ro": [
    "Lavarla y seguir trabajando; ver al médico solo si se hincha",
    "Exprimir el aceite y vendarla",
    "Esperar un día para ver si empeora",
    "Tratarla como emergencia quirúrgica: ir de inmediato a la sala de emergencias y decir que fue una lesión por inyección a alta presión"
   ],
   "rc": 3,
   "re": "El fluido a alta presión puede atravesar la piel y extenderse por el tejido, causando daño grave o amputación, aunque la herida parezca leve. Busca atención de emergencia de inmediato."
  }
 },
 {
  "d": 14,
  "en": {
   "t": "Flowing Grain and Feed",
   "l": [
    "Grain, ground feed and commodities can flow like quicksand. When material is being unloaded from below, a person standing on it can be pulled under in seconds and suffocate. Feed can also crust over and form a bridge with an empty space underneath; the bridge can collapse under a person's weight.",
    "Never walk on stored grain or feed, and never enter a bin to break up a bridge or crust while unloading equipment is running. Lock out and tag all unloading equipment first. Break bridges from outside with a long pole. If anyone must enter, use a harness and lifeline with a trained attendant outside, and never enter alone."
   ],
   "rq": "Yesterday's lesson was about flowing grain and feed. A feed bin is bridged and the unloading auger is running. What is the main hazard and the safe action?",
   "ro": [
    "Dust only; wear a mask and step in",
    "Flowing material can bury a person in seconds; lock out all unloading equipment first, then use a harness and lifeline with an outside attendant, and never enter alone",
    "Walking on the surface compacts it safely",
    "Keep the auger running so the feed stays loose while you break the bridge"
   ],
   "rc": 1,
   "re": "Grain and feed flow like quicksand and can bury a person in seconds. Lock out unloading equipment, never walk on stored feed, and use a harness, lifeline and attendant if entry is unavoidable."
  },
  "es": {
   "t": "Grano y alimento en movimiento",
   "l": [
    "El grano, el alimento molido y otros ingredientes pueden fluir como arena movediza. Cuando el material se descarga desde abajo, una persona parada encima puede ser jalada hacia abajo en segundos y asfixiarse. El alimento también puede formar una costra o un puente con un espacio vacío debajo; el puente puede derrumbarse bajo el peso de una persona.",
    "Nunca camines sobre grano o alimento almacenado, y nunca entres a un silo para romper un puente o una costra mientras el equipo de descarga está funcionando. Primero bloquea y etiqueta todo el equipo de descarga. Rompe los puentes desde afuera con una pértiga larga. Si alguien tiene que entrar, usa arnés y cuerda de vida con un vigilante capacitado afuera, y nunca entres solo."
   ],
   "rq": "La lección de ayer fue sobre el grano y el alimento en movimiento. Un silo de alimento formó un puente y el sinfín de descarga está funcionando. ¿Cuál es el riesgo principal y la acción segura?",
   "ro": [
    "Solo polvo; usar mascarilla y entrar",
    "El material que fluye puede sepultar a una persona en segundos; primero bloquear todo el equipo de descarga, luego usar arnés y cuerda de vida con un vigilante afuera, y nunca entrar solo",
    "Caminar sobre la superficie lo compacta sin riesgo",
    "Dejar el sinfín funcionando para que el alimento siga suelto mientras rompes el puente"
   ],
   "rc": 1,
   "re": "El grano y el alimento fluyen como arena movediza y pueden sepultar a una persona en segundos. Bloquea el equipo de descarga, nunca camines sobre el alimento almacenado y usa arnés, cuerda de vida y vigilante si es inevitable entrar."
  }
 },
 {
  "d": 15,
  "en": {
   "t": "Stray Voltage and Tingles",
   "l": [
    "Milking parlors have wet floors, metal stalls and rails, and animals standing in water, so they are high-risk places for electric shock. If you feel a tingle when you touch a metal rail or pipe with a wet hand, that is a warning sign of an electrical fault or stray voltage. Cows are more sensitive than people; cows balking at certain stalls, kicking or giving less milk can be signs of stray voltage.",
    "Take any tingle seriously. Stop using the affected equipment and have a qualified electrician test and correct the problem, including ground-fault circuit interrupter (GFCI) protection and bonding of metal parts. Keep wiring and cords in good condition. Never ignore a tingle, never spray more water on it, and never tape over damaged wiring."
   ],
   "rq": "Yesterday you learned about stray voltage. A worker feels a tingle from a metal rail in the parlor, and cows balk at certain stalls. What is the right response?",
   "ro": [
    "It is static from dry air; ignore it",
    "Spray more water on the floor to ground it",
    "Treat it as a possible electrical fault or stray voltage; stop using the affected equipment and have a qualified electrician test and fix it, including GFCI protection and bonding",
    "Wear dry gloves and keep milking"
   ],
   "rc": 2,
   "re": "A tingle means a fault. Stop using the equipment and have a qualified electrician test and correct it, with GFCI protection and bonding of metal parts."
  },
  "es": {
   "t": "Voltaje parásito y cosquilleos",
   "l": [
    "Las salas de ordeño tienen pisos mojados, cubículos y barandales metálicos, y animales parados en agua, así que son lugares de alto riesgo de descarga eléctrica. Si sientes un cosquilleo al tocar un barandal o tubo metálico con la mano mojada, es una señal de advertencia de una falla eléctrica o de voltaje parásito. Las vacas son más sensibles que las personas; que las vacas se resistan a entrar en ciertos lugares, pateen o den menos leche puede ser señal de voltaje parásito.",
    "Toma en serio cualquier cosquilleo. Deja de usar el equipo afectado y pide a un electricista calificado que revise y corrija el problema, incluyendo la protección con interruptor de falla a tierra (GFCI) y la conexión equipotencial de las partes metálicas. Mantén el cableado y las extensiones en buen estado. Nunca ignores un cosquilleo, nunca le eches más agua y nunca tapes con cinta un cable dañado."
   ],
   "rq": "Ayer aprendiste sobre el voltaje parásito. Un trabajador siente un cosquilleo en un barandal metálico de la sala de ordeño, y las vacas se resisten a entrar en ciertos lugares. ¿Cuál es la respuesta correcta?",
   "ro": [
    "Es estática por el aire seco; ignorarlo",
    "Rociar más agua en el piso para hacer tierra",
    "Tomarlo como una posible falla eléctrica o voltaje parásito; dejar de usar el equipo afectado y que un electricista calificado lo revise y corrija, incluyendo protección GFCI y conexión equipotencial",
    "Usar guantes secos y seguir ordeñando"
   ],
   "rc": 2,
   "re": "Un cosquilleo significa una falla. Deja de usar el equipo y pide a un electricista calificado que lo revise y corrija, con protección GFCI y conexión equipotencial de las partes metálicas."
  }
 },
 {
  "d": 16,
  "en": {
   "t": "Hoof-Trimming Chutes and Pinch Points",
   "l": [
    "Hoof-trimming chutes hold a cow with gates, a head catch and belly straps. These parts move with force and can crush fingers, hands and arms in pinch points. A cow that is stressed or in pain can thrash, kick or struggle, which makes the moving parts even more dangerous.",
    "Follow the manufacturer's instructions for the chute. Keep your hands and body clear of gates, the head catch and straps while they move, and operate the controls from a place where you can see the cow and the chute clearly. Use two people when raising a leg, and keep the exit path clear. Never leave a restrained cow unattended, and never bypass or defeat a latch or safety lock."
   ],
   "rq": "Yesterday's lesson was about trimming chutes. Which habit best prevents crush and pinch injuries when working a cow in a hoof-trimming chute?",
   "ro": [
    "Keep hands and body clear of gate, head-catch and strap pinch points while they move, operate controls from a place with a clear view, and never leave a restrained cow unattended",
    "Reach through the head gate to steady her nose while it closes",
    "Bypass the latch so the gate releases faster",
    "Leave the cow restrained while you go get tools"
   ],
   "rc": 0,
   "re": "Chute gates, head catches and straps can crush fingers and arms. Keep hands out of pinch points, keep a clear view, never leave a restrained cow unattended, and never defeat a latch."
  },
  "es": {
   "t": "Trampas de despezuñado y puntos de pellizco",
   "l": [
    "Las trampas de despezuñado sujetan a la vaca con puertas, un cepo para la cabeza y correas para el vientre. Estas partes se mueven con fuerza y pueden aplastar dedos, manos y brazos en los puntos de pellizco. Una vaca estresada o con dolor puede patalear, patear o forcejear, lo que hace aún más peligrosas las partes móviles.",
    "Sigue las instrucciones del fabricante de la trampa. Mantén las manos y el cuerpo lejos de las puertas, el cepo y las correas mientras se mueven, y opera los controles desde un lugar donde puedas ver claramente a la vaca y la trampa. Trabaja con dos personas al levantar una pata y deja libre la ruta de salida. Nunca dejes sola a una vaca sujetada, y nunca anules ni desactives un seguro o candado de seguridad."
   ],
   "rq": "La lección de ayer fue sobre las trampas de despezuñado. ¿Qué hábito previene mejor las lesiones por aplastamiento y pellizco al trabajar una vaca en una trampa de despezuñado?",
   "ro": [
    "Mantener las manos y el cuerpo lejos de los puntos de pellizco de puertas, cepo y correas mientras se mueven, operar los controles desde un lugar con buena vista y nunca dejar sola a una vaca sujetada",
    "Meter la mano por el cepo para sostenerle la nariz mientras se cierra",
    "Anular el seguro para que la puerta se abra más rápido",
    "Dejar a la vaca sujetada mientras vas por herramientas"
   ],
   "rc": 0,
   "re": "Las puertas, el cepo y las correas pueden aplastar dedos y brazos. Mantén las manos fuera de los puntos de pellizco, mantén buena vista, nunca dejes sola a una vaca sujetada y nunca anules un seguro."
  }
 },
 {
  "d": 17,
  "en": {
   "t": "Needle-Sticks with Animal Medicines",
   "l": [
    "Workers who vaccinate and treat cattle can accidentally stick themselves with a needle. Some animal drugs are dangerous to people. Tilmicosin, an antibiotic used in cattle, can be fatal if injected into a person because it affects the heart. Prostaglandin products can cause miscarriage or asthma attacks, so pregnant workers should not handle them.",
    "If you are stuck with a needle that held tilmicosin, treat it as an emergency: go to the emergency room immediately and take the product label or bottle with you. Do not wait to see if symptoms appear. Prevent needle-sticks by restraining the animal well, handling sharps carefully, never recapping needles carelessly, putting used needles in a sharps container, and wearing gloves."
   ],
   "rq": "Yesterday you learned about needle-sticks. A worker sticks herself with a syringe that contained tilmicosin. What is the correct response?",
   "ro": [
    "Wash the spot and watch for symptoms for a day",
    "Squeeze the wound and put on a bandage",
    "Finish the shift and mention it to the manager later",
    "Treat it as an emergency: go to the emergency room immediately and take the product label or bottle; do not wait for symptoms"
   ],
   "rc": 3,
   "re": "Tilmicosin injected into a person can be fatal because it affects the heart. Go to the emergency room immediately with the label; do not wait for symptoms."
  },
  "es": {
   "t": "Piquetes de aguja con medicamentos para animales",
   "l": [
    "Los trabajadores que vacunan y tratan al ganado pueden picarse accidentalmente con una aguja. Algunos medicamentos para animales son peligrosos para las personas. La tilmicosina, un antibiótico usado en el ganado, puede ser mortal si se inyecta en una persona porque afecta el corazón. Los productos con prostaglandinas pueden causar aborto espontáneo o crisis de asma, así que las trabajadoras embarazadas no deben manejarlos.",
    "Si te picas con una aguja que contenía tilmicosina, trátalo como una emergencia: ve de inmediato a la sala de emergencias y lleva contigo la etiqueta o el frasco del producto. No esperes a ver si aparecen síntomas. Para prevenir piquetes, sujeta bien al animal, maneja los objetos punzantes con cuidado, no vuelvas a tapar las agujas sin cuidado, pon las agujas usadas en un contenedor para punzocortantes y usa guantes."
   ],
   "rq": "Ayer aprendiste sobre los piquetes de aguja. Una trabajadora se pica con una jeringa que contenía tilmicosina. ¿Cuál es la respuesta correcta?",
   "ro": [
    "Lavar la zona y observar si hay síntomas durante un día",
    "Apretar la herida y poner una venda",
    "Terminar el turno y comentárselo al encargado después",
    "Tratarlo como emergencia: ir de inmediato a la sala de emergencias y llevar la etiqueta o el frasco del producto; no esperar a tener síntomas"
   ],
   "rc": 3,
   "re": "La tilmicosina inyectada en una persona puede ser mortal porque afecta el corazón. Ve de inmediato a la sala de emergencias con la etiqueta; no esperes a tener síntomas."
  }
 },
 {
  "d": 18,
  "en": {
   "t": "Hitch Only to the Drawbar",
   "l": [
    "When a tractor pulls a heavy load, the pulling point matters. If the chain is attached above the drawbar, such as to the rear axle housing, the seat bracket or the top link, the pull creates leverage that lifts the front of the tractor. The tractor pivots backward on its rear axle and can flip over in seconds, faster than the operator can react.",
    "Always hitch to the drawbar, which is below axle height, and pull from the front of the stuck load when possible. Use a chain or strap rated strong enough for the pull. Start slowly and smoothly rather than jerking. If the front wheels start to lift, let off the clutch or ease off the throttle and back out."
   ],
   "rq": "Yesterday's lesson was about hitching. Why is it dangerous to pull a heavy load with a chain wrapped around the tractor's rear axle housing?",
   "ro": [
    "The chain might scratch the paint",
    "Pulling from above drawbar height creates leverage that can flip the tractor over backward in seconds; hitch only to the drawbar, below axle height",
    "It is only dangerous on hills",
    "The axle is too low, so the load will not move"
   ],
   "rc": 1,
   "re": "A hitch point above the drawbar lets the pull lift the front end, and the tractor can flip backward in seconds. Hitch only to the drawbar and start slowly."
  },
  "es": {
   "t": "Engancha solo a la barra de tiro",
   "l": [
    "Cuando un tractor jala una carga pesada, importa el punto de enganche. Si la cadena se sujeta por encima de la barra de tiro, por ejemplo a la carcasa del eje trasero, al soporte del asiento o al tercer punto, el jalón crea una palanca que levanta el frente del tractor. El tractor gira hacia atrás sobre el eje trasero y puede volcarse en segundos, más rápido de lo que el operador puede reaccionar.",
    "Engancha siempre a la barra de tiro, que está por debajo de la altura del eje, y si es posible jala desde el frente de la carga atascada. Usa una cadena o correa con resistencia suficiente para el jalón. Arranca despacio y con suavidad, sin tirones. Si las ruedas delanteras empiezan a levantarse, suelta el embrague o baja la aceleración y retrocede."
   ],
   "rq": "La lección de ayer fue sobre el enganche. ¿Por qué es peligroso jalar una carga pesada con una cadena enrollada en la carcasa del eje trasero del tractor?",
   "ro": [
    "La cadena podría rayar la pintura",
    "Jalar desde arriba de la barra de tiro crea una palanca que puede volcar el tractor hacia atrás en segundos; engancha solo a la barra de tiro, por debajo de la altura del eje",
    "Solo es peligroso en las colinas",
    "El eje está muy bajo, así que la carga no se moverá"
   ],
   "rc": 1,
   "re": "Un punto de enganche por encima de la barra de tiro permite que el jalón levante el frente, y el tractor puede volcarse hacia atrás en segundos. Engancha solo a la barra de tiro y arranca despacio."
  }
 },
 {
  "d": 19,
  "en": {
   "t": "Mixer Wagons and Wrapped Twine",
   "l": [
    "TMR mixer wagons have large augers with sharp knives that cut and mix feed. Twine, net wrap and plastic from bales often wrap around the auger. If someone reaches in or climbs into the mixer to cut it loose while the machine is connected to power, the auger can catch clothing or a hand with enough force to cause amputation or death.",
    "To clear twine, disengage the PTO, shut off the tractor, remove the key, and wait until all motion has stopped. Only then cut or pull the twine free. Never reach into or climb into a running mixer, and keep all guards in place. Cutting twine and wrap off bales before they go into the mixer reduces the problem."
   ],
   "rq": "Yesterday you learned about mixer wagons. Twine is wrapped around a mixer auger and the PTO is still turning. What should be done?",
   "ro": [
    "Disengage the PTO, shut off the tractor, remove the key, wait for all motion to stop, and only then clear the twine; never reach or climb into a running mixer",
    "Pull the twine off quickly while the auger turns slowly",
    "Climb into the mixer while a coworker holds the PTO lever",
    "Reverse the PTO and reach in as it slows down"
   ],
   "rc": 0,
   "re": "Mixer augers and knives can catch clothing or a hand and cause amputation or death. Shut down, remove the key, wait for motion to stop, and keep guards in place."
  },
  "es": {
   "t": "Carros mezcladores y cordeles enrollados",
   "l": [
    "Los carros mezcladores de ración total (TMR) tienen sinfines grandes con cuchillas afiladas que cortan y mezclan el alimento. El cordel, la malla y el plástico de las pacas suelen enrollarse en el sinfín. Si alguien mete la mano o se sube al mezclador para cortarlo mientras la máquina está conectada a la potencia, el sinfín puede atrapar la ropa o una mano con fuerza suficiente para causar una amputación o la muerte.",
    "Para quitar el cordel, desconecta la TDF, apaga el tractor, quita la llave y espera a que todo movimiento se detenga. Solo entonces corta o saca el cordel. Nunca metas la mano ni te subas a un mezclador en marcha, y mantén todas las protecciones en su lugar. Quitar el cordel y la envoltura de las pacas antes de meterlas al mezclador reduce el problema."
   ],
   "rq": "Ayer aprendiste sobre los carros mezcladores. Hay cordel enrollado en el sinfín de un mezclador y la TDF sigue girando. ¿Qué se debe hacer?",
   "ro": [
    "Desconectar la TDF, apagar el tractor, quitar la llave, esperar a que todo se detenga y solo entonces quitar el cordel; nunca meter la mano ni subirse a un mezclador en marcha",
    "Sacar el cordel rápido mientras el sinfín gira despacio",
    "Subirse al mezclador mientras un compañero sostiene la palanca de la TDF",
    "Invertir la TDF y meter la mano mientras baja la velocidad"
   ],
   "rc": 0,
   "re": "Los sinfines y cuchillas del mezclador pueden atrapar ropa o una mano y causar una amputación o la muerte. Apaga, quita la llave, espera a que todo se detenga y mantén las protecciones en su lugar."
  }
 },
 {
  "d": 20,
  "en": {
   "t": "Bulk Milk Tanks Are Confined Spaces",
   "l": [
    "A bulk milk tank has a small opening and limited ways in and out, so it is a confined space. After a chlorinated or acid wash, chemical residue and vapors can remain inside. The tank also has an agitator and is connected to wash pumps that could start while someone is inside.",
    "Before anyone climbs in, lock out and tag the agitator and wash pumps. Rinse out chemical residue and ventilate the tank. Keep a trained attendant outside the whole time; the attendant watches and can call for help but must never go in to attempt a rescue. Never enter a tank alone."
   ],
   "rq": "Yesterday's lesson was about bulk milk tanks. A worker must climb into a bulk tank to scrub it after a chlorinated wash. Which rule applies?",
   "ro": [
    "Go in quickly before the vapors build up",
    "Leave the agitator connected so it can be used to help clean",
    "Treat it as a confined space: lock out the agitator and wash pumps, rinse out chemical residue and ventilate, keep an attendant outside, and never enter alone",
    "Wear a dust mask and have someone check on you every hour"
   ],
   "rc": 2,
   "re": "Bulk tanks are confined spaces that can hold chemical vapors and have agitators that can start. Lock out the agitator and pumps, ventilate, keep an attendant outside, and never enter alone."
  },
  "es": {
   "t": "Los tanques de leche son espacios confinados",
   "l": [
    "Un tanque de leche tiene una abertura pequeña y pocas formas de entrar y salir, así que es un espacio confinado. Después de un lavado con cloro o ácido, pueden quedar adentro residuos y vapores químicos. El tanque también tiene un agitador y está conectado a bombas de lavado que podrían arrancar mientras alguien está adentro.",
    "Antes de que alguien entre, bloquea y etiqueta el agitador y las bombas de lavado. Enjuaga los residuos químicos y ventila el tanque. Mantén a un vigilante capacitado afuera todo el tiempo; el vigilante observa y puede pedir ayuda, pero nunca debe entrar para intentar un rescate. Nunca entres solo a un tanque."
   ],
   "rq": "La lección de ayer fue sobre los tanques de leche. Un trabajador debe entrar a un tanque de leche para tallarlo después de un lavado con cloro. ¿Qué regla aplica?",
   "ro": [
    "Entrar rápido antes de que se acumulen los vapores",
    "Dejar el agitador conectado para usarlo como ayuda para limpiar",
    "Tratarlo como espacio confinado: bloquear el agitador y las bombas de lavado, enjuagar los residuos químicos y ventilar, mantener un vigilante afuera y nunca entrar solo",
    "Usar una mascarilla contra polvo y que alguien te revise cada hora"
   ],
   "rc": 2,
   "re": "Los tanques de leche son espacios confinados que pueden guardar vapores químicos y tienen agitadores que pueden arrancar. Bloquea el agitador y las bombas, ventila, mantén un vigilante afuera y nunca entres solo."
  }
 },
 {
  "d": 21,
  "en": {
   "t": "Manure Pit Rescue: Don't Become the Next Victim",
   "l": [
    "When someone collapses in a manure pit or tank, the natural instinct is to climb in and pull them out. That instinct kills. The same gas that overcame the first person will overcome the rescuer, often within seconds. A large share of manure-pit deaths are would-be rescuers: the second and third victims.",
    "If a coworker collapses in a pit, call 911 right away. Do not enter. Shut off any agitation, ventilate from outside if you can do it safely, and keep everyone else back. Rescue from a pit requires trained responders with SCBA or supplied air, a harness and lifeline, and an attendant."
   ],
   "rq": "Yesterday you learned about pit rescues. A coworker collapses inside a manure pit. What should you do?",
   "ro": [
    "Climb in right away and pull them out before it is too late",
    "Call 911, do not enter, ventilate from outside if possible, and let trained rescuers with SCBA, a harness and a lifeline go in",
    "Hold your breath and go in quickly",
    "Send in a second coworker with a rope tied around the waist"
   ],
   "rc": 1,
   "re": "The gas that overcame your coworker will overcome you, and many pit deaths are rescuers. Call 911, stay out, ventilate from outside, and leave entry to trained rescuers with SCBA."
  },
  "es": {
   "t": "Rescate en la fosa de estiércol: no seas la siguiente víctima",
   "l": [
    "Cuando alguien se desploma dentro de una fosa o tanque de estiércol, el instinto natural es entrar y sacarlo. Ese instinto mata. El mismo gas que derribó a la primera persona derribará al rescatista, muchas veces en segundos. Gran parte de las muertes en fosas de estiércol son de quienes intentaron rescatar: la segunda y la tercera víctima.",
    "Si un compañero se desploma en una fosa, llama al 911 de inmediato. No entres. Apaga cualquier agitación, ventila desde afuera si puedes hacerlo sin riesgo y mantén alejados a todos los demás. El rescate en una fosa requiere personal capacitado con SCBA o aire suministrado, arnés y cuerda de vida, y un vigilante."
   ],
   "rq": "Ayer aprendiste sobre los rescates en fosas. Un compañero se desploma dentro de una fosa de estiércol. ¿Qué debes hacer?",
   "ro": [
    "Entrar de inmediato y sacarlo antes de que sea tarde",
    "Llamar al 911, no entrar, ventilar desde afuera si es posible y dejar que entren rescatistas capacitados con SCBA, arnés y cuerda de vida",
    "Aguantar la respiración y entrar rápido",
    "Mandar a otro compañero con una cuerda atada a la cintura"
   ],
   "rc": 1,
   "re": "El gas que derribó a tu compañero también te derribará, y muchas muertes en fosas son de rescatistas. Llama al 911, no entres, ventila desde afuera y deja la entrada a rescatistas capacitados con SCBA."
  }
 },
 {
  "d": 22,
  "en": {
   "t": "Silo Gas Injuries Can Show Up Later",
   "l": [
    "Nitrogen dioxide, silo gas, damages the deep parts of the lungs. A worker who spends a short time near a silo chute may cough and feel mild chest tightness, and then feel fine again. That does not mean the danger is over. Fluid can build up in the lungs, called pulmonary edema, 4 to 24 hours later, and a second lung illness can appear weeks afterward.",
    "Anyone who breathed silo gas should get a medical evaluation the same day, even if the symptoms fade, and should tell the doctor about the silo gas exposure. Do not go back to work near the silo as if nothing happened. Drinking milk is a myth and does not protect the lungs."
   ],
   "rq": "Yesterday's lesson was about delayed lung injury. After a short time near a silo chute, a worker coughs, then feels fine. What should happen?",
   "ro": [
    "Keep working; feeling fine means no harm was done",
    "Drink milk to coat the lungs",
    "Rest for an hour and return to the silo",
    "Get medical evaluation the same day even if symptoms fade; nitrogen dioxide can cause fluid in the lungs hours later and further lung damage weeks afterward"
   ],
   "rc": 3,
   "re": "Silo gas injures the deep lung, and pulmonary edema can appear 4–24 hours later. Anyone exposed should be seen by a doctor the same day and mention the silo gas."
  },
  "es": {
   "t": "Las lesiones por gas de silo pueden aparecer después",
   "l": [
    "El dióxido de nitrógeno, o gas de silo, daña la parte profunda de los pulmones. Un trabajador que pasa poco tiempo cerca del ducto de un silo puede toser y sentir una leve opresión en el pecho, y luego sentirse bien otra vez. Eso no significa que el peligro terminó. Puede acumularse líquido en los pulmones, lo que se llama edema pulmonar, de 4 a 24 horas después, y una segunda enfermedad pulmonar puede aparecer semanas más tarde.",
    "Toda persona que respiró gas de silo debe ser evaluada por un médico el mismo día, aunque los síntomas desaparezcan, y debe decirle al médico que estuvo expuesta al gas de silo. No vuelvas a trabajar cerca del silo como si nada hubiera pasado. Lo de tomar leche es un mito y no protege los pulmones."
   ],
   "rq": "La lección de ayer fue sobre la lesión pulmonar tardía. Después de poco tiempo cerca del ducto de un silo, un trabajador tose y luego se siente bien. ¿Qué se debe hacer?",
   "ro": [
    "Seguir trabajando; sentirse bien significa que no hubo daño",
    "Tomar leche para cubrir los pulmones",
    "Descansar una hora y volver al silo",
    "Hacerse una evaluación médica el mismo día aunque los síntomas desaparezcan; el dióxido de nitrógeno puede causar líquido en los pulmones horas después y más daño pulmonar semanas más tarde"
   ],
   "rc": 3,
   "re": "El gas de silo daña la parte profunda del pulmón, y el edema pulmonar puede aparecer 4–24 horas después. Toda persona expuesta debe ver a un médico el mismo día y mencionar el gas de silo."
  }
 },
 {
  "d": 23,
  "en": {
   "t": "When the Rotten-Egg Smell Disappears",
   "l": [
    "Hydrogen sulfide from manure smells like rotten eggs at low levels, so people often rely on their nose to judge the danger. That is a mistake. At around 100 parts per million, hydrogen sulfide paralyzes the sense of smell, so the rotten-egg smell suddenly disappears even though the gas is still there and more concentrated. At higher levels it can knock a person down within a breath or two.",
    "If you smell rotten eggs and the smell suddenly goes away, it may mean the concentration has risen to a dangerous level. Leave the area at once and warn others. Never use your nose as a safety test. Use a personal hydrogen sulfide gas monitor, keep areas ventilated, and stay away from manure storage when it is being disturbed."
   ],
   "rq": "Yesterday you learned about hydrogen sulfide. While pumping a lagoon, a worker smells rotten eggs, then the smell suddenly goes away. What does it mean?",
   "ro": [
    "It may mean the hydrogen sulfide concentration has risen so high it deadens the sense of smell; leave at once, don't rely on your nose, and use a gas monitor",
    "The gas has cleared and it is safe to continue",
    "The wind changed, so there is nothing to worry about",
    "It is only a normal manure smell fading"
   ],
   "rc": 0,
   "re": "Hydrogen sulfide deadens the sense of smell at around 100 ppm. If the rotten-egg smell disappears, leave at once and rely on a gas monitor, not your nose."
  },
  "es": {
   "t": "Cuando desaparece el olor a huevo podrido",
   "l": [
    "El sulfuro de hidrógeno del estiércol huele a huevo podrido en niveles bajos, así que la gente suele confiar en el olfato para juzgar el peligro. Es un error. Alrededor de 100 partes por millón, el sulfuro de hidrógeno paraliza el olfato, así que el olor a huevo podrido desaparece de repente aunque el gas siga ahí y más concentrado. En niveles más altos puede derribar a una persona en una o dos respiraciones.",
    "Si hueles a huevo podrido y el olor desaparece de repente, puede significar que la concentración subió a un nivel peligroso. Sal del área de inmediato y avisa a los demás. Nunca uses el olfato como prueba de seguridad. Usa un monitor personal de sulfuro de hidrógeno, mantén ventiladas las áreas y aléjate del almacenamiento de estiércol cuando se está removiendo."
   ],
   "rq": "Ayer aprendiste sobre el sulfuro de hidrógeno. Mientras se bombea una laguna, un trabajador huele a huevo podrido y luego el olor desaparece de repente. ¿Qué significa?",
   "ro": [
    "Puede significar que la concentración de sulfuro de hidrógeno subió tanto que paraliza el olfato; salir de inmediato, no confiar en el olfato y usar un monitor de gas",
    "El gas se disipó y es seguro continuar",
    "Cambió el viento, así que no hay de qué preocuparse",
    "Solo es el olor normal del estiércol que se desvanece"
   ],
   "rc": 0,
   "re": "El sulfuro de hidrógeno paraliza el olfato alrededor de 100 ppm. Si desaparece el olor a huevo podrido, sal de inmediato y confía en un monitor de gas, no en el olfato."
  }
 },
 {
  "d": 24,
  "en": {
   "t": "Chlorine Gas Release",
   "l": [
    "When acid and chlorinated cleaners mix, they can release a greenish-yellow cloud of chlorine gas with a sharp smell. Chlorine gas quickly damages the airways and eyes and makes people cough and struggle to breathe. It is heavier than air, so it hangs low near the floor.",
    "If a chlorine cloud forms, hold your breath as you get out, and move upwind to fresh air. Alert others to stay out, and call 911 or Poison Control. Flush exposed skin and eyes with water. Do not go back in without proper respiratory protection and ventilation, and never try to neutralize the gas by adding other chemicals."
   ],
   "rq": "Yesterday's lesson was about chlorine gas. A greenish-yellow, sharp-smelling cloud forms in the milk house and a coworker starts coughing. What is the best response?",
   "ro": [
    "Open the drain and pour water on the spill to dilute it",
    "Add more alkaline cleaner to neutralize the acid",
    "Hold your breath as you leave, move upwind to fresh air, alert others, call 911 or Poison Control, and flush skin and eyes; don't go back in without proper protection",
    "Stay and finish the wash quickly with the door closed"
   ],
   "rc": 2,
   "re": "Chlorine gas damages airways and eyes and hangs low. Evacuate upwind to fresh air, warn others, call for help, flush skin and eyes, and don't re-enter without protection."
  },
  "es": {
   "t": "Fuga de cloro gaseoso",
   "l": [
    "Cuando se mezclan limpiadores ácidos y clorados, pueden liberar una nube verde amarillenta de cloro gaseoso con olor fuerte. El cloro gaseoso daña rápido las vías respiratorias y los ojos, y hace que la gente tosa y tenga dificultad para respirar. Es más pesado que el aire, así que se queda abajo, cerca del piso.",
    "Si se forma una nube de cloro, aguanta la respiración mientras sales y muévete contra el viento hacia el aire fresco. Avisa a los demás que no entren y llama al 911 o a Control de Envenenamientos. Lava con agua la piel y los ojos expuestos. No vuelvas a entrar sin protección respiratoria adecuada y ventilación, y nunca intentes neutralizar el gas agregando otros químicos."
   ],
   "rq": "La lección de ayer fue sobre el cloro gaseoso. Se forma una nube verde amarillenta de olor fuerte en la sala de leche y un compañero empieza a toser. ¿Cuál es la mejor respuesta?",
   "ro": [
    "Abrir el drenaje y echar agua al derrame para diluirlo",
    "Agregar más limpiador alcalino para neutralizar el ácido",
    "Aguantar la respiración al salir, moverse contra el viento hacia el aire fresco, avisar a los demás, llamar al 911 o a Control de Envenenamientos y lavar la piel y los ojos; no volver a entrar sin protección adecuada",
    "Quedarse y terminar el lavado rápido con la puerta cerrada"
   ],
   "rc": 2,
   "re": "El cloro gaseoso daña las vías respiratorias y los ojos y se queda abajo. Evacúa contra el viento hacia el aire fresco, avisa a los demás, pide ayuda, lava la piel y los ojos y no vuelvas a entrar sin protección."
  }
 },
 {
  "d": 25,
  "en": {
   "t": "Slopes, Raised Loads and Rollovers",
   "l": [
    "A tractor is most likely to tip over sideways when it works across a slope, and a heavy load raised high in the loader bucket raises the center of gravity and makes tipping much easier. Sharp turns, bumps and ditches on a slope add to the risk.",
    "Keep the load low while traveling, and drive straight up or down slopes instead of across them. Use proper ballast and wide wheel settings, and slow down for turns. If the tractor starts to roll, stay in the seat with the seatbelt fastened and hold the steering wheel. Jumping off puts you in the path of the tractor and the ROPS."
   ],
   "rq": "Yesterday you learned about side-slope rollovers. A loader tractor works across a slope with a heavy bucket raised high. What is the safest practice?",
   "ro": [
    "Raise the bucket higher for better visibility",
    "Keep the load low, drive straight up or down slopes instead of across, use proper ballast and wide wheel settings, avoid sharp turns, and stay belted in the ROPS",
    "Drive faster across the slope to get it over with",
    "Jump off if the tractor starts to tip"
   ],
   "rc": 1,
   "re": "A raised load on a side slope is how tractors tip. Keep loads low, travel straight up or down slopes, slow down for turns, and if it rolls stay belted and hold the wheel."
  },
  "es": {
   "t": "Pendientes, cargas levantadas y vuelcos",
   "l": [
    "Un tractor tiene más probabilidad de volcarse de lado cuando trabaja atravesado en una pendiente, y una carga pesada levantada en alto en el cucharón del cargador eleva el centro de gravedad y hace mucho más fácil el vuelco. Las vueltas cerradas, los baches y las zanjas en una pendiente aumentan el riesgo.",
    "Mantén la carga baja mientras te desplazas y avanza de frente, hacia arriba o hacia abajo, en las pendientes en lugar de atravesarlas. Usa el lastre adecuado y las ruedas en posición ancha, y baja la velocidad al dar vuelta. Si el tractor empieza a volcarse, quédate en el asiento con el cinturón abrochado y sujeta el volante. Saltar te pone en el camino del tractor y de la ROPS."
   ],
   "rq": "Ayer aprendiste sobre los vuelcos laterales en pendientes. Un tractor con cargador trabaja atravesado en una pendiente con un cucharón pesado levantado en alto. ¿Cuál es la práctica más segura?",
   "ro": [
    "Levantar más el cucharón para ver mejor",
    "Mantener la carga baja, avanzar de frente hacia arriba o hacia abajo en las pendientes en lugar de atravesarlas, usar el lastre adecuado y ruedas anchas, evitar vueltas cerradas y quedarse con el cinturón puesto en la ROPS",
    "Ir más rápido atravesando la pendiente para terminar pronto",
    "Saltar si el tractor empieza a volcarse"
   ],
   "rc": 1,
   "re": "Una carga levantada en una pendiente lateral es la receta para un vuelco. Mantén las cargas bajas, avanza de frente en las pendientes, baja la velocidad al dar vuelta y, si se vuelca, quédate con el cinturón y sujeta el volante."
  }
 },
 {
  "d": 26,
  "en": {
   "t": "Frozen and Crusted Lagoons",
   "l": [
    "In cold weather, a manure lagoon can form a crust of frozen manure, ice and snow that looks solid enough to walk on. It may not hold a person's weight. If the crust breaks, a person can fall into deep liquid manure with steep or slippery sides and no way to climb out, and can drown or suffocate. Disturbed manure can also release dangerous gases.",
    "Never walk on a frozen or crusted lagoon, even to retrieve a dropped tool or to take a shortcut. Use a pole, a rope, or equipment operated from the bank instead. Keep lagoons fenced with warning signs, and keep children away. Never work alone near a lagoon."
   ],
   "rq": "Yesterday's lesson was about frozen lagoons. A lagoon has a crust of ice and snow, and a worker wants to walk across to get a tool. What is the correct decision?",
   "ro": [
    "Walk across quickly if the ice looks thick",
    "Crawl across to spread out your weight",
    "Walk across with a coworker following behind",
    "Don't walk on it; the crust can look solid but may not hold a person and hides liquid manure and gas; use a pole or equipment from the bank and keep the area fenced"
   ],
   "rc": 3,
   "re": "Crusted manure and ice can break without warning and drop a person into liquid manure. Stay off, work from the bank, keep fences and signs, and never work alone near a lagoon."
  },
  "es": {
   "t": "Lagunas congeladas y con costra",
   "l": [
    "En clima frío, una laguna de estiércol puede formar una costra de estiércol congelado, hielo y nieve que parece lo bastante sólida para caminar encima. Puede que no soporte el peso de una persona. Si la costra se rompe, la persona puede caer en estiércol líquido profundo, con bordes empinados o resbalosos y sin forma de salir, y puede ahogarse o asfixiarse. El estiércol removido también puede liberar gases peligrosos.",
    "Nunca camines sobre una laguna congelada o con costra, ni siquiera para recoger una herramienta. Usa una pértiga o equipo desde la orilla. Mantén las lagunas cercadas y con letreros de advertencia, y mantén a los niños alejados. Nunca trabajes solo cerca de una laguna."
   ],
   "rq": "La lección de ayer fue sobre las lagunas congeladas. Una laguna tiene una costra de hielo y nieve, y un trabajador quiere cruzarla caminando para recoger una herramienta. ¿Cuál es la decisión correcta?",
   "ro": [
    "Cruzar rápido si el hielo parece grueso",
    "Cruzar gateando para repartir el peso",
    "Cruzar con un compañero siguiéndolo detrás",
    "No caminar encima; la costra puede parecer sólida pero no soportar a una persona y esconde estiércol líquido y gas; usar una pértiga o equipo desde la orilla y mantener el área cercada"
   ],
   "rc": 3,
   "re": "El estiércol encostrado y el hielo pueden romperse sin aviso y hundir a una persona en estiércol líquido. No te subas, trabaja desde la orilla, mantén cercas y letreros y nunca trabajes solo cerca de una laguna."
  }
 },
 {
  "d": 27,
  "en": {
   "t": "Diseases That Pass from Animals to People",
   "l": [
    "Some diseases, called zoonotic diseases, pass from animals to people. Leptospirosis, cryptosporidiosis and Q fever can spread through birth fluids, aborted fetuses, manure, urine and raw milk. Germs can enter through cuts or through the eyes, nose and mouth, for example on unwashed hands at lunch.",
    "When helping with calving or handling sick animals, wear gloves, long sleeves and eye protection, and cover cuts. Afterward, remove protective gear and wash hands and forearms with soap and water before eating, drinking or touching your face. Keep sick calves separate, and do not drink raw milk. There is no leptospirosis vaccine for people in the United States."
   ],
   "rq": "Yesterday you learned about zoonotic diseases. A worker with a small cut helps with a calving and a suspected leptospirosis abortion, then goes to lunch. What is the best prevention?",
   "ro": [
    "Wear gloves, sleeves and eye protection, cover cuts, remove protective gear, and wash hands and forearms with soap and water before eating or drinking",
    "Rinse hands with water only before eating",
    "Cover the cut with a bandage and skip gloves",
    "Wash hands after lunch instead"
   ],
   "rc": 0,
   "re": "Leptospirosis and other diseases pass from animals to people through birth fluids, manure and raw milk. Use gloves and eye protection, cover cuts, and wash well before eating."
  },
  "es": {
   "t": "Enfermedades que pasan de los animales a las personas",
   "l": [
    "Algunas enfermedades, llamadas zoonosis, pasan de los animales a las personas. La leptospirosis, la criptosporidiosis y la fiebre Q pueden transmitirse por los líquidos del parto, los fetos abortados, el estiércol, la orina y la leche cruda. Los microbios pueden entrar por cortadas o por los ojos, la nariz y la boca, por ejemplo con las manos sin lavar a la hora de comer.",
    "Cuando ayudes en un parto o manejes animales enfermos, usa guantes, mangas largas y protección para los ojos, y cubre las cortadas. Después, quítate el equipo de protección y lávate las manos y los antebrazos con agua y jabón antes de comer, beber o tocarte la cara. Mantén separados a los becerros enfermos y no tomes leche cruda. En Estados Unidos no existe una vacuna contra la leptospirosis para personas."
   ],
   "rq": "Ayer aprendiste sobre las zoonosis. Una trabajadora con una pequeña cortada ayuda en un parto con sospecha de aborto por leptospirosis y luego va a comer. ¿Cuál es la mejor prevención?",
   "ro": [
    "Usar guantes, mangas y protección para los ojos, cubrir las cortadas, quitarse el equipo de protección y lavarse las manos y los antebrazos con agua y jabón antes de comer o beber",
    "Enjuagarse las manos solo con agua antes de comer",
    "Cubrir la cortada con una venda y no usar guantes",
    "Lavarse las manos después de comer"
   ],
   "rc": 0,
   "re": "La leptospirosis y otras enfermedades pasan de los animales a las personas por los líquidos del parto, el estiércol y la leche cruda. Usa guantes y protección para los ojos, cubre las cortadas y lávate bien antes de comer."
  }
 },
 {
  "d": 28,
  "en": {
   "t": "Working Alone and Check-Ins",
   "l": [
    "Many dairy tasks happen at night or alone, such as milking at 2 a.m. If a lone worker is hurt, knocked down by gas or trapped, nobody may notice for hours. A simple check-in plan can mean the difference between a quick rescue and a tragedy.",
    "Before working alone, set check-in times with a named person who knows where you will be and when you expect to finish. Carry a charged phone or radio on your body, not left in the truck or office. Agree in advance on exactly what your contact will do if you miss a check-in. Avoid high-risk tasks alone, such as entering pits, bins or tanks or working around bulls."
   ],
   "rq": "Yesterday's lesson was about lone workers. You are the only person milking at 2 a.m. Which lone-worker plan is best?",
   "ro": [
    "Keep your phone in the truck in case of emergency",
    "Tell someone you are working tonight, with no set times",
    "Set check-in times with a named person who knows your location and finish time, carry a charged phone or radio on your body, and agree what they do if you miss a check-in",
    "Rely on the cows' routine; someone will notice in the morning"
   ],
   "rc": 2,
   "re": "Night injuries can go unnoticed for hours. Set scheduled check-ins with someone who knows your location and finish time, carry a phone or radio on you, and agree what happens if you miss a check-in."
  },
  "es": {
   "t": "Trabajar solo y los reportes",
   "l": [
    "Muchas tareas de la lechería se hacen de noche o solo, como ordeñar a las 2 de la mañana. Si un trabajador solo se lastima, lo derriba un gas o queda atrapado, puede que nadie se dé cuenta durante horas. Un plan sencillo de reportes puede ser la diferencia entre un rescate rápido y una tragedia.",
    "Antes de trabajar solo, programa horas de reporte con una persona determinada que sepa dónde estarás y a qué hora piensas terminar. Lleva contigo, en el cuerpo, un teléfono o radio cargado, no lo dejes en la camioneta o la oficina. Acuerden de antemano exactamente qué hará tu contacto si no te reportas. Evita hacer solo las tareas de alto riesgo, como entrar a fosas, silos o tanques o trabajar cerca de toros."
   ],
   "rq": "La lección de ayer fue sobre los trabajadores solos. Eres la única persona ordeñando a las 2 de la mañana. ¿Cuál es el mejor plan para trabajar solo?",
   "ro": [
    "Dejar el teléfono en la camioneta por si hay una emergencia",
    "Decirle a alguien que trabajarás esta noche, sin horas fijas",
    "Programar horas de reporte con una persona determinada que sepa tu ubicación y hora de terminar, llevar contigo un teléfono o radio cargado y acordar qué hará si no te reportas",
    "Confiar en la rutina de las vacas; alguien se dará cuenta en la mañana"
   ],
   "rc": 2,
   "re": "Las lesiones nocturnas pueden pasar horas sin que nadie lo note. Programa reportes con alguien que sepa tu ubicación y hora de terminar, lleva contigo un teléfono o radio y acuerda qué hacer si no te reportas."
  }
 },
 {
  "d": 29,
  "en": {
   "t": "Anhydrous Ammonia Splash",
   "l": [
    "Anhydrous ammonia, used as fertilizer on some farms, is stored under pressure and is extremely cold when released. It burns in two ways: by freezing tissue and by caustic chemical injury. It draws water out of moist tissue, so eyes, skin and airways are quickly and seriously damaged.",
    "If anhydrous ammonia sprays into someone's eyes or onto skin, move the person to fresh air upwind. Flush the eyes and skin with large amounts of clean water for at least 15 minutes, and remove contaminated clothing. Call 911. Do not use neutralizers, because the reaction creates heat. Keep flushing while waiting for help. When handling ammonia, wear splash goggles and gloves, and keep water within reach."
   ],
   "rq": "Yesterday you learned about anhydrous ammonia. Anhydrous ammonia sprays into a worker's eyes and onto his skin. What is the first response?",
   "ro": [
    "Apply a neutralizing chemical to stop the burn",
    "Move to fresh air upwind and flush eyes and skin with large amounts of clean water for at least 15 minutes, remove contaminated clothing, and call 911",
    "Wipe the eyes dry and wait to see if they improve",
    "Rinse for one minute, then drive to the clinic"
   ],
   "rc": 1,
   "re": "Anhydrous ammonia burns by freezing and caustic injury. Flush with lots of water for at least 15 minutes, don't use neutralizers, remove contaminated clothing, and call 911."
  },
  "es": {
   "t": "Salpicadura de amoníaco anhidro",
   "l": [
    "El amoníaco anhidro, que se usa como fertilizante en algunas granjas, se almacena a presión y es extremadamente frío cuando se libera. Quema de dos maneras: congelando el tejido y por daño químico cáustico. Extrae el agua de los tejidos húmedos, así que los ojos, la piel y las vías respiratorias se dañan rápido y gravemente.",
    "Si el amoníaco anhidro le salpica a alguien los ojos o la piel, lleva a la persona al aire fresco, contra el viento. Enjuaga los ojos y la piel con mucha agua limpia durante al menos 15 minutos y quita la ropa contaminada. Llama al 911. No uses neutralizantes, porque la reacción produce calor. Sigue enjuagando mientras llega la ayuda. Al manejar amoníaco, usa gafas contra salpicaduras y guantes, y ten agua al alcance."
   ],
   "rq": "Ayer aprendiste sobre el amoníaco anhidro. El amoníaco anhidro le salpica a un trabajador los ojos y la piel. ¿Cuál es la primera respuesta?",
   "ro": [
    "Aplicar un químico neutralizante para detener la quemadura",
    "Ir al aire fresco contra el viento y enjuagar los ojos y la piel con mucha agua limpia durante al menos 15 minutos, quitar la ropa contaminada y llamar al 911",
    "Secar los ojos y esperar a ver si mejoran",
    "Enjuagar un minuto y luego manejar a la clínica"
   ],
   "rc": 1,
   "re": "El amoníaco anhidro quema por congelación y por daño cáustico. Enjuaga con mucha agua durante al menos 15 minutos, no uses neutralizantes, quita la ropa contaminada y llama al 911."
  }
 },
 {
  "d": 30,
  "en": {
   "t": "Contact with Overhead Power Lines",
   "l": [
    "Tall equipment such as forage augers, grain legs, raised dump beds and loader buckets can touch overhead power lines. When that happens, the whole machine and the ground around it can become energized. A person who steps off and touches the machine and the ground at the same time can be electrocuted, and the voltage spreads through the ground around the machine.",
    "If your equipment touches a line and you are in the cab, stay there, warn others to stay away, and call 911 and the utility company to shut off the power. Leave only if fire or immediate danger forces you out. Then jump clear so you land with both feet together, and hop or shuffle away keeping your feet together, without touching the machine and the ground at once. Before raising any tall equipment, look up and survey for lines."
   ],
   "rq": "Yesterday's lesson was about power line contact. A tall auger touches an overhead line and the tractor is energized with the operator in the cab. What should the operator do?",
   "ro": [
    "Climb down carefully and walk away normally",
    "Jump down and run to call for help",
    "Ask a coworker to pull the tractor away with a chain",
    "Stay in the cab, warn others to stay away, and call 911 and the utility; only if fire forces an exit, jump clear with feet together and hop or shuffle away without touching machine and ground at the same time"
   ],
   "rc": 3,
   "re": "A machine touching a line energizes it and the ground around it. Stay in the cab and call for help; if fire forces you out, jump clear and shuffle away with feet together."
  },
  "es": {
   "t": "Contacto con líneas eléctricas aéreas",
   "l": [
    "El equipo alto, como los sinfines de forraje, los elevadores de grano, las cajas de volteo levantadas y los cucharones de cargador, puede tocar líneas eléctricas aéreas. Cuando eso pasa, toda la máquina y el suelo a su alrededor pueden quedar energizados. Una persona que baja y toca la máquina y el suelo al mismo tiempo puede electrocutarse, y el voltaje se extiende por el suelo alrededor de la máquina.",
    "Si tu equipo toca una línea y estás en la cabina, quédate ahí, advierte a los demás que se alejen y llama al 911 y a la compañía eléctrica para que corten la energía. Sal solo si un incendio o un peligro inmediato te obliga. Entonces salta lejos para caer con los dos pies juntos, y aléjate saltando o arrastrando los pies juntos, sin tocar la máquina y el suelo a la vez. Antes de levantar cualquier equipo alto, mira hacia arriba y revisa si hay líneas."
   ],
   "rq": "La lección de ayer fue sobre el contacto con líneas eléctricas. Un sinfín alto toca una línea aérea y el tractor queda energizado con el operador en la cabina. ¿Qué debe hacer el operador?",
   "ro": [
    "Bajar con cuidado y alejarse caminando normalmente",
    "Saltar y correr a pedir ayuda",
    "Pedirle a un compañero que jale el tractor con una cadena",
    "Quedarse en la cabina, advertir a los demás que se alejen y llamar al 911 y a la compañía eléctrica; solo si un incendio obliga a salir, saltar lejos con los pies juntos y alejarse saltando o arrastrando los pies sin tocar la máquina y el suelo a la vez"
   ],
   "rc": 3,
   "re": "Una máquina que toca una línea queda energizada, junto con el suelo a su alrededor. Quédate en la cabina y pide ayuda; si un incendio te obliga a salir, salta lejos y aléjate arrastrando los pies juntos."
  }
 },
 {
  "d": 31,
  "en": {
   "t": "Emergency Readiness on the Farm",
   "l": [
    "In a farm emergency, minutes matter. Help arrives faster when callers can give the farm's exact physical address and when everyone knows who to call. It also matters that workers can find and use emergency stops, electrical and fuel shutoffs, rescue breathing equipment, first aid kits and eyewash stations without searching.",
    "Post emergency numbers and the farm's physical address where everyone can see them, in the languages your crew speaks. Make sure every worker, including seasonal and new hires, knows where e-stops, shutoffs, SCBA, first aid and eyewash are. Practice emergency drills at least once a year, and invite local fire departments and EMS to tour the farm and practice a rescue."
   ],
   "rq": "Yesterday you learned about power line contact. When equipment touches an overhead power line and you are in the cab, what should you do, and how do you leave if fire forces you out?",
   "ro": [
    "Stay in the cab, warn others away, and call 911 and the utility; if you must leave, jump clear with feet together and hop or shuffle away",
    "Climb down and walk away normally",
    "Have someone pull the machine away with a chain",
    "Step down one foot at a time while holding the machine"
   ],
   "rc": 0,
   "re": "A machine touching a line energizes it and the ground around it. Stay in the cab and call for help; if fire forces you out, jump clear and shuffle away with feet together."
  },
  "es": {
   "t": "Preparación para emergencias en la granja",
   "l": [
    "En una emergencia en la granja, los minutos cuentan. La ayuda llega más rápido cuando quien llama puede dar la dirección física exacta de la granja y cuando todos saben a quién llamar. También importa que los trabajadores puedan encontrar y usar los paros de emergencia, los cortes de electricidad y combustible, el equipo de respiración para rescate, los botiquines y los lavaojos sin tener que buscarlos.",
    "Pon a la vista de todos los números de emergencia y la dirección física de la granja, en los idiomas que habla tu equipo. Asegúrate de que cada trabajador, incluido el personal temporal y los nuevos, sepa dónde están los paros de emergencia, los cortes, el SCBA, los primeros auxilios y el lavaojos. Practica simulacros de emergencia al menos una vez al año e invita a los bomberos y a los servicios de emergencia locales a recorrer la granja y practicar un rescate."
   ],
   "rq": "Ayer aprendiste sobre el contacto con líneas eléctricas. Cuando el equipo toca una línea eléctrica aérea y estás en la cabina, ¿qué debes hacer, y cómo sales si un incendio te obliga?",
   "ro": [
    "Quedarte en la cabina, advertir a los demás que se alejen y llamar al 911 y a la compañía eléctrica; si debes salir, saltar lejos con los pies juntos y alejarte saltando o arrastrando los pies",
    "Bajar y alejarte caminando normalmente",
    "Pedir que alguien jale la máquina con una cadena",
    "Bajar un pie a la vez mientras te sujetas de la máquina"
   ],
   "rc": 0,
   "re": "Una máquina que toca una línea queda energizada, junto con el suelo a su alrededor. Quédate en la cabina y pide ayuda; si un incendio te obliga a salir, salta lejos y aléjate arrastrando los pies juntos."
  }
 }
];
})(window);
