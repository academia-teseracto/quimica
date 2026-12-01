window.MAER = {
  "topics": [
    {
      "id": "BAS",
      "title": "Fundamentos redox",
      "description": "Números de oxidación, quién gana y quién pierde electrones.",
      "prerequisite": "Empieza aquí si no distingues carga y número de oxidación."
    },
    {
      "id": "ACI",
      "title": "Ion-electrón en ácido",
      "description": "Equilibrar átomos, H, O y cargas.",
      "prerequisite": "Necesitas identificar el elemento que cambia."
    },
    {
      "id": "BASICO",
      "title": "Ion-electrón en básico",
      "description": "Neutraliza los H⁺ con OH⁻ y cancela agua.",
      "prerequisite": "Domina primero el método en ácido."
    },
    {
      "id": "PIL",
      "title": "Pilas desde cero",
      "description": "Ánodo, cátodo, puente salino, polaridad y fem.",
      "prerequisite": "Aprende antes la diferencia entre reducción y oxidación."
    },
    {
      "id": "EVA",
      "title": "Pilas: ejercicios EVAU",
      "description": "Compara potenciales, recubrimientos, notación y espontaneidad.",
      "prerequisite": "Practica primero PIL."
    },
    {
      "id": "EST",
      "title": "Estequiometría",
      "description": "Moles, relaciones, rendimiento, gases y aire.",
      "prerequisite": "Parte siempre de una ecuación ajustada."
    },
    {
      "id": "ELE",
      "title": "Electrólisis",
      "description": "Distingue pila de celda electrolítica y calcula tiempo.",
      "prerequisite": "Aprende qué significa mol de electrones."
    },
    {
      "id": "ORG",
      "title": "Formulación e isomería",
      "description": "Grupos funcionales, cadenas, nombres y fórmulas.",
      "prerequisite": "Cuenta carbonos y localiza el grupo principal."
    },
    {
      "id": "REA",
      "title": "Reacciones orgánicas",
      "description": "Adición, eliminación, esterificación y reducción.",
      "prerequisite": "Identifica primero qué grupo funcional cambia."
    },
    {
      "id": "SIM",
      "title": "Simulacro por pasos",
      "description": "Cinco bloques del examen, con alternativa A o B.",
      "prerequisite": "Hazlo cuando hayas entrenado los temas."
    }
  ],
  "tutorials": [
    {
      "code": "Q-BAS-01",
      "topic": "BAS",
      "title": "Del número de oxidación al agente",
      "level": "Principiante",
      "statement": "En la reacción 2 Fe²⁺ + Cl₂ → 2 Fe³⁺ + 2 Cl⁻, identifica oxidación, reducción, agentes y electrones.",
      "steps": [
        {
          "what": "Identifica el cambio",
          "why": "Compara el mismo elemento antes y después.",
          "q": "¿Cómo cambia el hierro?",
          "answer": "+2 → +3",
          "options": [
            "+2 → +3",
            "+3 → +2",
            "0 → +2"
          ],
          "explain": "El superíndice es su carga y aquí coincide con su número de oxidación. Sube una unidad."
        },
        {
          "what": "Decide qué pierde",
          "why": "Oxidar es perder electrones.",
          "q": "¿Qué semirreacción corresponde al hierro?",
          "answer": "Fe²⁺ → Fe³⁺ + e⁻",
          "options": [
            "Fe²⁺ → Fe³⁺ + e⁻",
            "Fe³⁺ + e⁻ → Fe²⁺",
            "Fe²⁺ + e⁻ → Fe³⁺"
          ],
          "explain": "El electrón queda a la derecha: la carga se conserva, +2 = +3 − 1."
        },
        {
          "what": "Observa el cloro",
          "why": "Reducir es ganar electrones.",
          "q": "¿Semirreacción del cloro?",
          "answer": "Cl₂ + 2 e⁻ → 2 Cl⁻",
          "options": [
            "Cl₂ + 2 e⁻ → 2 Cl⁻",
            "Cl₂ → 2 Cl⁻ + 2 e⁻",
            "Cl₂ + e⁻ → Cl⁻"
          ],
          "explain": "Cl elemental vale 0; cada Cl gana un electrón y pasa a −1."
        },
        {
          "what": "Nombra agentes",
          "why": "El reductor se oxida; el oxidante se reduce.",
          "q": "¿Quién es oxidante y quién reductor?",
          "answer": "Cl₂ oxidante; Fe²⁺ reductor",
          "options": [
            "Cl₂ oxidante; Fe²⁺ reductor",
            "Fe²⁺ oxidante; Cl₂ reductor",
            "Fe³⁺ oxidante; Cl⁻ reductor"
          ],
          "explain": "Los agentes son reactivos: Cl₂ acepta electrones y Fe²⁺ los entrega."
        }
      ],
      "final": "Fe²⁺ se oxida (reductor); Cl₂ se reduce (oxidante). Se intercambian 2 e⁻."
    },
    {
      "code": "Q-BAS-02",
      "topic": "BAS",
      "title": "Números de oxidación en oxoácidos",
      "level": "Intermedio",
      "statement": "H₃AsO₃ se transforma en H₃AsO₄. Calcula el número de oxidación del As y determina qué proceso sufre.",
      "steps": [
        {
          "what": "Suma de números",
          "why": "En una molécula neutra la suma es cero; H = +1 y O = −2.",
          "q": "¿Ecuación para H₃AsO₃?",
          "answer": "3(+1) + x + 3(−2) = 0",
          "options": [
            "3(+1) + x + 3(−2) = 0",
            "3(+1) + x + 3(−2) = −1",
            "x + 3(−2) = 0"
          ],
          "explain": "Hay tres H y tres O; la carga total es cero."
        },
        {
          "what": "Despeja",
          "why": "Resuelve 3+x−6=0.",
          "q": "¿Número de oxidación de As en H₃AsO₃?",
          "answer": "+3",
          "options": [
            "+3",
            "+5",
            "−3"
          ],
          "explain": "x=6−3=+3."
        },
        {
          "what": "Repite",
          "why": "En H₃AsO₄ hay un O adicional.",
          "q": "¿Número de oxidación de As en H₃AsO₄?",
          "answer": "+5",
          "options": [
            "+5",
            "+3",
            "−5"
          ],
          "explain": "3+x−8=0, por tanto x=+5."
        },
        {
          "what": "Traduce a electrones",
          "why": "Al aumentar el número de oxidación, pierde electrones.",
          "q": "¿Qué ocurre con cada As?",
          "answer": "Pierde 2 e⁻; se oxida",
          "options": [
            "Pierde 2 e⁻; se oxida",
            "Gana 2 e⁻; se reduce",
            "Pierde 1 e⁻; se oxida"
          ],
          "explain": "Pasa de +3 a +5: diferencia +2."
        }
      ],
      "final": "As: +3 → +5. H₃AsO₃ es reductor y pierde 2 e⁻ por molécula."
    },
    {
      "code": "Q-ACI-01",
      "topic": "ACI",
      "title": "Ajuste ácido: permanganato y hierro",
      "level": "Intermedio",
      "statement": "Ajusta en medio ácido MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺.",
      "steps": [
        {
          "what": "Separa semirreacciones",
          "why": "El Mn y el Fe cambian de número de oxidación.",
          "q": "¿Qué se reduce?",
          "answer": "MnO₄⁻ → Mn²⁺",
          "options": [
            "MnO₄⁻ → Mn²⁺",
            "Fe²⁺ → Fe³⁺",
            "H⁺ → H₂O"
          ],
          "explain": "Mn pasa de +7 a +2; Fe de +2 a +3."
        },
        {
          "what": "Ajusta el oxígeno y el H",
          "why": "Añade 4 H₂O al lado sin O, luego 8 H⁺ al otro lado.",
          "q": "¿Qué ecuación provisional es correcta?",
          "answer": "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O",
          "options": [
            "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O",
            "MnO₄⁻ + 4 H⁺ → Mn²⁺ + 4 H₂O",
            "MnO₄⁻ + 4 H₂O → Mn²⁺ + 8 H⁺"
          ],
          "explain": "4 O a cada lado y 8 H a cada lado."
        },
        {
          "what": "Ajusta carga",
          "why": "Izquierda +7; derecha +2. Añade 5 cargas negativas a la izquierda.",
          "q": "¿Semirreacción de reducción?",
          "answer": "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O",
          "options": [
            "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O",
            "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O + 5 e⁻",
            "MnO₄⁻ + 8 H⁺ + 2 e⁻ → Mn²⁺ + 4 H₂O"
          ],
          "explain": "Ambos lados tienen carga +2."
        },
        {
          "what": "Iguala y suma",
          "why": "Fe²⁺ → Fe³⁺ + e⁻; multiplica por 5.",
          "q": "¿Ecuación global?",
          "answer": "MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺",
          "options": [
            "MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺",
            "MnO₄⁻ + 8 H⁺ + Fe²⁺ → Mn²⁺ + 4 H₂O + Fe³⁺",
            "5 MnO₄⁻ + 8 H⁺ + Fe²⁺ → 5 Mn²⁺ + 4 H₂O + Fe³⁺"
          ],
          "explain": "Los cinco electrones se cancelan. Carga total +17 en ambos lados."
        }
      ],
      "final": "MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺. Oxidante MnO₄⁻; reductor Fe²⁺."
    },
    {
      "code": "Q-ACI-02",
      "topic": "ACI",
      "title": "Arsénico y oxígeno: modelo del examen",
      "level": "Difícil",
      "statement": "Ajusta H₃AsO₃ + O₂ → H₃AsO₄ por ion-electrón en ácido. Indica los agentes.",
      "steps": [
        {
          "what": "Ajusta As, O y H",
          "why": "Un O falta a la izquierda y se añade H₂O. Compensa H con 2 H⁺.",
          "q": "¿Semirreacción completa de oxidación?",
          "answer": "H₃AsO₃ + H₂O → H₃AsO₄ + 2 H⁺ + 2 e⁻",
          "options": [
            "H₃AsO₃ + H₂O → H₃AsO₄ + 2 H⁺ + 2 e⁻",
            "H₃AsO₃ → H₃AsO₄ + 2 H⁺",
            "H₃AsO₃ + 2 e⁻ → H₃AsO₄"
          ],
          "explain": "Masa: As=1, O=4, H=5; carga 0 en ambos lados."
        },
        {
          "what": "Ajusta oxígeno",
          "why": "O₂ necesita 4 H⁺ y 4 e⁻ para formar agua.",
          "q": "¿Semirreacción de reducción?",
          "answer": "O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O",
          "options": [
            "O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O",
            "O₂ + 2 H⁺ + 2 e⁻ → H₂O",
            "O₂ + 4 H⁺ → 2 H₂O + 4 e⁻"
          ],
          "explain": "Se reducen dos O de 0 a −2."
        },
        {
          "what": "Cancela electrones y agua",
          "why": "Multiplica la oxidación por 2; cancela 4 H⁺, 4 e⁻ y 2 H₂O.",
          "q": "¿Global molecular?",
          "answer": "2 H₃AsO₃ + O₂ → 2 H₃AsO₄",
          "options": [
            "2 H₃AsO₃ + O₂ → 2 H₃AsO₄",
            "H₃AsO₃ + O₂ → H₃AsO₄",
            "2 H₃AsO₃ + 2 O₂ → 2 H₃AsO₄"
          ],
          "explain": "Quedan 2 As, 6 H, 8 O en cada lado."
        },
        {
          "what": "Clasifica",
          "why": "Un agente actúa sobre el otro.",
          "q": "¿Quién acepta electrones?",
          "answer": "O₂, agente oxidante",
          "options": [
            "O₂, agente oxidante",
            "H₃AsO₃, agente oxidante",
            "H₃AsO₄, agente reductor"
          ],
          "explain": "El oxígeno se reduce; el ácido arsenioso se oxida."
        }
      ],
      "final": "2 H₃AsO₃ + O₂ → 2 H₃AsO₄. Oxidante O₂; reductor H₃AsO₃. En medio ácido se puede trabajar directamente con las moléculas débiles."
    },
    {
      "code": "Q-BASICO-01",
      "topic": "BASICO",
      "title": "Ajuste básico: convertir H⁺ en agua",
      "level": "Intermedio",
      "statement": "Ajusta la semirreacción Mn²⁺ → MnO₂ en medio básico.",
      "steps": [
        {
          "what": "Empieza como en ácido",
          "why": "Añade 2 H₂O a la izquierda y 4 H⁺ a la derecha.",
          "q": "¿Ecuación tras igualar H y O?",
          "answer": "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺",
          "options": [
            "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺",
            "Mn²⁺ + 4 H₂O → MnO₂ + 2 H⁺",
            "Mn²⁺ + 2 H⁺ → MnO₂ + H₂O"
          ],
          "explain": "Hay 2 O y 4 H a cada lado."
        },
        {
          "what": "Ajusta carga",
          "why": "De +2 a +4: añade 2 e⁻ a la derecha.",
          "q": "¿Semirreacción en ácido?",
          "answer": "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺ + 2 e⁻",
          "options": [
            "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺ + 2 e⁻",
            "Mn²⁺ + 2 H₂O + 2 e⁻ → MnO₂ + 4 H⁺",
            "Mn²⁺ → MnO₂ + 4 H⁺ + 4 e⁻"
          ],
          "explain": "Mn pasa de +2 a +4, una oxidación."
        },
        {
          "what": "Neutraliza",
          "why": "Añade 4 OH⁻ a ambos lados: H⁺ + OH⁻ → H₂O.",
          "q": "¿Qué se produce a la derecha antes de cancelar?",
          "answer": "4 H₂O",
          "options": [
            "4 H₂O",
            "2 H₂O",
            "4 H⁺"
          ],
          "explain": "Cada H⁺ se neutraliza con un OH⁻."
        },
        {
          "what": "Simplifica",
          "why": "Cancela 2 H₂O de cada miembro.",
          "q": "¿Resultado en básico?",
          "answer": "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻",
          "options": [
            "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻",
            "Mn²⁺ + 2 OH⁻ → MnO₂ + 2 e⁻",
            "Mn²⁺ + 4 OH⁻ + 2 e⁻ → MnO₂ + 2 H₂O"
          ],
          "explain": "Carga −2 a ambos lados y átomos conservados."
        }
      ],
      "final": "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻."
    },
    {
      "code": "Q-BASICO-02",
      "topic": "BASICO",
      "title": "Dicromato con azufre: modelo 5B",
      "level": "Máster",
      "statement": "Ajusta S + K₂Cr₂O₇ → SO₂ + Cr₂O₃ + KOH en medio básico. Identifica oxidante y reductor.",
      "steps": [
        {
          "what": "Oxidación del azufre",
          "why": "S pasa de 0 a +4. Ajusta O y H usando OH⁻ y H₂O.",
          "q": "¿Semirreacción de oxidación?",
          "answer": "S + 4 OH⁻ → SO₂ + 2 H₂O + 4 e⁻",
          "options": [
            "S + 4 OH⁻ → SO₂ + 2 H₂O + 4 e⁻",
            "S + 2 OH⁻ → SO₂ + H₂O + 2 e⁻",
            "S + 4 OH⁻ + 4 e⁻ → SO₂ + 2 H₂O"
          ],
          "explain": "S pierde cuatro electrones. Carga −4 en ambos miembros."
        },
        {
          "what": "Reducción del dicromato",
          "why": "Dos Cr de +6 a +3: total 6 electrones.",
          "q": "¿Semirreacción en básico?",
          "answer": "Cr₂O₇²⁻ + 4 H₂O + 6 e⁻ → Cr₂O₃ + 8 OH⁻",
          "options": [
            "Cr₂O₇²⁻ + 4 H₂O + 6 e⁻ → Cr₂O₃ + 8 OH⁻",
            "Cr₂O₇²⁻ + 4 H₂O → Cr₂O₃ + 8 OH⁻ + 6 e⁻",
            "Cr₂O₇²⁻ + 2 H₂O + 3 e⁻ → Cr₂O₃ + 4 OH⁻"
          ],
          "explain": "Hay 2 Cr, 11 O, 8 H y carga −8 a cada lado."
        },
        {
          "what": "Iguala electrones",
          "why": "Mínimo común múltiplo de 4 y 6: 12.",
          "q": "¿Por qué factores multiplicas oxidación y reducción?",
          "answer": "3 y 2",
          "options": [
            "3 y 2",
            "2 y 3",
            "4 y 6"
          ],
          "explain": "3×4 = 2×6 = 12. Cancela 12 e⁻, 12 OH⁻ y 6 H₂O."
        },
        {
          "what": "Recupera los espectadores",
          "why": "Por 2 dicromatos, incorpora 4 K⁺ a ambos lados.",
          "q": "¿Global molecular?",
          "answer": "3 S + 2 K₂Cr₂O₇ + 2 H₂O → 3 SO₂ + 2 Cr₂O₃ + 4 KOH",
          "options": [
            "3 S + 2 K₂Cr₂O₇ + 2 H₂O → 3 SO₂ + 2 Cr₂O₃ + 4 KOH",
            "3 S + K₂Cr₂O₇ + 2 H₂O → 3 SO₂ + Cr₂O₃ + 4 KOH",
            "2 S + 3 K₂Cr₂O₇ → 2 SO₂ + 3 Cr₂O₃ + 6 KOH"
          ],
          "explain": "K=4, Cr=4, S=3, O=16 y H=4 en ambos lados."
        },
        {
          "what": "Agentes",
          "why": "Se reduce el Cr de +6 a +3 y se oxida S de 0 a +4.",
          "q": "¿Cuál es el oxidante?",
          "answer": "Cr₂O₇²⁻",
          "options": [
            "Cr₂O₇²⁻",
            "S",
            "SO₂"
          ],
          "explain": "El dicromato acepta electrones; el azufre los cede."
        }
      ],
      "final": "Iónica: 3 S + 2 Cr₂O₇²⁻ + 2 H₂O → 3 SO₂ + 2 Cr₂O₃ + 4 OH⁻. Molecular: 3 S + 2 K₂Cr₂O₇ + 2 H₂O → 3 SO₂ + 2 Cr₂O₃ + 4 KOH."
    },
    {
      "code": "Q-PIL-01",
      "topic": "PIL",
      "title": "La pila Daniell desde cero",
      "level": "Principiante",
      "statement": "Pila Zn²⁺/Zn (−0,76 V) y Cu²⁺/Cu (+0,34 V). Identifica cada electrodo, signo, circulación y potencial.",
      "steps": [
        {
          "what": "Mira la tabla",
          "why": "Los potenciales dados son SIEMPRE de reducción. El mayor se reduce.",
          "q": "¿En qué electrodo ocurre la reducción?",
          "answer": "Cu²⁺/Cu, cátodo",
          "options": [
            "Cu²⁺/Cu, cátodo",
            "Zn²⁺/Zn, cátodo",
            "En ambos electrodos"
          ],
          "explain": "0,34 > −0,76; Cu²⁺ recibe electrones."
        },
        {
          "what": "Escribe cada proceso",
          "why": "En una pila espontánea el ánodo es negativo y el cátodo positivo.",
          "q": "¿Qué pasa en el ánodo?",
          "answer": "Zn → Zn²⁺ + 2 e⁻ (−)",
          "options": [
            "Zn → Zn²⁺ + 2 e⁻ (−)",
            "Zn²⁺ + 2 e⁻ → Zn (+)",
            "Cu²⁺ + 2 e⁻ → Cu (−)"
          ],
          "explain": "El metal Zn pierde masa al oxidarse; los e⁻ salen por el cable."
        },
        {
          "what": "Cierra el circuito",
          "why": "El cable deja pasar electrones; el puente salino permite migración de iones.",
          "q": "¿Hacia dónde fluyen los electrones?",
          "answer": "Ánodo Zn → cátodo Cu por el cable",
          "options": [
            "Ánodo Zn → cátodo Cu por el cable",
            "Cátodo Cu → ánodo Zn por el puente",
            "Por dentro del puente salino"
          ],
          "explain": "Los aniones del puente van al ánodo y los cationes al cátodo; no pasan electrones por el puente."
        },
        {
          "what": "Calcula la fem",
          "why": "Resta los potenciales tabulados, sin multiplicarlos por coeficientes.",
          "q": "¿E° de la pila?",
          "answer": "0,34 − (−0,76) = 1,10 V",
          "options": [
            "0,34 − (−0,76) = 1,10 V",
            "0,34 + (−0,76) = −0,42 V",
            "−0,76 − 0,34 = −1,10 V"
          ],
          "explain": "E° > 0 indica proceso espontáneo en condiciones estándar."
        },
        {
          "what": "Lee la notación",
          "why": "Ánodo a la izquierda; doble barra = puente; cátodo a la derecha.",
          "q": "¿Notación de la pila?",
          "answer": "Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)",
          "options": [
            "Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)",
            "Cu(s) | Cu²⁺(aq) || Zn²⁺(aq) | Zn(s)",
            "Zn²⁺(aq) || Cu(s) | Zn(s)"
          ],
          "explain": "Las fases se separan con una barra; las semiceldas con dos."
        }
      ],
      "final": "Ánodo Zn (−), cátodo Cu (+), E° = 1,10 V. Global Zn + Cu²⁺ → Zn²⁺ + Cu. Oxidante Cu²⁺; reductor Zn."
    },
    {
      "code": "Q-PIL-02",
      "topic": "PIL",
      "title": "Pila máxima del examen: Li y Ag",
      "level": "Intermedio",
      "statement": "E°(V): Pb²⁺/Pb −0,13; Li⁺/Li −3,05; Ni²⁺/Ni −0,25; Fe²⁺/Fe −0,44; Na⁺/Na −2,71; Ag⁺/Ag +0,80. Elige la pila de máxima fem; indica agentes y metales que se oxidan más fácilmente que Fe.",
      "steps": [
        {
          "what": "Ordena los potenciales",
          "why": "Menor potencial de reducción significa mayor tendencia del metal a oxidarse.",
          "q": "¿Qué metales se oxidan más fácilmente que Fe?",
          "answer": "Li y Na",
          "options": [
            "Li y Na",
            "Pb y Ni",
            "Ag y Pb"
          ],
          "explain": "−3,05 y −2,71 son inferiores a −0,44 V."
        },
        {
          "what": "Busca los extremos",
          "why": "Para máxima diferencia, cátodo = mayor y ánodo = menor.",
          "q": "¿Par de electrodos?",
          "answer": "Ánodo Li; cátodo Ag",
          "options": [
            "Ánodo Li; cátodo Ag",
            "Ánodo Ag; cátodo Li",
            "Ánodo Ni; cátodo Pb"
          ],
          "explain": "Li es el más reductor; Ag⁺ es el ion más oxidante."
        },
        {
          "what": "Escribe inversiones",
          "why": "Invierte únicamente la semirreacción del ánodo.",
          "q": "¿Semirreacciones correctas?",
          "answer": "Li → Li⁺ + e⁻; Ag⁺ + e⁻ → Ag",
          "options": [
            "Li → Li⁺ + e⁻; Ag⁺ + e⁻ → Ag",
            "Li⁺ + e⁻ → Li; Ag → Ag⁺ + e⁻",
            "Li → Li⁺ + 2 e⁻; Ag⁺ + 2 e⁻ → Ag"
          ],
          "explain": "Cada metal intercambia 1 e⁻ en los pares dados."
        },
        {
          "what": "Resta con paréntesis",
          "why": "E° = E°cátodo − E°ánodo.",
          "q": "¿Máxima fem formal?",
          "answer": "0,80 − (−3,05) = 3,85 V",
          "options": [
            "0,80 − (−3,05) = 3,85 V",
            "0,80 − 3,05 = −2,25 V",
            "−3,05 − 0,80 = −3,85 V"
          ],
          "explain": "3,85 V y ΔG° < 0 en el modelo termodinámico. Li metálico no debe usarse en agua."
        },
        {
          "what": "Concluye con los agentes",
          "why": "Ag⁺ acepta un electrón de Li.",
          "q": "¿Oxidante y reductor?",
          "answer": "Ag⁺ oxidante; Li reductor",
          "options": [
            "Ag⁺ oxidante; Li reductor",
            "Ag oxidante; Li⁺ reductor",
            "Li oxidante; Ag⁺ reductor"
          ],
          "explain": "No confundas las especies iónicas y metálicas. Es una pila formal calculada con potenciales estándar."
        }
      ],
      "final": "Li + Ag⁺ → Li⁺ + Ag. E° = 3,85 V; Li y Na se oxidan más fácilmente que Fe. Esquema formal: Li(−) | Li⁺ || Ag⁺ | Ag(+); no es un montaje acuoso real con litio."
    },
    {
      "code": "Q-PIL-03",
      "topic": "PIL",
      "title": "Carga eléctrica y puente salino",
      "level": "Principiante",
      "statement": "En una pila Zn/Cu, explica la función del puente salino, el sentido de electrones y de la corriente convencional.",
      "steps": [
        {
          "what": "Detecta acumulación de cargas",
          "why": "En el ánodo aparecen cationes Zn²⁺.",
          "q": "¿Qué tipo de ion del puente se dirige al ánodo?",
          "answer": "Aniones",
          "options": [
            "Aniones",
            "Cationes",
            "Electrones"
          ],
          "explain": "Contrarrestan el exceso de carga positiva."
        },
        {
          "what": "Compensa el cátodo",
          "why": "Cu²⁺ se consume cuando se deposita Cu.",
          "q": "¿Qué tipo de ion del puente se dirige al cátodo?",
          "answer": "Cationes",
          "options": [
            "Cationes",
            "Aniones",
            "Electrones"
          ],
          "explain": "Compensan la disminución de carga positiva en esa disolución."
        },
        {
          "what": "Distingue flechas",
          "why": "En el cable, los electrones se mueven hacia el cátodo.",
          "q": "¿Sentido de la corriente convencional?",
          "answer": "Cátodo → ánodo",
          "options": [
            "Cátodo → ánodo",
            "Ánodo → cátodo",
            "Por el puente como electrones"
          ],
          "explain": "La corriente convencional en el cable tiene sentido opuesto al movimiento electrónico."
        },
        {
          "what": "Predice el fallo",
          "why": "Si no se mantiene la electroneutralidad, la reacción se frena.",
          "q": "¿Por qué se necesita el puente?",
          "answer": "Mantiene electroneutralidad y cierra circuito iónico",
          "options": [
            "Mantiene electroneutralidad y cierra circuito iónico",
            "Aporta electrones al ánodo",
            "Aumenta el potencial estándar del cobre"
          ],
          "explain": "El puente permite el flujo iónico, no el electrónico."
        }
      ],
      "final": "Electrones: ánodo → cátodo. Corriente convencional externa: cátodo → ánodo. Aniones → ánodo, cationes → cátodo."
    },
    {
      "code": "Q-EVA-01",
      "topic": "EVA",
      "title": "EVAU: cátodo de plata",
      "level": "Intermedio",
      "statement": "E°(Ag⁺/Ag)=0,80; Cu²⁺/Cu=0,34; Fe²⁺/Fe=−0,44; Au³⁺/Au=1,52; NO₃⁻/NO=0,96 V (ácido). Si se deposita plata, qué pares pueden ser ánodo y qué fem dan.",
      "steps": [
        {
          "what": "Fija el cátodo",
          "why": "Depositar Ag significa reducir Ag⁺.",
          "q": "¿Semirreacción de plata?",
          "answer": "Ag⁺ + e⁻ → Ag",
          "options": [
            "Ag⁺ + e⁻ → Ag",
            "Ag → Ag⁺ + e⁻",
            "Ag⁺ → Ag + e⁻"
          ],
          "explain": "Reducción de un catión a metal."
        },
        {
          "what": "Compara",
          "why": "Como el cátodo está fijado, el ánodo necesita E° menor que 0,80.",
          "q": "¿Qué metales sirven?",
          "answer": "Cu y Fe",
          "options": [
            "Cu y Fe",
            "Au y Fe",
            "Au y Cu"
          ],
          "explain": "Au tiene 1,52 V y no actuaría espontáneamente como ánodo frente a Ag⁺."
        },
        {
          "what": "Calcula la primera opción",
          "why": "Usa E°(Ag⁺/Ag) − E°(Cu²⁺/Cu).",
          "q": "¿E° Cu/Ag?",
          "answer": "0,46 V",
          "options": [
            "0,46 V",
            "1,14 V",
            "−0,46 V"
          ],
          "explain": "0,80−0,34=0,46."
        },
        {
          "what": "Calcula la segunda opción",
          "why": "Ahora E°(Fe²⁺/Fe) = −0,44.",
          "q": "¿E° Fe/Ag?",
          "answer": "1,24 V",
          "options": [
            "1,24 V",
            "0,36 V",
            "−1,24 V"
          ],
          "explain": "0,80−(−0,44)=1,24. La pila con Fe tiene mayor fem."
        },
        {
          "what": "Iguala e⁻",
          "why": "Fe → Fe²⁺ + 2 e⁻. Duplica la reacción de plata.",
          "q": "¿Global Fe/Ag?",
          "answer": "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag",
          "options": [
            "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag",
            "Fe + Ag⁺ → Fe²⁺ + Ag",
            "2 Fe + Ag⁺ → 2 Fe²⁺ + Ag"
          ],
          "explain": "Los potenciales no se multiplican, aunque sí las semirreacciones."
        }
      ],
      "final": "Cu/Ag 0,46 V; Fe/Ag 1,24 V. Globales M + 2 Ag⁺ → M²⁺ + 2 Ag (M=Cu o Fe)."
    },
    {
      "code": "Q-EVA-02",
      "topic": "EVA",
      "title": "EVAU: se deposita plata sobre hierro",
      "level": "Difícil",
      "statement": "E° Ag⁺/Ag=+0,80; Fe²⁺/Fe=−0,44; Mn²⁺/Mn=−1,18 V. Una barra de Fe se introduce en disoluciones de Ag⁺ y Mn²⁺. Decide en cuál se recubre.",
      "steps": [
        {
          "what": "Predice el proceso",
          "why": "Si hay depósito, el ion de la disolución se reduce y el Fe se oxida.",
          "q": "¿E° para Ag⁺ sobre Fe?",
          "answer": "0,80 − (−0,44) = 1,24 V",
          "options": [
            "0,80 − (−0,44) = 1,24 V",
            "−0,44 − 0,80 = −1,24 V",
            "0,80 − 0,44 = 0,36 V"
          ],
          "explain": "Es favorable estándar: Ag⁺ se reduce sobre el metal."
        },
        {
          "what": "Ajusta electrones",
          "why": "Fe cede 2 e⁻ y Ag⁺ acepta uno.",
          "q": "¿Global?",
          "answer": "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag",
          "options": [
            "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag",
            "2 Fe + Ag⁺ → 2 Fe²⁺ + Ag",
            "Fe²⁺ + 2 Ag → Fe + 2 Ag⁺"
          ],
          "explain": "Masa y carga +2 en ambos lados."
        },
        {
          "what": "Prueba manganeso",
          "why": "Suponiendo deposición, Mn²⁺ sería cátodo.",
          "q": "¿E° para Mn²⁺ sobre Fe?",
          "answer": "−1,18 − (−0,44) = −0,74 V",
          "options": [
            "−1,18 − (−0,44) = −0,74 V",
            "0,74 V",
            "−1,62 V"
          ],
          "explain": "El proceso propuesto tiene E° negativo; no es espontáneo en estándar."
        },
        {
          "what": "Justifica",
          "why": "No basta decir que el ion existe: hay que comparar potenciales.",
          "q": "¿Conclusión?",
          "answer": "Ag sí; Mn no, en condiciones estándar",
          "options": [
            "Ag sí; Mn no, en condiciones estándar",
            "Ambos se depositan",
            "Mn sí; Ag no"
          ],
          "explain": "La reducción de Ag⁺ acoplada a oxidación Fe es favorable; Mn²⁺ no."
        }
      ],
      "final": "Ag se deposita (1,24 V); Mn no (−0,74 V para esa reacción)."
    },
    {
      "code": "Q-EVA-03",
      "topic": "EVA",
      "title": "EVAU: Cr/Ni, diagrama y notación",
      "level": "Difícil",
      "statement": "Potenciales Cr³⁺/Cr=−0,74 V y Ni²⁺/Ni=−0,25 V. Obtén semirreacciones, global, notación, fem y predice si Cr resiste una disolución de NiSO₄.",
      "steps": [
        {
          "what": "Ordena",
          "why": "−0,25 es mayor que −0,74.",
          "q": "¿Electrodos?",
          "answer": "Cr ánodo, Ni cátodo",
          "options": [
            "Cr ánodo, Ni cátodo",
            "Ni ánodo, Cr cátodo",
            "Ambos cátodos"
          ],
          "explain": "Cr se oxida, Ni²⁺ se reduce."
        },
        {
          "what": "Iguala los electrones",
          "why": "Cr → Cr³⁺ + 3 e⁻; Ni²⁺ + 2 e⁻ → Ni.",
          "q": "¿Ecuación global ajustada?",
          "answer": "2 Cr + 3 Ni²⁺ → 2 Cr³⁺ + 3 Ni",
          "options": [
            "2 Cr + 3 Ni²⁺ → 2 Cr³⁺ + 3 Ni",
            "Cr + Ni²⁺ → Cr³⁺ + Ni",
            "3 Cr + 2 Ni²⁺ → 3 Cr³⁺ + 2 Ni"
          ],
          "explain": "MCM(3,2)=6. Cargas +6 en ambos lados."
        },
        {
          "what": "Escribe fases",
          "why": "Metal/ion a la izquierda, ion/metal a la derecha.",
          "q": "¿Notación?",
          "answer": "Cr(s) | Cr³⁺(aq) || Ni²⁺(aq) | Ni(s)",
          "options": [
            "Cr(s) | Cr³⁺(aq) || Ni²⁺(aq) | Ni(s)",
            "Ni(s) | Ni²⁺(aq) || Cr³⁺(aq) | Cr(s)",
            "Cr(s) || Ni(s)"
          ],
          "explain": "El puente salino se representa con ||."
        },
        {
          "what": "Calcula fem y signo",
          "why": "E° = −0,25 − (−0,74).",
          "q": "¿Valor y espontaneidad estándar?",
          "answer": "0,49 V; espontánea",
          "options": [
            "0,49 V; espontánea",
            "−0,49 V; espontánea",
            "0,99 V; no espontánea"
          ],
          "explain": "E° positivo implica ΔG° negativo."
        },
        {
          "what": "Aplica al contacto directo",
          "why": "El sulfato es espectador; Ni²⁺ actúa como oxidante.",
          "q": "¿Es idóneo Cr para contener NiSO₄?",
          "answer": "No en el modelo estándar: Cr se oxida",
          "options": [
            "No en el modelo estándar: Cr se oxida",
            "Sí, porque Cr es el cátodo",
            "Sí, porque no hay puente salino"
          ],
          "explain": "La reacción directa puede suceder sin puente; en la práctica influyen cinética y pasivación."
        }
      ],
      "final": "E°=0,49 V. 2 Cr + 3 Ni²⁺ → 2 Cr³⁺ + 3 Ni. Cr(s)|Cr³⁺(aq)||Ni²⁺(aq)|Ni(s)."
    },
    {
      "code": "Q-EVA-04",
      "topic": "EVA",
      "title": "EVAU: máximo voltaje y Gibbs",
      "level": "Máster",
      "statement": "E° Au³⁺/Au=1,52 V; Mn²⁺/Mn=−1,18 V; Ag⁺/Ag=0,80 V. Construye la pila formal de mayor fem y razona el signo de ΔG°.",
      "steps": [
        {
          "what": "Extremos",
          "why": "Cuanto mayor E° de reducción, mayor tendencia del ion a reducirse.",
          "q": "¿Qué especies reaccionan?",
          "answer": "Mn y Au³⁺",
          "options": [
            "Mn y Au³⁺",
            "Au y Mn²⁺",
            "Ag y Mn"
          ],
          "explain": "Mn metal cede electrones; Au³⁺ los gana."
        },
        {
          "what": "Ajuste",
          "why": "Mn pierde 2 e⁻; Au³⁺ acepta 3 e⁻.",
          "q": "¿Global ajustada?",
          "answer": "3 Mn + 2 Au³⁺ → 3 Mn²⁺ + 2 Au",
          "options": [
            "3 Mn + 2 Au³⁺ → 3 Mn²⁺ + 2 Au",
            "2 Mn + 3 Au³⁺ → 2 Mn²⁺ + 3 Au",
            "Mn + Au³⁺ → Mn²⁺ + Au"
          ],
          "explain": "Se intercambian 6 e⁻."
        },
        {
          "what": "Potencial intensivo",
          "why": "No multipliques E° por los coeficientes.",
          "q": "¿Fem?",
          "answer": "2,70 V",
          "options": [
            "2,70 V",
            "6,40 V",
            "0,34 V"
          ],
          "explain": "1,52−(−1,18)=2,70 V."
        },
        {
          "what": "Relaciona con Gibbs",
          "why": "ΔG° y E° tienen signos opuestos; n y F son positivos.",
          "q": "¿Qué signo tiene ΔG°?",
          "answer": "Negativo, proceso espontáneo estándar",
          "options": [
            "Negativo, proceso espontáneo estándar",
            "Positivo, proceso espontáneo",
            "Cero, proceso espontáneo"
          ],
          "explain": "No se exige memorizar ΔG°=−nFE° en este examen; basta la relación de signos."
        }
      ],
      "final": "3 Mn + 2 Au³⁺ → 3 Mn²⁺ + 2 Au; E°=2,70 V, ΔG°<0."
    },
    {
      "code": "Q-EVA-05",
      "topic": "EVA",
      "title": "EVAU: plata en medio nítrico",
      "level": "Máster",
      "statement": "E°(NO₃⁻/NO)=0,96 V y E°(Ag⁺/Ag)=0,80 V. En medio ácido, justifica si Ag se disuelve y ajusta la reacción iónica.",
      "steps": [
        {
          "what": "Selecciona oxidante",
          "why": "El nitrato en medio ácido tiene mayor E°.",
          "q": "¿Qué se reduce?",
          "answer": "NO₃⁻ → NO",
          "options": [
            "NO₃⁻ → NO",
            "Ag⁺ → Ag",
            "H₂O → O₂"
          ],
          "explain": "El N pasa de +5 en nitrato a +2 en NO."
        },
        {
          "what": "Ajusta reducción",
          "why": "Añade 2 H₂O a la derecha, 4 H⁺ y 3 e⁻ a la izquierda.",
          "q": "¿Semirreacción?",
          "answer": "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O",
          "options": [
            "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O",
            "NO₃⁻ + 2 H⁺ + e⁻ → NO + H₂O",
            "NO₃⁻ + 4 H⁺ → NO + 2 H₂O + 3 e⁻"
          ],
          "explain": "Carga izquierda −1+4−3=0."
        },
        {
          "what": "Suma con Ag",
          "why": "Ag → Ag⁺ + e⁻ se multiplica por 3.",
          "q": "¿Global?",
          "answer": "NO₃⁻ + 4 H⁺ + 3 Ag → NO + 2 H₂O + 3 Ag⁺",
          "options": [
            "NO₃⁻ + 4 H⁺ + 3 Ag → NO + 2 H₂O + 3 Ag⁺",
            "NO₃⁻ + 4 H⁺ + Ag → NO + 2 H₂O + Ag⁺",
            "NO₃⁻ + 3 Ag⁺ → NO + 3 Ag"
          ],
          "explain": "Se cancelan 3 electrones."
        },
        {
          "what": "Justifica con potencial",
          "why": "E° = 0,96 − 0,80.",
          "q": "¿Conclusión?",
          "answer": "0,16 V; Ag puede oxidarse",
          "options": [
            "0,16 V; Ag puede oxidarse",
            "−0,16 V; Ag puede oxidarse",
            "1,76 V; Ag se reduce"
          ],
          "explain": "E° estándar positivo. En condiciones reales depende de concentración y cinética."
        }
      ],
      "final": "NO₃⁻ + 4 H⁺ + 3 Ag → NO + 2 H₂O + 3 Ag⁺; E°=0,16 V."
    },
    {
      "code": "Q-EST-01",
      "topic": "EST",
      "title": "Aire y rendimiento: modelo arsénico",
      "level": "Difícil",
      "statement": "2 H₃AsO₃ + O₂ → 2 H₃AsO₄. Por 1 mol de ácido arsenioso, calcula aire al 21% O₂ en CN (22,4 L/mol) y O₂ sobrante si el rendimiento equivale a una conversión del 57%.",
      "steps": [
        {
          "what": "Usa proporción molar",
          "why": "Los coeficientes del ajuste dan la relación mol/mol.",
          "q": "¿Moles de O₂ necesarios?",
          "answer": "0,5 mol",
          "options": [
            "0,5 mol",
            "2 mol",
            "1 mol"
          ],
          "explain": "1×(1/2)=0,5 mol de O₂."
        },
        {
          "what": "Pasa a litros",
          "why": "En CN, 1 mol gas ocupa 22,4 L.",
          "q": "¿Volumen de O₂ teórico?",
          "answer": "11,2 L",
          "options": [
            "11,2 L",
            "22,4 L",
            "44,8 L"
          ],
          "explain": "0,5×22,4=11,2 L."
        },
        {
          "what": "Corrige por fracción de aire",
          "why": "El O₂ es el 21% del volumen de aire.",
          "q": "¿Volumen de aire?",
          "answer": "53,33 L",
          "options": [
            "53,33 L",
            "2,35 L",
            "11,2 L"
          ],
          "explain": "11,2/0,21=53,33 L."
        },
        {
          "what": "Calcula el sobrante",
          "why": "Si se consume el 57%, queda el 43%.",
          "q": "¿Oxígeno sin reaccionar?",
          "answer": "4,82 L",
          "options": [
            "4,82 L",
            "6,38 L",
            "0,43 L"
          ],
          "explain": "11,2×0,43=4,816 L."
        }
      ],
      "final": "0,5 mol O₂; 11,2 L O₂; 53,33 L de aire; 4,82 L de O₂ sobrantes."
    },
    {
      "code": "Q-EST-02",
      "topic": "EST",
      "title": "Dicromato: de gramos a litros",
      "level": "Difícil",
      "statement": "3 S + 2 K₂Cr₂O₇ + 2 H₂O → 3 SO₂ + 2 Cr₂O₃ + 4 KOH. Para 15 g K₂Cr₂O₇ (M=294,2 g/mol), calcula S necesario y SO₂ a 1 atm y 25 °C (R=0,082; M(S)=32).",
      "steps": [
        {
          "what": "Convierte masa a moles",
          "why": "n=m/M. Divide gramos por gramos/mol.",
          "q": "¿Moles de dicromato?",
          "answer": "0,0510 mol",
          "options": [
            "0,0510 mol",
            "4,413 mol",
            "19,61 mol"
          ],
          "explain": "15/294,2=0,0509857 mol."
        },
        {
          "what": "Aplica la proporción 3/2",
          "why": "Tanto S consumido como SO₂ generado tienen coeficiente 3.",
          "q": "¿Moles de S y SO₂?",
          "answer": "0,0765 mol de cada uno",
          "options": [
            "0,0765 mol de cada uno",
            "0,0340 mol de cada uno",
            "0,0510 mol de cada uno"
          ],
          "explain": "0,0509857×3/2=0,0764786 mol."
        },
        {
          "what": "Pasa a gramos",
          "why": "m=nM.",
          "q": "¿Masa S?",
          "answer": "2,45 g",
          "options": [
            "2,45 g",
            "1,63 g",
            "0,00239 g"
          ],
          "explain": "0,0764786×32=2,4473 g."
        },
        {
          "what": "Temperatura absoluta",
          "why": "Usa PV=nRT y T=25+273,15 K.",
          "q": "¿Volumen SO₂?",
          "answer": "1,87 L",
          "options": [
            "1,87 L",
            "0,157 L",
            "22,4 L"
          ],
          "explain": "0,0764786×0,082×298,15/1≈1,87 L."
        }
      ],
      "final": "S: 2,45 g; SO₂: 1,87 L (1 atm, 298,15 K)."
    },
    {
      "code": "Q-EST-03",
      "topic": "EST",
      "title": "Cambio de unidades y proporciones",
      "level": "Principiante",
      "statement": "Se producen 0,25 mol de CO₂. Calcula su masa (M=44 g/mol), número de moles a partir de 11 g y volumen en CN.",
      "steps": [
        {
          "what": "Reconoce magnitud",
          "why": "M convierte mol en gramos.",
          "q": "¿Fórmula para masa?",
          "answer": "m=n×M",
          "options": [
            "m=n×M",
            "m=n/M",
            "m=M/n"
          ],
          "explain": "Las unidades mol × g/mol = g."
        },
        {
          "what": "Calcula",
          "why": "0,25×44.",
          "q": "¿Masa de CO₂?",
          "answer": "11 g",
          "options": [
            "11 g",
            "176 g",
            "0,00568 g"
          ],
          "explain": "Un cuarto de 44 es 11."
        },
        {
          "what": "Invierte",
          "why": "n=m/M.",
          "q": "¿Moles en 11 g?",
          "answer": "0,25 mol",
          "options": [
            "0,25 mol",
            "484 mol",
            "4 mol"
          ],
          "explain": "11/44=0,25."
        },
        {
          "what": "Aplica CN",
          "why": "Multiplica por 22,4 L/mol.",
          "q": "¿Volumen?",
          "answer": "5,6 L",
          "options": [
            "5,6 L",
            "89,6 L",
            "11 L"
          ],
          "explain": "0,25×22,4=5,6 L."
        }
      ],
      "final": "11 g; 0,25 mol; 5,6 L a CN."
    },
    {
      "code": "Q-ELE-01",
      "topic": "ELE",
      "title": "Electrólisis de aluminio: modelo 5A",
      "level": "Difícil",
      "statement": "Deposita 1,0 kg Al a 400 A. Datos: M(Al)=27 g/mol, F=96485 C/mol e⁻, E° Al³⁺/Al=−1,66 V; O₂/H₂O=+1,23 V. Supón rendimiento de corriente del 100%. Compara el proceso formal con la celda real industrial.",
      "steps": [
        {
          "what": "Identifica cátodo",
          "why": "En electrólisis el cátodo sigue siendo reducción, pero es negativo por la fuente externa.",
          "q": "¿Semirreacción?",
          "answer": "Al³⁺ + 3 e⁻ → Al (−)",
          "options": [
            "Al³⁺ + 3 e⁻ → Al (−)",
            "Al → Al³⁺ + 3 e⁻ (+)",
            "Al³⁺ + e⁻ → Al (+)"
          ],
          "explain": "La carga +3 requiere tres electrones."
        },
        {
          "what": "Calcula electrones",
          "why": "1000 g / 27 = 37,04 mol Al. Cada mol necesita 3 mol de e⁻.",
          "q": "¿Moles de e⁻?",
          "answer": "111,11 mol",
          "options": [
            "111,11 mol",
            "12,35 mol",
            "37,04 mol"
          ],
          "explain": "3×1000/27=111,11."
        },
        {
          "what": "Calcula tiempo",
          "why": "Q=n(e⁻)F; I=Q/t. Divide segundos por 3600.",
          "q": "¿Tiempo?",
          "answer": "7,44 h",
          "options": [
            "7,44 h",
            "2,48 h",
            "26,8 h"
          ],
          "explain": "111,11×96485/400=26801,4 s; /3600≈7,44 h."
        },
        {
          "what": "Distingue modelo",
          "why": "Oxidación del agua en ácido: inversa del par O₂/H₂O. En fundido el O²⁻ se oxida.",
          "q": "¿Semirreacción acuosa formal?",
          "answer": "2 H₂O → O₂ + 4 H⁺ + 4 e⁻",
          "options": [
            "2 H₂O → O₂ + 4 H⁺ + 4 e⁻",
            "O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O",
            "O²⁻ + H₂O → O₂ + e⁻"
          ],
          "explain": "En fundido: 2 O²⁻ → O₂ + 4 e⁻; en ácido libre O²⁻ se protona. El carbono puede consumirse formando CO₂."
        },
        {
          "what": "Calcula potencial de la reacción impuesta",
          "why": "Cátodo −1,66; ánodo (tabulado reducción) +1,23.",
          "q": "¿E° formal?",
          "answer": "−2,89 V; no espontáneo",
          "options": [
            "−2,89 V; no espontáneo",
            "2,89 V; espontáneo",
            "−0,43 V; espontáneo"
          ],
          "explain": "−1,66−1,23=−2,89. Requiere energía eléctrica. No es el voltaje operativo industrial real."
        }
      ],
      "final": "t≈7,44 h; E° formal=−2,89 V. En fundido 2 O²⁻ → O₂ + 4 e⁻; en agua ácida 2 H₂O → O₂ + 4 H⁺ + 4 e⁻."
    },
    {
      "code": "Q-ELE-02",
      "topic": "ELE",
      "title": "Electrólisis de plata (EVAU)",
      "level": "Intermedio",
      "statement": "Se depositan 10 g Ag con una corriente de 0,70 A. M=107,87 g/mol, F=96485 C/mol e⁻. Supón rendimiento 100%. Halla tiempo.",
      "steps": [
        {
          "what": "Escribe reducción",
          "why": "Ag⁺ necesita un electrón por átomo.",
          "q": "¿Semirreacción?",
          "answer": "Ag⁺ + e⁻ → Ag",
          "options": [
            "Ag⁺ + e⁻ → Ag",
            "Ag → Ag⁺ + e⁻",
            "Ag⁺ + 2 e⁻ → Ag"
          ],
          "explain": "Conserva carga: +1−1=0."
        },
        {
          "what": "Calcula mol de plata",
          "why": "n=m/M.",
          "q": "¿Moles de electrones?",
          "answer": "0,0927 mol",
          "options": [
            "0,0927 mol",
            "10 mol",
            "0,1854 mol"
          ],
          "explain": "10/107,87 = 0,09270 mol; relación 1:1."
        },
        {
          "what": "Calcula carga",
          "why": "Q=nF.",
          "q": "¿Carga necesaria aproximada?",
          "answer": "8945 C",
          "options": [
            "8945 C",
            "0,000000961 C",
            "96485 C"
          ],
          "explain": "0,09270×96485≈8945 C."
        },
        {
          "what": "Calcula duración",
          "why": "t=Q/I.",
          "q": "¿Tiempo aproximado?",
          "answer": "3,55 h",
          "options": [
            "3,55 h",
            "2,48 h",
            "0,0927 h"
          ],
          "explain": "8945/0,70≈12778 s; /3600≈3,55 h."
        }
      ],
      "final": "t≈12 778 s = 3,55 h. Las cifras varían ligeramente si M(Ag) se redondea."
    },
    {
      "code": "Q-ORG-01",
      "topic": "ORG",
      "title": "Formulación inorgánica del examen",
      "level": "Principiante",
      "statement": "Nombra H₃AsO₃, H₃AsO₄ y HClO; formula peróxido de hidrógeno y permanganato de potasio.",
      "steps": [
        {
          "what": "Distingue estados de As",
          "why": "As +3: sufijo −oso; As +5: −ico.",
          "q": "¿Nombres respectivos?",
          "answer": "Ácido arsenioso y ácido arsénico",
          "options": [
            "Ácido arsenioso y ácido arsénico",
            "Ácido arsénico y ácido arsenioso",
            "Ácido perarsénico y ácido hipoarsenioso"
          ],
          "explain": "También se admiten ortoarsenioso y ortoarsénico."
        },
        {
          "what": "Calcula Cl",
          "why": "+1+x−2=0: x=+1.",
          "q": "¿Nombre tradicional HClO?",
          "answer": "Ácido hipocloroso",
          "options": [
            "Ácido hipocloroso",
            "Ácido clórico",
            "Ácido perclórico"
          ],
          "explain": "El menor estado de oxidación de la serie usa hipo−...−oso."
        },
        {
          "what": "Reconoce peróxido",
          "why": "En H₂O₂ el O tiene número −1.",
          "q": "¿Fórmula de peróxido de hidrógeno?",
          "answer": "H₂O₂",
          "options": [
            "H₂O₂",
            "H₂O",
            "HO₂⁻"
          ],
          "explain": "Peróxido de hidrógeno es agua oxigenada."
        },
        {
          "what": "Combina iones",
          "why": "K⁺ y MnO₄⁻ requieren relación 1:1.",
          "q": "¿Fórmula de permanganato de potasio?",
          "answer": "KMnO₄",
          "options": [
            "KMnO₄",
            "K₂MnO₄",
            "KMnO₃"
          ],
          "explain": "Las cargas +1 y −1 se neutralizan."
        }
      ],
      "final": "H₃AsO₃ arsenioso; H₃AsO₄ arsénico; HClO hipocloroso; H₂O₂; KMnO₄."
    },
    {
      "code": "Q-ORG-02",
      "topic": "ORG",
      "title": "Grupos funcionales e isomería",
      "level": "Intermedio",
      "statement": "Compara A: CH₃–CO–CH₂–CH(CH₃)₂; B: CH₃–CH(OH)–CH(CH₃)–CH₂–CH₃; C: CH₃–C(CH₃)₂–CH₂–CHO; D: CH₃–CH₂–CH₂–O–CH₂–CH₂–CH₃.",
      "steps": [
        {
          "what": "A: grupo prioritario",
          "why": "C=O en medio de la cadena = cetona. Numera para acercarlo al C2.",
          "q": "¿Nombre de A?",
          "answer": "4-metilpentan-2-ona",
          "options": [
            "4-metilpentan-2-ona",
            "2-metilpentan-4-ona",
            "4-metilpentanal"
          ],
          "explain": "Cadena principal 5 C, carbonilo en 2, metilo en 4."
        },
        {
          "what": "B: localiza OH",
          "why": "Numera desde el extremo que da menor localizador al OH.",
          "q": "¿Nombre de B?",
          "answer": "3-metilpentan-2-ol",
          "options": [
            "3-metilpentan-2-ol",
            "3-metilpentan-4-ol",
            "2-metilpentan-3-ol"
          ],
          "explain": "OH en 2; CH₃ ramificado en 3."
        },
        {
          "what": "C: aldehído",
          "why": "CHO es el carbono 1. Cadena de cuatro C.",
          "q": "¿Nombre de C?",
          "answer": "3,3-dimetilbutanal",
          "options": [
            "3,3-dimetilbutanal",
            "2,2-dimetilbutanal",
            "3-metilpentan-2-ona"
          ],
          "explain": "Dos metilos en C3."
        },
        {
          "what": "D: éter",
          "why": "Ambos lados del O tienen tres C.",
          "q": "¿Nombre y fórmula de D?",
          "answer": "1-propoxipropano; C₆H₁₄O",
          "options": [
            "1-propoxipropano; C₆H₁₄O",
            "Propanona; C₆H₁₂O",
            "Propanoato de propilo; C₆H₁₂O₂"
          ],
          "explain": "También éter dipropílico. El enlace C–O–C es éter."
        },
        {
          "what": "Compara fórmulas",
          "why": "A y C: C₆H₁₂O. B y D: C₆H₁₄O.",
          "q": "¿Qué pares son isómeros de función?",
          "answer": "A/C y B/D",
          "options": [
            "A/C y B/D",
            "A/B y C/D",
            "A/D y B/C"
          ],
          "explain": "Misma fórmula molecular, diferente grupo funcional."
        }
      ],
      "final": "A 4-metilpentan-2-ona, C₆H₁₂O; B 3-metilpentan-2-ol, C₆H₁₄O; C 3,3-dimetilbutanal, C₆H₁₂O; D 1-propoxipropano, C₆H₁₄O. A/C y B/D isómeros de función."
    },
    {
      "code": "Q-ORG-03",
      "topic": "ORG",
      "title": "Leucina: cadena e isómero",
      "level": "Intermedio",
      "statement": "Escribe la fórmula semidesarrollada de ácido 2-amino-4-metilpentanoico (leucina), fórmula molecular y un isómero de cadena.",
      "steps": [
        {
          "what": "C1 es COOH",
          "why": "Pentanoico tiene 5 C contando el ácido.",
          "q": "¿Dónde van amino y metilo?",
          "answer": "NH₂ en C2; CH₃ en C4",
          "options": [
            "NH₂ en C2; CH₃ en C4",
            "NH₂ en C4; CH₃ en C2",
            "NH₂ en C1; CH₃ en C5"
          ],
          "explain": "Los números son posiciones de sustituyentes."
        },
        {
          "what": "Monta la cadena",
          "why": "Escribe desde el ácido: HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃.",
          "q": "¿Cuál es correcta?",
          "answer": "HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃",
          "options": [
            "HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃",
            "HOOC–CH₂–CH(NH₂)–CH(CH₃)–CH₃",
            "HOOC–CH(NH₂)–CH₂–CH₂–CH₃"
          ],
          "explain": "La tercera pierde un carbono; la segunda cambia posición amino."
        },
        {
          "what": "Cuenta todos los átomos",
          "why": "Incluye H del ácido y NH₂.",
          "q": "¿Fórmula molecular?",
          "answer": "C₆H₁₃NO₂",
          "options": [
            "C₆H₁₃NO₂",
            "C₅H₁₁NO₂",
            "C₆H₁₂NO₂"
          ],
          "explain": "C=6; H=1+1+2+1+3+3+2=13."
        },
        {
          "what": "Desramifica sin cambiar fórmula",
          "why": "Conserva COOH y NH₂, cambia esqueleto carbonado.",
          "q": "¿Isómero de cadena?",
          "answer": "Ácido 2-aminohexanoico",
          "options": [
            "Ácido 2-aminohexanoico",
            "Ácido 2-aminopentanoico",
            "Ácido 2-amino-4-metilpentanoico"
          ],
          "explain": "HOOC–CH(NH₂)–CH₂–CH₂–CH₂–CH₃ es lineal; conserva C₆H₁₃NO₂."
        }
      ],
      "final": "Leucina HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃, C₆H₁₃NO₂. Isómero: ácido 2-aminohexanoico."
    },
    {
      "code": "Q-REA-01",
      "topic": "REA",
      "title": "Adición de HBr y regla de Markovnikov",
      "level": "Intermedio",
      "statement": "Propón un alqueno que dé 3-bromohexano como único isómero constitucional por adición de HBr.",
      "steps": [
        {
          "what": "Identifica reacción",
          "why": "El doble enlace abre y se incorporan H y Br.",
          "q": "¿Tipo?",
          "answer": "Adición electrófila",
          "options": [
            "Adición electrófila",
            "Eliminación",
            "Esterificación"
          ],
          "explain": "Se añade HBr al enlace doble (sin peróxidos)."
        },
        {
          "what": "Busca simetría",
          "why": "Si los C del doble enlace son equivalentes, no aparecen dos posiciones diferentes del Br.",
          "q": "¿Alqueno de partida?",
          "answer": "Hex-3-eno",
          "options": [
            "Hex-3-eno",
            "Hex-1-eno",
            "Hex-2-eno"
          ],
          "explain": "CH₃CH₂CH=CHCH₂CH₃ es simétrico."
        },
        {
          "what": "Completa producto",
          "why": "H se añade a un C y Br al otro.",
          "q": "¿Producto?",
          "answer": "CH₃–CH₂–CH(Br)–CH₂–CH₂–CH₃",
          "options": [
            "CH₃–CH₂–CH(Br)–CH₂–CH₂–CH₃",
            "CH₃–CH(Br)–CH₂–CH₂–CH₂–CH₃",
            "CH₃–CH₂–CHBr=CH–CH₂–CH₃"
          ],
          "explain": "3-bromohexano. En un medio aquiral pueden formarse los dos enantiómeros."
        },
        {
          "what": "Nombra regla",
          "why": "La regla usual orienta H al C más hidrogenado; aquí ambos son equivalentes.",
          "q": "¿Regla?",
          "answer": "Markovnikov",
          "options": [
            "Markovnikov",
            "Záitsev",
            "Faraday"
          ],
          "explain": "En el hex-3-eno no hay una preferencia constitucional entre los dos C equivalentes."
        }
      ],
      "final": "Hex-3-eno + HBr → 3-bromohexano; adición electrófila, regla de Markovnikov (simetría; puede ser racémico)."
    },
    {
      "code": "Q-REA-02",
      "topic": "REA",
      "title": "Deshidratación y regla de Záitsev",
      "level": "Difícil",
      "statement": "3-metilpentan-2-ol + H₂SO₄ en caliente. Predice los alquenos esperados según el modelo del examen.",
      "steps": [
        {
          "what": "Identifica reactivo",
          "why": "El alcohol pierde H₂O en medio ácido.",
          "q": "¿Tipo de reacción?",
          "answer": "Eliminación (deshidratación)",
          "options": [
            "Eliminación (deshidratación)",
            "Adición de agua",
            "Sustitución nucleófila"
          ],
          "explain": "Se elimina OH y un H de carbono vecino."
        },
        {
          "what": "Elimina hacia C3",
          "why": "Forma C2=C3, doble enlace con más sustituyentes carbonados.",
          "q": "¿Producto principal según Záitsev?",
          "answer": "3-metilpent-2-eno",
          "options": [
            "3-metilpent-2-eno",
            "3-metilpent-1-eno",
            "3-metilpentano"
          ],
          "explain": "CH₃–CH=C(CH₃)–CH₂–CH₃ posee tres sustituyentes carbonados en el doble enlace."
        },
        {
          "what": "Elimina hacia C1",
          "why": "Forma C1=C2.",
          "q": "¿Producto alternativo directo?",
          "answer": "3-metilpent-1-eno",
          "options": [
            "3-metilpent-1-eno",
            "3-metilpent-3-eno",
            "3-metilpentan-2-ona"
          ],
          "explain": "CH₂=CH–CH(CH₃)–CH₂–CH₃. En una reacción real pueden existir otros productos por reorganización."
        },
        {
          "what": "Nombra regla y subproducto",
          "why": "Cada molécula de alcohol elimina una molécula de agua.",
          "q": "¿Regla y subproducto?",
          "answer": "Záitsev; H₂O",
          "options": [
            "Záitsev; H₂O",
            "Markovnikov; H₂",
            "Faraday; O₂"
          ],
          "explain": "El alqueno más sustituido suele ser mayoritario."
        }
      ],
      "final": "Productos directos: 3-metilpent-2-eno (mayoritario) o 3-metilpent-1-eno (minoritario), más H₂O; eliminación, Záitsev."
    },
    {
      "code": "Q-REA-03",
      "topic": "REA",
      "title": "Leucina: esterificación y sustitución formal",
      "level": "Difícil",
      "statement": "Leucina HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃. Escribe su reacción con metanol, y el producto de sustituir formalmente NH₂ por OH.",
      "steps": [
        {
          "what": "Localiza el ácido",
          "why": "COOH + CH₃OH produce COOCH₃ + H₂O.",
          "q": "¿Grupo que cambia?",
          "answer": "COOH → COOCH₃",
          "options": [
            "COOH → COOCH₃",
            "NH₂ → NHCH₃",
            "CH₃ → COOH"
          ],
          "explain": "El carboxilo se esterifica."
        },
        {
          "what": "Escribe producto",
          "why": "Conserva el resto de carbonos y NH₂.",
          "q": "¿Nombre del éster?",
          "answer": "2-amino-4-metilpentanoato de metilo",
          "options": [
            "2-amino-4-metilpentanoato de metilo",
            "2-aminohexanoato de metilo",
            "4-metilpentan-2-amina"
          ],
          "explain": "El radical metilo viene del metanol."
        },
        {
          "what": "Clasifica",
          "why": "Ácido carboxílico + alcohol, en equilibrio.",
          "q": "¿Reacción y coproducto?",
          "answer": "Esterificación; agua",
          "options": [
            "Esterificación; agua",
            "Eliminación; HBr",
            "Adición; agua"
          ],
          "explain": "Esterificación de Fischer, suele catalizarse con ácido."
        },
        {
          "what": "Cambia solo el amino",
          "why": "Si el enunciado manda reemplazar NH₂ por OH, no elimines otros sustituyentes.",
          "q": "¿Nombre correcto?",
          "answer": "Ácido 2-hidroxi-4-metilpentanoico",
          "options": [
            "Ácido 2-hidroxi-4-metilpentanoico",
            "Ácido 2-hidroxipentanoico",
            "Ácido 4-hidroxi-2-metilpentanoico"
          ],
          "explain": "La corrección manuscrita omite 4-metil en el nombre, aunque lo conserva en el dibujo."
        }
      ],
      "final": "CH₃O–C(=O)–CH(NH₂)–CH₂–CH(CH₃)–CH₃ + H₂O; ácido 2-hidroxi-4-metilpentanoico HOOC–CH(OH)–CH₂–CH(CH₃)–CH₃."
    },
    {
      "code": "Q-REA-04",
      "topic": "REA",
      "title": "Reducción de un ácido carboxílico",
      "level": "Máster",
      "statement": "La leucina reacciona con un reductor. Distingue la reducción completa usual del producto parcial que figura en la solución manuscrita del examen.",
      "steps": [
        {
          "what": "Observa el grupo",
          "why": "El carboxilo es el grupo susceptible de reducción con un reductor adecuado.",
          "q": "¿Qué grupo se reduce?",
          "answer": "–COOH",
          "options": [
            "–COOH",
            "–CH₃",
            "–NH₂"
          ],
          "explain": "Con un reductor fuerte apropiado, el carbono carboxílico baja su número de oxidación."
        },
        {
          "what": "Reducción completa",
          "why": "Un ácido carboxílico se reduce habitualmente a alcohol primario.",
          "q": "¿Grupo final usual?",
          "answer": "–CH₂OH",
          "options": [
            "–CH₂OH",
            "–COOCH₃",
            "–COOH"
          ],
          "explain": "Con condiciones compatibles con el resto de la molécula, el producto es un aminoalcohol."
        },
        {
          "what": "Nombra sin perder rama",
          "why": "HOCH₂–CH(NH₂)–CH₂–CH(CH₃)–CH₃.",
          "q": "¿Nombre?",
          "answer": "2-amino-4-metilpentan-1-ol",
          "options": [
            "2-amino-4-metilpentan-1-ol",
            "2-aminopentan-1-ol",
            "Ácido 2-amino-4-metilpentanoico"
          ],
          "explain": "El OH tiene prioridad de nomenclatura sobre amino."
        },
        {
          "what": "Distingue reducción parcial",
          "why": "La hoja de soluciones representa CHO; requeriría condiciones o ruta selectivas, no especificadas.",
          "q": "¿Nombre del aldehído que aparece dibujado?",
          "answer": "2-amino-4-metilpentanal",
          "options": [
            "2-amino-4-metilpentanal",
            "2-aminopentanal",
            "2-amino-4-metilpentan-1-ol"
          ],
          "explain": "La rama 4-metil no desaparece. En examen indica hipótesis y consulta al profesor qué producto espera."
        }
      ],
      "final": "Reducción completa usual: 2-amino-4-metilpentan-1-ol. Reducción parcial según dibujo del profesor: 2-amino-4-metilpentanal; requiere una ruta selectiva."
    },
    {
      "code": "Q-PIL-04",
      "topic": "PIL",
      "title": "Variante: pila Fe/Cu",
      "level": "Intermedio",
      "statement": "Datos E° Fe²⁺/Fe=−0,44; Cu²⁺/Cu=+0,34 V. Construye la pila con estos dos pares.",
      "steps": [
        {
          "what": "Ordena",
          "why": "Mayor potencial será reducción.",
          "q": "¿Ánodo?",
          "answer": "Fe",
          "options": [
            "Fe",
            "Cu",
            "Cu²⁺"
          ],
          "explain": "Fe metálico tiene E° menor y se oxida."
        },
        {
          "what": "Ajusta semirreacciones",
          "why": "Cada par intercambia 2 e⁻.",
          "q": "¿Global?",
          "answer": "Fe + Cu²⁺ → Fe²⁺ + Cu",
          "options": [
            "Fe + Cu²⁺ → Fe²⁺ + Cu",
            "Fe²⁺ + Cu → Fe + Cu²⁺",
            "2 Fe + Cu²⁺ → 2 Fe²⁺ + Cu"
          ],
          "explain": "Carga +2 y un Fe y Cu en cada miembro."
        },
        {
          "what": "Calcula",
          "why": "0,34−(−0,44).",
          "q": "¿E°?",
          "answer": "0,78 V",
          "options": [
            "0,78 V",
            "−0,10 V",
            "−0,78 V"
          ],
          "explain": "Resta un negativo: suma."
        },
        {
          "what": "Identifica agentes",
          "why": "El reductor se oxida.",
          "q": "¿Agentes?",
          "answer": "Fe reductor, Cu²⁺ oxidante",
          "options": [
            "Fe reductor, Cu²⁺ oxidante",
            "Cu reductor, Fe²⁺ oxidante",
            "Fe²⁺ reductor, Cu oxidante"
          ],
          "explain": "El metal Fe da electrones al catión Cu²⁺."
        }
      ],
      "final": "Fe(−)|Fe²⁺||Cu²⁺|Cu(+); E°=0,78 V."
    },
    {
      "code": "Q-ACI-03",
      "topic": "ACI",
      "title": "Variante: dicromato y hierro en ácido",
      "level": "Máster",
      "statement": "Ajusta Cr₂O₇²⁻ + Fe²⁺ → Cr³⁺ + Fe³⁺ en ácido.",
      "steps": [
        {
          "what": "Ajusta elemento central",
          "why": "Hay dos Cr en dicromato.",
          "q": "¿Producto parcial de reducción?",
          "answer": "2 Cr³⁺",
          "options": [
            "2 Cr³⁺",
            "Cr³⁺",
            "2 Fe³⁺"
          ],
          "explain": "Conserva dos Cr."
        },
        {
          "what": "Completa masa",
          "why": "Añade 7 H₂O a derecha y 14 H⁺ a izquierda.",
          "q": "¿Electrones necesarios?",
          "answer": "6 e⁻ a la izquierda",
          "options": [
            "6 e⁻ a la izquierda",
            "6 e⁻ a la derecha",
            "7 e⁻ a la izquierda"
          ],
          "explain": "Cr: +6 a +3, 3 e⁻ por Cr; total 6."
        },
        {
          "what": "Une semirreacciones",
          "why": "Fe²⁺ pierde un e⁻; multiplica por 6.",
          "q": "¿Global?",
          "answer": "Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺",
          "options": [
            "Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺",
            "Cr₂O₇²⁻ + 14 H⁺ + Fe²⁺ → 2 Cr³⁺ + 7 H₂O + Fe³⁺",
            "Cr₂O₇²⁻ + 7 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺"
          ],
          "explain": "Carga izquierda +24; derecha +24."
        },
        {
          "what": "Revisa",
          "why": "Especie que gana electrones = oxidante.",
          "q": "¿Quién es oxidante?",
          "answer": "Cr₂O₇²⁻",
          "options": [
            "Cr₂O₇²⁻",
            "Fe²⁺",
            "Fe³⁺"
          ],
          "explain": "El Cr(VI) se reduce a Cr(III)."
        }
      ],
      "final": "Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺."
    },
    {
      "code": "Q-ELE-03",
      "topic": "ELE",
      "title": "Variante: cobre por electrólisis",
      "level": "Intermedio",
      "statement": "I=2 A, t=30 min, M(Cu)=63,5 g/mol; F=96485 C/mol. Calcula Cu depositado con rendimiento 100%.",
      "steps": [
        {
          "what": "Convierte tiempo",
          "why": "1 min=60 s.",
          "q": "¿Tiempo en segundos?",
          "answer": "1800 s",
          "options": [
            "1800 s",
            "30 s",
            "0,5 s"
          ],
          "explain": "30×60=1800."
        },
        {
          "what": "Calcula Q",
          "why": "Q=I×t.",
          "q": "¿Carga?",
          "answer": "3600 C",
          "options": [
            "3600 C",
            "60 C",
            "900 C"
          ],
          "explain": "2×1800=3600 C."
        },
        {
          "what": "Relaciona cobre y e⁻",
          "why": "Cu²⁺ + 2 e⁻ → Cu.",
          "q": "¿Moles de Cu?",
          "answer": "0,01866 mol",
          "options": [
            "0,01866 mol",
            "0,03731 mol",
            "0,07462 mol"
          ],
          "explain": "3600/(2×96485)=0,0186558."
        },
        {
          "what": "Convierte",
          "why": "m=n×M.",
          "q": "¿Masa?",
          "answer": "1,18 g",
          "options": [
            "1,18 g",
            "2,37 g",
            "0,000294 g"
          ],
          "explain": "0,0186558×63,5≈1,18 g."
        }
      ],
      "final": "1,18 g de Cu."
    },
    {
      "code": "Q-ORG-04",
      "topic": "ORG",
      "title": "Variante: isómeros de fórmula C₄H₁₀O",
      "level": "Principiante",
      "statement": "Distingue butan-1-ol, butan-2-ol, 2-metilpropan-1-ol y etoxietano.",
      "steps": [
        {
          "what": "Reconoce alcohol",
          "why": "OH unido a C saturado.",
          "q": "¿Fórmula del butan-1-ol?",
          "answer": "CH₃–CH₂–CH₂–CH₂OH",
          "options": [
            "CH₃–CH₂–CH₂–CH₂OH",
            "CH₃–CO–CH₂–CH₃",
            "CH₃–O–CH₃"
          ],
          "explain": "Tiene 4 C y OH terminal."
        },
        {
          "what": "Posición",
          "why": "Mismo esqueleto lineal, OH cambia de sitio.",
          "q": "¿Butan-1-ol/butan-2-ol?",
          "answer": "Isómeros de posición",
          "options": [
            "Isómeros de posición",
            "Isómeros de cadena",
            "Isómeros de función"
          ],
          "explain": "Los dos son alcoholes lineales."
        },
        {
          "what": "Cadena",
          "why": "2-metilpropan-1-ol tiene ramificación.",
          "q": "¿Butan-1-ol/2-metilpropan-1-ol?",
          "answer": "Isómeros de cadena",
          "options": [
            "Isómeros de cadena",
            "Isómeros de función",
            "No son isómeros"
          ],
          "explain": "Misma fórmula C₄H₁₀O, esqueleto distinto."
        },
        {
          "what": "Función",
          "why": "Etoxietano tiene C–O–C.",
          "q": "¿Butan-1-ol/etoxietano?",
          "answer": "Isómeros de función",
          "options": [
            "Isómeros de función",
            "Isómeros de posición",
            "Isómeros geométricos"
          ],
          "explain": "Alcohol frente a éter."
        }
      ],
      "final": "C₄H₁₀O; posición, cadena y función según los pares indicados."
    },
    {
      "code": "Q-EST-04",
      "topic": "EST",
      "title": "Variante: gas y rendimiento",
      "level": "Intermedio",
      "statement": "Una reacción ajustada forma 2 mol de gas por 1 mol X. Se parte de 0,40 mol X y rendimiento del 75%. Calcula volumen de gas a 1 atm, 27 °C; R=0,082.",
      "steps": [
        {
          "what": "Proporción",
          "why": "2 mol gas/1 mol X.",
          "q": "¿Cantidad teórica?",
          "answer": "0,80 mol",
          "options": [
            "0,80 mol",
            "0,20 mol",
            "0,40 mol"
          ],
          "explain": "0,40×2=0,80."
        },
        {
          "what": "Rendimiento",
          "why": "Real=teórico×0,75.",
          "q": "¿Cantidad real?",
          "answer": "0,60 mol",
          "options": [
            "0,60 mol",
            "1,07 mol",
            "0,20 mol"
          ],
          "explain": "0,80×0,75=0,60."
        },
        {
          "what": "Temperatura",
          "why": "Fórmula de gases exige kelvin.",
          "q": "¿Temperatura?",
          "answer": "300 K (aprox.)",
          "options": [
            "300 K (aprox.)",
            "27 K",
            "246 K"
          ],
          "explain": "27+273,15=300,15 K."
        },
        {
          "what": "Volumen",
          "why": "V=nRT/P.",
          "q": "¿Volumen?",
          "answer": "14,8 L",
          "options": [
            "14,8 L",
            "1,33 L",
            "19,7 L"
          ],
          "explain": "0,60×0,082×300,15/1=14,77 L."
        }
      ],
      "final": "14,8 L de gas."
    },
    {
      "code": "Q-REA-05",
      "topic": "REA",
      "title": "Variante: adición y esterificación",
      "level": "Intermedio",
      "statement": "Predice el producto mayoritario de propeno + HBr (sin peróxidos) y el producto de ácido etanoico + etanol.",
      "steps": [
        {
          "what": "Adición",
          "why": "H se añade al C más hidrogenado.",
          "q": "¿Producto mayoritario?",
          "answer": "2-bromopropano",
          "options": [
            "2-bromopropano",
            "1-bromopropano",
            "Prop-1-eno"
          ],
          "explain": "CH₃–CHBr–CH₃ según Markovnikov."
        },
        {
          "what": "Clasifica",
          "why": "Se rompe enlace π y aparecen enlaces nuevos.",
          "q": "¿Tipo?",
          "answer": "Adición electrófila",
          "options": [
            "Adición electrófila",
            "Eliminación",
            "Esterificación"
          ],
          "explain": "Se añade HBr."
        },
        {
          "what": "Esterifica",
          "why": "CH₃COOH + CH₃CH₂OH.",
          "q": "¿Productos?",
          "answer": "CH₃COOCH₂CH₃ + H₂O",
          "options": [
            "CH₃COOCH₂CH₃ + H₂O",
            "CH₃COOCH₃ + H₂",
            "CH₃CH₂COOH + H₂O"
          ],
          "explain": "El grupo etilo procede de etanol."
        },
        {
          "what": "Nombra",
          "why": "CH₃COO– es etanoato.",
          "q": "¿Nombre éster?",
          "answer": "Etanoato de etilo",
          "options": [
            "Etanoato de etilo",
            "Propanoato de metilo",
            "Etanoato de metilo"
          ],
          "explain": "El ácido da el nombre etanoato y el alcohol etilo."
        }
      ],
      "final": "2-bromopropano; etanoato de etilo + H₂O."
    },
    {
      "code": "Q-EVA-06",
      "topic": "EVA",
      "title": "Pila en básico: Mn/Au (EVAU)",
      "level": "Máster",
      "statement": "Pares MnO₂/Mn²⁺ (1,23 V, valor dado en el ejercicio) y Au³⁺/Au (1,50 V). Usa la notación de ánodo Mn y cátodo Au. Ajusta la reacción en básico y calcula la fem con los datos suministrados.",
      "steps": [
        {
          "what": "Oxidación",
          "why": "Mn²⁺ pasa a Mn(IV).",
          "q": "¿Semirreacción en básico?",
          "answer": "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻",
          "options": [
            "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻",
            "MnO₂ + 2 H₂O + 2 e⁻ → Mn²⁺ + 4 OH⁻",
            "Mn²⁺ + 2 OH⁻ → MnO₂ + e⁻"
          ],
          "explain": "Se cumple masa y carga."
        },
        {
          "what": "Reducción",
          "why": "Au³⁺ acepta 3 e⁻.",
          "q": "¿Semirreacción?",
          "answer": "Au³⁺ + 3 e⁻ → Au",
          "options": [
            "Au³⁺ + 3 e⁻ → Au",
            "Au → Au³⁺ + 3 e⁻",
            "Au³⁺ + e⁻ → Au"
          ],
          "explain": "Se reduce de +3 a 0."
        },
        {
          "what": "Combina",
          "why": "MCM(2,3)=6.",
          "q": "¿Reacción global?",
          "answer": "3 Mn²⁺ + 12 OH⁻ + 2 Au³⁺ → 3 MnO₂ + 6 H₂O + 2 Au",
          "options": [
            "3 Mn²⁺ + 12 OH⁻ + 2 Au³⁺ → 3 MnO₂ + 6 H₂O + 2 Au",
            "2 Mn²⁺ + 3 Au³⁺ → 2 MnO₂ + 3 Au",
            "3 Mn²⁺ + 6 OH⁻ + 2 Au³⁺ → 3 MnO₂ + 2 Au"
          ],
          "explain": "Multiplica Mn por 3 y Au por 2; carga 0."
        },
        {
          "what": "Resta",
          "why": "Usa los valores dados, sin coeficientes.",
          "q": "¿E° formal con esos datos?",
          "answer": "0,27 V",
          "options": [
            "0,27 V",
            "2,73 V",
            "−0,27 V"
          ],
          "explain": "1,50−1,23=0,27. El potencial real de pares que dependen del pH cambia con el medio."
        }
      ],
      "final": "Fem formal 0,27 V; ΔG° negativa al usar los valores dados. El E del par MnO₂/Mn²⁺ depende del pH."
    }
  ]
};
