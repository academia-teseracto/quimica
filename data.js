window.MAER = {
  "topics": [
    {
      "id": "CERO",
      "title": "Cero absoluto · empieza aquí",
      "description": "Aprende el idioma de la química: átomos, símbolos, cargas, reacciones, cantidades y estructuras. No hace falta saber química.",
      "prerequisite": "Solo leer y contar. También repasamos operaciones básicas."
    },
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
      "code": "Q-CER-01",
      "topic": "CERO",
      "title": "Átomos y símbolos: el alfabeto químico",
      "level": "Principiante",
      "statement": "Distinguir un átomo de una agrupación y leer símbolos químicos.",
      "concept": "Un átomo es una unidad de un elemento químico. Elementos distintos tienen distinto número de protones. La tabla periódica asigna a cada elemento un símbolo: H hidrógeno, O oxígeno, C carbono, Fe hierro, Zn cinc, Cu cobre, Ag plata, Li litio. Una molécula es un conjunto de átomos unidos; no todos los materiales están formados por moléculas independientes (un metal o una sal son ejemplos).",
      "analogy": "Las letras forman palabras: H y O son los símbolos, H₂O es una fórmula que representa una molécula de agua. No confundir la analogía con letras reales.",
      "example": "En CO₂ hay un átomo de C y dos de O; por tanto, 3 átomos en esa molécula.",
      "board": [
        "H = hidrógeno; O = oxígeno; Fe = hierro",
        "H₂O = 2 H + 1 O; CO₂ = 1 C + 2 O",
        "NaCl tiene Na y Cl en proporción 1:1; es una sal."
      ],
      "steps": [
        {
          "what": "Lee un símbolo",
          "why": "La primera letra se escribe en mayúscula; la segunda, si existe, en minúscula.",
          "q": "¿Qué símbolo corresponde al hierro?",
          "answer": "Fe",
          "options": [
            "Fe",
            "F",
            "H"
          ],
          "explain": "Fe son dos letras de un único símbolo, no dos elementos.",
          "paper": "Fe = hierro (un único símbolo).",
          "bridge": "Fe es el símbolo del hierro: la F mayúscula inicia el símbolo y la e minúscula lo completa. No se separan.",
          "formula": "Símbolo químico: primera letra mayúscula, segunda minúscula si existe."
        },
        {
          "what": "Cuenta símbolos",
          "why": "Si no hay subíndice, la cantidad es 1.",
          "q": "En H₂O, ¿cuántos O hay?",
          "answer": "1",
          "options": [
            "1",
            "2",
            "0"
          ],
          "explain": "El ₂ afecta a H; O sin número equivale a 1.",
          "paper": "H₂O: H=2, O=1.",
          "bridge": "En H₂O: el ₂ pertenece solo a H. O no lleva subíndice, por tanto hay 1 átomo de O.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Lee número pequeño",
          "why": "El subíndice indica el número de átomos de ese elemento en una molécula.",
          "q": "¿Cuántos átomos de O hay en CO₂?",
          "answer": "2",
          "options": [
            "2",
            "1",
            "3"
          ],
          "explain": "El ₂ está inmediatamente después de O.",
          "paper": "CO₂: C=1, O=2.",
          "bridge": "CO₂ se lee C₁O₂: C = 1, O = 2. Total: 1+2=3 átomos.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Distingue elemento",
          "why": "O₂ contiene dos átomos del mismo elemento.",
          "q": "¿O₂ contiene dos elementos diferentes?",
          "answer": "No, solo oxígeno",
          "options": [
            "No, solo oxígeno",
            "Sí, O y 2",
            "Sí, carbono y oxígeno"
          ],
          "explain": "El 2 es una cantidad, no un símbolo.",
          "paper": "O₂: 2 átomos de O; un solo elemento.",
          "bridge": "O₂ contiene O y O; los dos tienen el mismo símbolo. Dos átomos, un único elemento.",
          "formula": "Un elemento tiene un único símbolo; O₂ contiene dos átomos del mismo elemento."
        }
      ],
      "final": "Aprendiste a leer símbolos y subíndices.",
      "check": "Señala H, O, C, Fe y explica qué representa el ₂."
    },
    {
      "code": "Q-CER-02",
      "topic": "CERO",
      "title": "Subíndice, coeficiente y paréntesis",
      "level": "Principiante",
      "statement": "Contar átomos en una fórmula y en varias unidades de esa fórmula.",
      "concept": "Los números pequeños abajo indican cuántos átomos o grupos hay en una unidad. El número grande delante multiplica toda la fórmula. El subíndice tras paréntesis multiplica todo lo encerrado.",
      "analogy": "Una caja trae dos botellas; tres cajas traen seis. El coeficiente cuenta cajas; el subíndice cuenta lo que hay dentro.",
      "example": "2 Ca(OH)₂ significa dos unidades de fórmula: 2 Ca, 4 O y 4 H.",
      "board": [
        "H₂O: H=2, O=1",
        "3 H₂O: H=3×2=6, O=3×1=3",
        "Ca(OH)₂: O=2 y H=2; 2 Ca(OH)₂: Ca=2, O=4, H=4"
      ],
      "steps": [
        {
          "what": "Lee el subíndice",
          "why": "El ₂ afecta solo al símbolo inmediatamente anterior, o al grupo de paréntesis.",
          "q": "¿Cuántos H en una molécula de H₂O?",
          "answer": "2",
          "options": [
            "2",
            "1",
            "4"
          ],
          "explain": "Se lee dos hidrógenos por molécula.",
          "paper": "2 · Se lee dos hidrógenos por molécula.",
          "bridge": "H₂O: el ₂ está debajo y a la derecha de H; hay 2 H por molécula.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Multiplica la fórmula",
          "why": "3 delante significa tres unidades completas.",
          "q": "¿Cuántos H en 3 H₂O?",
          "answer": "6",
          "options": [
            "6",
            "3",
            "5"
          ],
          "explain": "3 unidades × 2 H = 6 H.",
          "paper": "6 · 3 unidades × 2 H = 6 H.",
          "bridge": "3 H₂O = H₂O + H₂O + H₂O. H: 2+2+2=6; O: 1+1+1=3.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Desarrolla paréntesis",
          "why": "El ₂ tras (OH) multiplica O y H.",
          "q": "¿Cuántos O y H en Ca(OH)₂?",
          "answer": "2 O y 2 H",
          "options": [
            "2 O y 2 H",
            "2 O y 1 H",
            "1 O y 2 H"
          ],
          "explain": "Cada grupo OH trae un O y un H; se repite dos veces.",
          "paper": "2 O y 2 H · Cada grupo OH trae un O y un H; se repite dos veces.",
          "bridge": "(OH)₂ = OH + OH. O:1×2=2; H:1×2=2.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Combina",
          "why": "Multiplica todo por el coeficiente 2.",
          "q": "En 2 Ca(OH)₂, cuántos Ca hay?",
          "answer": "2",
          "options": [
            "2",
            "4",
            "1"
          ],
          "explain": "Ca sin subíndice: 1 por unidad × 2 = 2.",
          "paper": "2 · Ca sin subíndice: 1 por unidad × 2 = 2.",
          "bridge": "En 2 Ca(OH)₂ hay 2 unidades. Cada una tiene 1 Ca; 2×1=2 Ca. El ₂ de (OH) no afecta a Ca.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "Coeficiente × subíndice. Nunca cambies un subíndice al ajustar una reacción.",
      "check": "Cuenta O y H en 3 H₂O sin equivocarte de número."
    },
    {
      "code": "Q-CER-03",
      "topic": "CERO",
      "title": "Protones, electrones y cargas",
      "level": "Principiante",
      "statement": "Comprender qué significa +, −, ²⁺ o e⁻, sin física previa.",
      "concept": "Los protones tienen carga +1; los electrones carga −1; los neutrones no aportan carga. Un átomo neutro tiene iguales cantidades de protones y electrones. Un ion es un átomo o grupo con carga neta. Si pierde electrones queda positivo (catión); si gana electrones queda negativo (anión). La carga del electrón se escribe e⁻. Los protones del núcleo no se intercambian en una reacción química ordinaria.",
      "analogy": "Piensa en una cuenta de puntos: cada + suma 1, cada − resta 1. Quitar un − hace que el resultado suba.",
      "example": "Na neutro tiene 11 protones y 11 electrones. Na⁺ tiene 11 protones y 10 electrones; ha perdido un electrón. Cl⁻ tiene un electrón de más respecto a Cl neutro.",
      "board": [
        "Carga = protones − electrones",
        "11 − 11 = 0 (Na)",
        "11 − 10 = +1 (Na⁺)",
        "Cl + e⁻ → Cl⁻"
      ],
      "steps": [
        {
          "what": "Entiende neutralidad",
          "why": "Las cargas opuestas se compensan.",
          "q": "Si hay 5 protones y 5 electrones, ¿carga total?",
          "answer": "0",
          "options": [
            "0",
            "+5",
            "−5"
          ],
          "explain": "5−5=0.",
          "paper": "0 · 5−5=0.",
          "bridge": "La carga neta es número de protones menos número de electrones (en unidades de carga elemental). 5−5=0.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Quita un negativo",
          "why": "Pierde un electrón, no un protón.",
          "q": "Un átomo neutro pierde 1 e⁻. ¿Carga nueva?",
          "answer": "+1",
          "options": [
            "+1",
            "−1",
            "0"
          ],
          "explain": "Quitar −1 aumenta la carga en +1.",
          "paper": "+1 · Quitar −1 aumenta la carga en +1.",
          "bridge": "Empieza con carga 0. Un electrón vale −1; si lo quitas, 0−(−1)=+1.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Gana un negativo",
          "why": "Un electrón aporta −1.",
          "q": "Un átomo neutro gana 2 e⁻. ¿Carga?",
          "answer": "−2",
          "options": [
            "−2",
            "+2",
            "0"
          ],
          "explain": "0−2=−2.",
          "paper": "−2 · 0−2=−2.",
          "bridge": "Carga inicial 0. Cada electrón añadido resta 1; 0+(−1)+(−1)=−2.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Lee el superíndice",
          "why": "Es el número pequeño arriba; indica carga total de ese ion.",
          "q": "¿Qué significa Fe²⁺?",
          "answer": "Un ion hierro con carga +2",
          "options": [
            "Un ion hierro con carga +2",
            "Dos átomos Fe",
            "Un ion negativo"
          ],
          "explain": "Fe no lleva subíndice; ²⁺ es carga, no cantidad de átomos.",
          "paper": "Un ion hierro con carga +2 · Fe no lleva subíndice; ²⁺ es carga, no cantidad de átomos.",
          "bridge": "Fe²⁺: Fe es un átomo de hierro; el ²⁺ está arriba, indica carga +2. No significa dos Fe.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        }
      ],
      "final": "Catión positivo, anión negativo; e⁻ = electrón con carga −1.",
      "check": "Explica por qué Zn²⁺ se obtiene al perder dos electrones."
    },
    {
      "code": "Q-CER-04",
      "topic": "CERO",
      "title": "Leer una reacción química",
      "level": "Principiante",
      "statement": "Entender la flecha, el signo +, reactivos y productos.",
      "concept": "Una reacción transforma sustancias. A la izquierda de → están los reactivos (lo que entra); a la derecha los productos (lo que sale). Entre fórmulas, + significa «junto con»; arriba junto al símbolo puede ser carga. (s) sólido, (l) líquido, (g) gas, (aq) disuelto en agua. Una semirreacción describe solo una parte del intercambio electrónico.",
      "analogy": "La flecha es una receta: ingredientes → resultado. No crea ni destruye átomos.",
      "example": "2 H₂(g) + O₂(g) → 2 H₂O(l). Entran hidrógeno y oxígeno; se forma agua.",
      "board": [
        "Reactivos | → | Productos",
        "2 H₂ + O₂ → 2 H₂O",
        "H a izquierda = 4, derecha = 4; O: 2 y 2"
      ],
      "steps": [
        {
          "what": "Ubica reactivos",
          "why": "Siempre lee de izquierda a derecha.",
          "q": "En C + O₂ → CO₂, ¿qué se consume?",
          "answer": "C y O₂",
          "options": [
            "C y O₂",
            "CO₂",
            "Solo CO₂"
          ],
          "explain": "Son los reactivos, a la izquierda.",
          "paper": "C y O₂ · Son los reactivos, a la izquierda.",
          "bridge": "Lo que está ANTES de → son reactivos; C y O₂ aparecen a la izquierda.",
          "formula": "Reactivos a la izquierda; productos a la derecha; → significa se transforman."
        },
        {
          "what": "Ubica productos",
          "why": "Después de la flecha está lo formado.",
          "q": "¿Producto en C + O₂ → CO₂?",
          "answer": "CO₂",
          "options": [
            "CO₂",
            "O₂",
            "C"
          ],
          "explain": "Es el dióxido de carbono.",
          "paper": "CO₂ · Es el dióxido de carbono.",
          "bridge": "Lo que está DESPUÉS de → es producto: CO₂.",
          "formula": "Reactivos → productos. La flecha no es un signo de igualdad."
        },
        {
          "what": "Distingue signos",
          "why": "El + entre fórmulas separa sustancias; el superíndice indica carga.",
          "q": "En Na⁺ + Cl⁻, el + de en medio significa…",
          "answer": "Junto con",
          "options": [
            "Junto con",
            "Carga del Na",
            "Un electrón"
          ],
          "explain": "Las cargas de Na⁺ y Cl⁻ son los signos pequeños arriba.",
          "paper": "Junto con · Las cargas de Na⁺ y Cl⁻ son los signos pequeños arriba.",
          "bridge": "Na⁺ + Cl⁻: el + de en medio significa «junto con»; los signos pequeños arriba son cargas.",
          "formula": "El + entre especies separa fórmulas; como superíndice indica carga."
        },
        {
          "what": "Lee estado físico",
          "why": "Las letras entre paréntesis no son átomos añadidos.",
          "q": "¿Qué significa Cu²⁺(aq)?",
          "answer": "Ion cobre disuelto en agua",
          "options": [
            "Ion cobre disuelto en agua",
            "Cobre gaseoso",
            "Cobre sólido sin carga"
          ],
          "explain": "aq significa acuoso.",
          "paper": "Ion cobre disuelto en agua · aq significa acuoso.",
          "bridge": "Cu²⁺(aq) = cobre con carga +2 en una disolución acuosa. (s) sería sólido.",
          "formula": "(s) sólido; (l) líquido; (g) gas; (aq) disuelto en agua."
        }
      ],
      "final": "Una ecuación es un antes y un después. Conservamos átomos y carga.",
      "check": "Localiza reactivo, producto y estado en Fe(s) → Fe²⁺(aq) + 2 e⁻."
    },
    {
      "code": "Q-CER-05",
      "topic": "CERO",
      "title": "Ajustar una ecuación sin redox",
      "level": "Principiante",
      "statement": "Aprender a igualar átomos usando coeficientes.",
      "concept": "En una ecuación ajustada hay igual número de átomos de cada elemento a ambos lados. Solo cambia el coeficiente delante de la fórmula; nunca el subíndice de una sustancia.",
      "analogy": "Si montas bicicletas, hacen falta dos ruedas por bicicleta: no desaparecen ruedas, cambia el número de bicicletas.",
      "example": "H₂ + O₂ → H₂O. O: 2 a izquierda, 1 derecha. Pon 2 delante de H₂O. Ahora H: 2 izquierda, 4 derecha. Pon 2 delante de H₂. Resultado 2 H₂ + O₂ → 2 H₂O.",
      "board": [
        "H₂ + O₂ → H₂O",
        "O: 2 ≠ 1 → 2 H₂O",
        "H: 2 ≠ 4 → 2 H₂",
        "2 H₂ + O₂ → 2 H₂O; H: 4=4, O: 2=2"
      ],
      "steps": [
        {
          "what": "Cuenta O",
          "why": "O₂ tiene 2 oxígenos y H₂O tiene 1.",
          "q": "H₂ + O₂ → H₂O. ¿Cuántos O faltan a la derecha?",
          "answer": "1",
          "options": [
            "1",
            "2",
            "0"
          ],
          "explain": "2−1=1.",
          "paper": "1 · 2−1=1.",
          "bridge": "H₂ + O₂ → H₂O. Cuenta O: izquierda 2, derecha 1; faltan 2−1=1 O a la derecha.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Ajusta con coeficiente",
          "why": "Duplica toda el agua, no modifiques H₂O.",
          "q": "H₂ + O₂ → H₂O. ¿Qué escribes para igualar el O sin cambiar subíndices?",
          "answer": "2 H₂O",
          "options": [
            "2 H₂O",
            "H₂O₂",
            "H₄O"
          ],
          "explain": "2 H₂O conserva la sustancia agua.",
          "paper": "2 H₂O · 2 H₂O conserva la sustancia agua.",
          "bridge": "Coloca 2 DELANTE de H₂O; ahora O derecha=2×1=2. No cambies H₂O a H₂O₂ (es otra sustancia).",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Recuenta H",
          "why": "2 H₂O contiene 4 H.",
          "q": "H₂ + O₂ → 2H₂O. ¿Qué coeficiente pones delante de H₂ para igualar H?",
          "answer": "2 H₂",
          "options": [
            "2 H₂",
            "4 H₂",
            "H₄"
          ],
          "explain": "2×2=4 átomos de H.",
          "paper": "2 H₂ · 2×2=4 átomos de H.",
          "bridge": "Ahora H derecha=2×2=4. Cada H₂ aporta 2 a izquierda: 4÷2=2 moléculas de H₂.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        },
        {
          "what": "Comprueba",
          "why": "Cuenta todos los átomos nuevamente.",
          "q": "Ajusta H₂ + O₂ → H₂O: ¿cuál es la ecuación completa?",
          "answer": "2 H₂ + O₂ → 2 H₂O",
          "options": [
            "2 H₂ + O₂ → 2 H₂O",
            "H₂ + O₂ → H₂O",
            "H₂ + 2 O₂ → 2 H₂O"
          ],
          "explain": "Hay 4 H y 2 O a ambos lados.",
          "paper": "2 H₂ + O₂ → 2 H₂O · Hay 4 H y 2 O a ambos lados.",
          "bridge": "2 H₂ + O₂ → 2 H₂O. Izquierda H=4,O=2; derecha H=4,O=2. Igualados.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "Primero cuenta; cambia coeficientes; vuelve a contar.",
      "check": "Ajusta N₂ + H₂ → NH₃: solución 1, 3, 2."
    },
    {
      "code": "Q-CER-06",
      "topic": "CERO",
      "title": "Matemáticas básicas: signos, incógnitas y MCM",
      "level": "Principiante",
      "statement": "Calcular con negativos, despejar y hallar un múltiplo común.",
      "concept": "Restar un negativo equivale a sumar: a−(−b)=a+b. Una igualdad se conserva si haces la misma operación en ambos miembros. El mínimo común múltiplo (MCM) de dos enteros positivos es el menor múltiplo positivo que comparten.",
      "analogy": "Una deuda de 3 euros que se elimina equivale a ganar 3. Para igualar paquetes de 2 y de 3, usa 6 unidades.",
      "example": "0,34−(−0,76)=1,10. Si 3+x−6=0, entonces x−3=0, suma 3: x=3. MCM(2,3)=6: 2×3 y 3×2.",
      "board": [
        "−0,76 < +0,34",
        "0,34−(−0,76)=0,34+0,76=1,10",
        "3+x−6=0 → x−3=0 → x=3",
        "2,4,6; 3,6 → MCM=6"
      ],
      "steps": [
        {
          "what": "Ordena números",
          "why": "En la recta numérica, cuanto más a la derecha, mayor.",
          "q": "Entre −0,25; −0,74 y −3,05, ¿cuál es mayor?",
          "answer": "−0,25",
          "options": [
            "−0,25",
            "−0,74",
            "−3,05"
          ],
          "explain": "−0,25 está más cerca de cero.",
          "paper": "−0,25 · −0,25 está más cerca de cero.",
          "bridge": "En una recta, −3,05 está a la izquierda de −0,74 y −0,25. El mayor es el de más a la derecha, −0,25.",
          "formula": "En la recta numérica, el número situado más a la derecha es mayor."
        },
        {
          "what": "Resta negativo",
          "why": "Menos menos se convierte en más.",
          "q": "0,80−(−3,05) =",
          "answer": "3,85",
          "options": [
            "3,85",
            "−2,25",
            "−3,85"
          ],
          "explain": "0,80+3,05=3,85.",
          "paper": "3,85 · 0,80+3,05=3,85.",
          "bridge": "Resta de negativo: a−(−b)=a+b. 0,80−(−3,05)=0,80+3,05=3,85.",
          "formula": "a−(−b)=a+b."
        },
        {
          "what": "Despeja x",
          "why": "Resta 3 y suma 6 en ambos lados.",
          "q": "3+x−6=0 → x=",
          "answer": "3",
          "options": [
            "3",
            "−3",
            "9"
          ],
          "explain": "3−6=−3; x−3=0 → x=3.",
          "paper": "3 · 3−6=−3; x−3=0 → x=3.",
          "bridge": "3+x−6=0 ⇒ x−3=0 ⇒ suma 3 a ambos miembros: x−3+3=0+3 ⇒ x=3. Comprueba 3+3−6=0.",
          "formula": "Conserva la igualdad: haz la misma operación en ambos miembros."
        },
        {
          "what": "Iguala cantidades",
          "why": "Los múltiplos de 4 son 4,8,12…; los de 6 son 6,12…",
          "q": "MCM(4,6) y factores respectivos",
          "answer": "12; ×3 y ×2",
          "options": [
            "12; ×3 y ×2",
            "10; ×1 y ×1",
            "24; ×3 y ×2"
          ],
          "explain": "4×3=12 y 6×2=12.",
          "paper": "12; ×3 y ×2 · 4×3=12 y 6×2=12.",
          "bridge": "Múltiplos de 4: 4,8,12. De 6: 6,12. El menor común es 12. 12÷4=3; 12÷6=2.",
          "formula": "mcm: menor múltiplo positivo común. Si son electrones, iguala usando el mcm."
        }
      ],
      "final": "Ordenar, restar negativos, despejar y MCM serán herramientas de redox y pilas.",
      "check": "Sin mirar, calcula 0,34−(−0,44) y MCM(2,3)."
    },
    {
      "code": "Q-CER-07",
      "topic": "CERO",
      "title": "Disoluciones, pH y especies espectadoras",
      "level": "Principiante",
      "statement": "Reconocer agua, ácido, base y sales disueltas.",
      "concept": "Una disolución es una mezcla homogénea: sustancia disuelta (soluto) y disolvente. En agua, una sal como KCl se disocia en K⁺ y Cl⁻. El medio ácido tiene mayor disponibilidad de H⁺ (representación abreviada del protón hidratado); el básico, de OH⁻. H⁺ y OH⁻ forman agua. Un ion espectador no se transforma en la ecuación iónica neta.",
      "analogy": "Una sal disuelta se separa en sus iones; imagina piezas de dos colores repartidas en el agua. El agua no es un hueco vacío.",
      "example": "KNO₃(aq) → K⁺(aq) + NO₃⁻(aq). H⁺ + OH⁻ → H₂O. Si el K⁺ aparece igual a ambos lados, se cancela en la iónica neta.",
      "board": [
        "KCl(aq) → K⁺ + Cl⁻",
        "Ácido: H⁺; básico: OH⁻",
        "H⁺ + OH⁻ → H₂O",
        "Espectador idéntico antes y después"
      ],
      "steps": [
        {
          "what": "Lee sal",
          "why": "La sal KCl tiene cargas que se compensan.",
          "q": "¿Qué iones hay al disolver KCl?",
          "answer": "K⁺ y Cl⁻",
          "options": [
            "K⁺ y Cl⁻",
            "K⁻ y Cl⁺",
            "K y Cl₂"
          ],
          "explain": "Los iones tienen cargas opuestas.",
          "paper": "K⁺ y Cl⁻ · Los iones tienen cargas opuestas.",
          "bridge": "KCl en agua se separa en K⁺ y Cl⁻. Una carga +1 y otra −1 suman cero.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Medio ácido",
          "why": "H⁺ representa el protón en medio acuoso.",
          "q": "¿Qué especie usamos para ajustar H en ácido?",
          "answer": "H⁺",
          "options": [
            "H⁺",
            "OH⁻",
            "Na⁺"
          ],
          "explain": "En básico se neutralizan los H⁺ con OH⁻.",
          "paper": "H⁺ · En básico se neutralizan los H⁺ con OH⁻.",
          "bridge": "Una disolución ácida se representa con H⁺ (en agua realmente hidratado); en básica se emplea OH⁻.",
          "formula": "Ácido: contiene H⁺; básico: contiene OH⁻."
        },
        {
          "what": "Neutraliza",
          "why": "Un H⁺ y un OH⁻ forman una molécula de agua.",
          "q": "3 H⁺ + 3 OH⁻ forman…",
          "answer": "3 H₂O",
          "options": [
            "3 H₂O",
            "6 H₂O",
            "H₆O₃⁻"
          ],
          "explain": "Se cancelan las cargas y se conservan átomos.",
          "paper": "3 H₂O · Se cancelan las cargas y se conservan átomos.",
          "bridge": "Cada H⁺ se une a un OH⁻ para formar H₂O: 3 H⁺+3 OH⁻→3 H₂O. H=6,O=3 y carga 0.",
          "formula": "H⁺+OH⁻→H₂O. Carga +1−1=0."
        },
        {
          "what": "Reconoce espectador",
          "why": "Aparece sin cambiar en ambos miembros.",
          "q": "Si K⁺ está igual en ambas partes, ¿qué haces en la iónica neta?",
          "answer": "Cancelo K⁺ de ambos lados",
          "options": [
            "Cancelo K⁺ de ambos lados",
            "Lo convierto en K metal",
            "Le sumo un electrón"
          ],
          "explain": "No participa en el intercambio electrónico.",
          "paper": "Cancelo K⁺ de ambos lados · No participa en el intercambio electrónico.",
          "bridge": "Si K⁺ está en ambos lados con el mismo coeficiente, cancela exactamente esa cantidad; sigue estando en la disolución.",
          "formula": "Un ion espectador aparece igual antes y después; se puede cancelar al escribir la ecuación iónica neta."
        }
      ],
      "final": "Ácido H⁺, básico OH⁻, neutralización agua, espectadores se cancelan.",
      "check": "Dibuja K⁺ y Cl⁻ separados y escribe H⁺ + OH⁻ → H₂O."
    },
    {
      "code": "Q-CER-08",
      "topic": "CERO",
      "title": "Oxidación y reducción: quién da y quién recibe",
      "level": "Principiante",
      "statement": "Leer dos semirreacciones y encontrar sus electrones.",
      "concept": "Redox significa reducción y oxidación. Una especie se oxida al perder electrones y se reduce al ganarlos. Siempre que una parte pierde electrones, otra los recibe. El electrón a la derecha indica pérdida; a la izquierda, ganancia. El reductor dona; el oxidante acepta.",
      "analogy": "Imagina dos personas pasando una ficha: una la entrega, la otra la recibe. Las fichas son electrones; no son protones.",
      "example": "Zn → Zn²⁺ + 2 e⁻ (pierde, se oxida). Cu²⁺ + 2 e⁻ → Cu (gana, se reduce). Suma: Zn + Cu²⁺ → Zn²⁺ + Cu.",
      "board": [
        "Zn: 0 → +2, pierde 2 e⁻",
        "Cu²⁺: +2 → 0, gana 2 e⁻",
        "Zn reductor, Cu²⁺ oxidante",
        "Cancela 2 e⁻ → global"
      ],
      "steps": [
        {
          "what": "Mira lado del electrón",
          "why": "Derecha de la flecha = electrones liberados.",
          "q": "Fe → Fe²⁺ + 2 e⁻: ¿oxidación o reducción?",
          "answer": "Oxidación",
          "options": [
            "Oxidación",
            "Reducción",
            "Neutralización"
          ],
          "explain": "El hierro cede 2 electrones.",
          "paper": "Oxidación · El hierro cede 2 electrones.",
          "bridge": "Fe → Fe²⁺+2e⁻: el electrón aparece a la derecha (sale); pierde 2 y su carga sube 0→+2.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Reconoce ganancia",
          "why": "Izquierda = electrones consumidos.",
          "q": "Ag⁺ + e⁻ → Ag: ¿qué proceso?",
          "answer": "Reducción",
          "options": [
            "Reducción",
            "Oxidación",
            "Evaporación"
          ],
          "explain": "La plata recibe un electrón.",
          "paper": "Reducción · La plata recibe un electrón.",
          "bridge": "Ag⁺+e⁻→Ag: el electrón entra por la izquierda; +1−1=0. Gana 1 electrón: reducción.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Nombra donante",
          "why": "Reductor causa la reducción de otro, por eso él se oxida.",
          "q": "¿Quién es reductor en Zn + Cu²⁺ → Zn²⁺ + Cu?",
          "answer": "Zn",
          "options": [
            "Zn",
            "Cu²⁺",
            "Zn²⁺"
          ],
          "explain": "Zn entrega electrones.",
          "paper": "Zn · Zn entrega electrones.",
          "bridge": "Zn→Zn²⁺+2e⁻: se escribe el donante a izquierda y electrones a derecha. Zn es reductor.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Nombra receptor",
          "why": "El oxidante provoca la oxidación de otro al aceptar electrones.",
          "q": "En Zn + Cu²⁺ → Zn²⁺ + Cu, ¿quién es oxidante?",
          "answer": "Cu²⁺",
          "options": [
            "Cu²⁺",
            "Cu",
            "Zn"
          ],
          "explain": "El ion cobre recibe electrones.",
          "paper": "Cu²⁺ · El ion cobre recibe electrones.",
          "bridge": "Cu²⁺+2e⁻→Cu: dos electrones neutralizan +2; Cu²⁺ es receptor, oxidante.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        }
      ],
      "final": "Pierde = oxidación = reductor; gana = reducción = oxidante.",
      "check": "Escribe en voz alta qué hace cada lado de una transferencia."
    },
    {
      "code": "Q-CER-09",
      "topic": "CERO",
      "title": "Número de oxidación, sin confundirlo con carga",
      "level": "Principiante",
      "statement": "Calcular un número de oxidación a partir de reglas.",
      "concept": "El número de oxidación es una contabilidad formal de electrones; no siempre es una carga real. En elemento libre vale 0; ion monoatómico, su carga; normalmente H=+1, O=−2 (en peróxidos O=−1). Suma los números multiplicados por la cantidad de átomos: en compuesto neutro suma 0, en ion suma la carga.",
      "analogy": "Es un reparto contable de puntos, no necesariamente iones separados. Si un átomo tiene un número asignado desconocido, lo llamamos x.",
      "example": "En H₂SO₄: 2(+1)+x+4(−2)=0. 2+x−8=0; x=+6. S está en +6.",
      "board": [
        "O₂: elemento libre = 0",
        "Na⁺: +1, Cl⁻: −1",
        "H₂SO₄: 2+x−8=0 → x=+6",
        "MnO₄⁻: x+4(−2)=−1 → x=+7"
      ],
      "steps": [
        {
          "what": "Elemento libre",
          "why": "Aunque O₂ tiene dos átomos, cada uno vale 0.",
          "q": "N.º de oxidación de Cl en Cl₂",
          "answer": "0",
          "options": [
            "0",
            "−1",
            "+2"
          ],
          "explain": "Cl₂ es el elemento sin combinar.",
          "paper": "0 · Cl₂ es el elemento sin combinar.",
          "bridge": "Cl₂ es sustancia elemental, sin combinar con otro elemento: cada Cl tiene número de oxidación 0.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Aplica regla O",
          "why": "Cada O normalmente vale −2.",
          "q": "En CO₂, ¿cuál es la suma que aportan sus O?",
          "answer": "−4",
          "options": [
            "−4",
            "−2",
            "+4"
          ],
          "explain": "2×(−2)=−4.",
          "paper": "−4 · 2×(−2)=−4.",
          "bridge": "Cada O habitual vale −2; hay 2, así que aportan 2·(−2)=−4.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Despeja",
          "why": "CO₂ es neutro: x−4=0.",
          "q": "N.º de oxidación de C en CO₂",
          "answer": "+4",
          "options": [
            "+4",
            "−4",
            "0"
          ],
          "explain": "Suma +4 a ambos lados.",
          "paper": "+4 · Suma +4 a ambos lados.",
          "bridge": "CO₂ es neutro: x+2(−2)=0 ⇒ x−4=0 ⇒ x=+4.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Ion poliatómico",
          "why": "En NO₃⁻ la suma es −1, no cero.",
          "q": "N en NO₃⁻: x−6=−1 →",
          "answer": "+5",
          "options": [
            "+5",
            "+6",
            "−5"
          ],
          "explain": "x=−1+6=+5.",
          "paper": "+5 · x=−1+6=+5.",
          "bridge": "NO₃⁻: carga total −1. N=x, O=−2; x+3(−2)=−1 ⇒ x−6=−1 ⇒ x=5.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        }
      ],
      "final": "Calcula con la regla suma = carga; si sube, oxidación; si baja, reducción.",
      "check": "Calcula As en H₃AsO₃: 3+x−6=0, x=+3."
    },
    {
      "code": "Q-CER-10",
      "topic": "CERO",
      "title": "Tu primera ecuación iónica: conserva masa y carga",
      "level": "Principiante",
      "statement": "Ajustar electrones e igualar dos semirreacciones simples.",
      "concept": "Una semirreacción debe conservar cada elemento y la carga total. Los electrones se añaden al lado con carga más positiva hasta igualar. En una reacción redox global, el número de electrones perdidos es igual al ganado.",
      "analogy": "Es una balanza de fichas: si una parte libera dos electrones y la otra solo acepta uno, repetimos la segunda dos veces.",
      "example": "Fe → Fe²⁺ + 2 e⁻; Ag⁺ + e⁻ → Ag. Multiplica toda la segunda por 2. Global Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag.",
      "board": [
        "Fe: 0 = +2 − 2",
        "Ag⁺: +1 −1 = 0",
        "2 Ag⁺ + 2 e⁻ → 2 Ag",
        "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag"
      ],
      "steps": [
        {
          "what": "Comprueba carga",
          "why": "Fe neutro, Fe²⁺ tiene carga +2.",
          "q": "Fe → Fe²⁺ + ? e⁻. ¿Cuántos electrones salen?",
          "answer": "2",
          "options": [
            "2",
            "1",
            "0"
          ],
          "explain": "+2−2=0.",
          "paper": "2 · +2−2=0.",
          "bridge": "Fe→Fe²⁺: izquierda 0, derecha +2. Añade 2e⁻ a derecha: +2+2(−1)=0.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Completa reducción",
          "why": "Ag⁺ necesita cancelar +1.",
          "q": "Ag⁺ + ? e⁻ → Ag. ¿Cuántos recibe cada Ag⁺?",
          "answer": "1",
          "options": [
            "1",
            "2",
            "3"
          ],
          "explain": "+1−1=0.",
          "paper": "1 · +1−1=0.",
          "bridge": "Ag⁺→Ag: izquierda +1, derecha 0. Añade e⁻ a izquierda: +1−1=0.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Iguala electrones",
          "why": "2 y 1: MCM 2.",
          "q": "Fe cede 2 e⁻ y Ag⁺ recibe 1. ¿Por cuánto multiplicas la reducción de Ag?",
          "answer": "2",
          "options": [
            "2",
            "1",
            "3"
          ],
          "explain": "Cada lado de esa semirreacción se multiplica por dos.",
          "paper": "2 · Cada lado de esa semirreacción se multiplica por dos.",
          "bridge": "Fe cede 2, Ag⁺ recibe 1; mcm(2,1)=2. Multiplica TODO Ag⁺+e⁻→Ag por 2.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor."
        },
        {
          "what": "Suma y cancela",
          "why": "Los 2 e⁻ aparecen en lados opuestos y se cancelan.",
          "q": "Fe → Fe²⁺ + 2e⁻ y Ag⁺ + e⁻ → Ag. ¿Qué ecuación global resulta al ajustar y sumar?",
          "answer": "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag",
          "options": [
            "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag",
            "Fe + Ag⁺ → Fe²⁺ + Ag",
            "Fe²⁺ + 2 Ag⁺ → Fe + 2 Ag"
          ],
          "explain": "Fe=1, Ag=2 y carga +2 a cada lado.",
          "paper": "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag · Fe=1, Ag=2 y carga +2 a cada lado.",
          "bridge": "Suma Fe→Fe²⁺+2e⁻ y 2Ag⁺+2e⁻→2Ag. Cancela 2e⁻ a cada lado: Fe+2Ag⁺→Fe²⁺+2Ag.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor."
        }
      ],
      "final": "Los electrones no aparecen en la reacción neta.",
      "check": "Comprueba masa y carga de Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag."
    },
    {
      "code": "Q-CER-11",
      "topic": "CERO",
      "title": "Medio ácido, operación por operación",
      "level": "Principiante",
      "statement": "Ajustar UNA semirreacción empezando sin conocimientos de ion-electrón.",
      "concept": "Receta: ajusta el elemento central; después oxígeno con H₂O, hidrógeno con H⁺, carga con e⁻. Cada operación modifica una sola cosa. Comprueba masa y carga al final.",
      "analogy": "Un inventario por columnas: primero el elemento central, después O, H y, por último, las cargas.",
      "example": "Ajustar MnO₄⁻ → Mn²⁺: Mn ya 1=1; O 4/0: añade 4 H₂O derecha; H 0/8: añade 8 H⁺ izquierda; cargas +7/+2: añade 5 e⁻ izquierda.",
      "board": [
        "MnO₄⁻ → Mn²⁺",
        "MnO₄⁻ → Mn²⁺ + 4 H₂O",
        "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O",
        "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O"
      ],
      "steps": [
        {
          "what": "Cuenta elemento central",
          "why": "Mn aparece una vez a ambos lados.",
          "q": "En MnO₄⁻ → Mn²⁺, ¿hay que multiplicar Mn para igualarlo?",
          "answer": "No; 1=1",
          "options": [
            "No; 1=1",
            "Sí, por 4",
            "Sí, por 2"
          ],
          "explain": "El subíndice 4 pertenece al oxígeno.",
          "paper": "No; 1=1 · El subíndice 4 pertenece al oxígeno.",
          "bridge": "MnO₄⁻ → Mn²⁺: hay 1 Mn a cada lado; el ₄ se aplica a O, no a Mn.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
        },
        {
          "what": "Añade agua",
          "why": "O: 4 a izquierda, 0 derecha; una H₂O tiene un O.",
          "q": "MnO₄⁻ → Mn²⁺. ¿Cuántas H₂O añades y dónde para ajustar O?",
          "answer": "4 a la derecha",
          "options": [
            "4 a la derecha",
            "4 a la izquierda",
            "2 a la derecha"
          ],
          "explain": "Así quedan cuatro oxígenos a ambos lados.",
          "paper": "4 a la derecha · Así quedan cuatro oxígenos a ambos lados.",
          "bridge": "O: 4 izquierda y 0 derecha. Añade 4 H₂O a derecha: 4×1=4 O.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
        },
        {
          "what": "Añade H⁺",
          "why": "4 H₂O traen 8 H.",
          "q": "MnO₄⁻ → Mn²⁺ + 4H₂O. ¿Cuántos H⁺ añades y dónde?",
          "answer": "8 a la izquierda",
          "options": [
            "8 a la izquierda",
            "4 a la izquierda",
            "8 a la derecha"
          ],
          "explain": "Necesitamos 8 H a la izquierda.",
          "paper": "8 a la izquierda · Necesitamos 8 H a la izquierda.",
          "bridge": "Ahora hay 4×2=8 H a la derecha; añade 8 H⁺ a izquierda.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
        },
        {
          "what": "Calcula carga izquierda",
          "why": "MnO₄⁻ = −1; ocho H⁺ = +8.",
          "q": "MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O. ¿Carga provisional izquierda?",
          "answer": "+7",
          "options": [
            "+7",
            "−9",
            "+9"
          ],
          "explain": "−1+8=+7.",
          "paper": "+7 · −1+8=+7.",
          "bridge": "Carga izquierda: MnO₄⁻ aporta −1, cada H⁺ +1. Total −1+8=+7. Derecha: Mn²⁺=+2.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Corrige carga",
          "why": "Derecha +2; izquierda +7.",
          "q": "Carga provisional izquierda +7 y derecha +2. ¿Cuántos e⁻ añades y dónde?",
          "answer": "5 a la izquierda",
          "options": [
            "5 a la izquierda",
            "5 a la derecha",
            "7 a la izquierda"
          ],
          "explain": "+7−5=+2; las cargas coinciden.",
          "paper": "5 a la izquierda · +7−5=+2; las cargas coinciden.",
          "bridge": "Para pasar de +7 a +2 faltan 5 cargas negativas: +7−5=+2. Escribe 5e⁻ a izquierda.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Comprueba resultado",
          "why": "Cuenta Mn=1, O=4, H=8, carga=+2 en ambos.",
          "q": "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. ¿Oxidación o reducción?",
          "answer": "Reducción",
          "options": [
            "Reducción",
            "Oxidación",
            "Neutralización"
          ],
          "explain": "Los e⁻ van a la izquierda: se ganan.",
          "paper": "Reducción · Los e⁻ van a la izquierda: se ganan.",
          "bridge": "MnO₄⁻+8H⁺+5e⁻→Mn²⁺+4H₂O. Izquierda y derecha: Mn=1,O=4,H=8,carga +2. Gana electrones.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
        }
      ],
      "final": "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O.",
      "check": "Repite desde la fórmula inicial, sin leer la línea final."
    },
    {
      "code": "Q-CER-12",
      "topic": "CERO",
      "title": "Medio básico: convertir H⁺ en agua",
      "level": "Principiante",
      "statement": "Aprender a transformar una semirreacción de ácido a básico.",
      "concept": "En básico se puede ajustar primero como en ácido. Cuenta los H⁺. Añade ese número de OH⁻ a los DOS lados, forma agua donde coincidan H⁺ y OH⁻, y cancela las H₂O comunes. No borres H⁺ sin compensarlo.",
      "analogy": "Si pones cinco fichas en un lado de la balanza, pon cinco en el otro. Después retira parejas de fichas iguales.",
      "example": "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺ + 2 e⁻. Añade 4 OH⁻ a ambos lados. Los 4 H⁺ y 4 OH⁻ de derecha dan 4 H₂O; cancela 2 aguas.",
      "board": [
        "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺ + 2 e⁻",
        "Mn²⁺ + 2 H₂O + 4 OH⁻ → MnO₂ + 4 H⁺ + 4 OH⁻ + 2 e⁻",
        "Mn²⁺ + 2 H₂O + 4 OH⁻ → MnO₂ + 4 H₂O + 2 e⁻",
        "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻"
      ],
      "steps": [
        {
          "what": "Cuenta H⁺",
          "why": "En el ejemplo hay 4 H⁺ a la derecha.",
          "q": "Mn²⁺ + 2H₂O → MnO₂ + 4H⁺ + 2e⁻. ¿Cuántos OH⁻ se añaden a cada lado?",
          "answer": "4",
          "options": [
            "4",
            "2",
            "8"
          ],
          "explain": "Hay que neutralizar los cuatro H⁺ y conservar la igualdad.",
          "paper": "4 · Hay que neutralizar los cuatro H⁺ y conservar la igualdad.",
          "bridge": "En Mn²⁺+2H₂O→MnO₂+4H⁺+2e⁻ hay 4 H⁺ a derecha. Añade 4 OH⁻ a AMBOS lados; así mantienes igualdad.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
        },
        {
          "what": "Forma agua",
          "why": "Cada pareja H⁺+OH⁻ produce H₂O.",
          "q": "Si agregas 4 OH⁻ a los 4H⁺ de la derecha, ¿cuántas H₂O se forman?",
          "answer": "4",
          "options": [
            "4",
            "2",
            "8"
          ],
          "explain": "4+4 parejas producen cuatro moléculas de agua.",
          "paper": "4 · 4+4 parejas producen cuatro moléculas de agua.",
          "bridge": "Escribe Mn²⁺+2H₂O+4OH⁻→MnO₂+4H⁺+4OH⁻+2e⁻. A derecha cada H⁺+OH⁻ forma H₂O; resultan 4 H₂O.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
        },
        {
          "what": "Cancela agua común",
          "why": "Hay 2 aguas izquierda y 4 derecha.",
          "q": "Hay 2 H₂O a izquierda y 4 a derecha. Tras cancelar 2 a ambos lados, ¿cuántas quedan y dónde?",
          "answer": "2 a la derecha",
          "options": [
            "2 a la derecha",
            "4 a la derecha",
            "2 a la izquierda"
          ],
          "explain": "4−2=2.",
          "paper": "2 a la derecha · 4−2=2.",
          "bridge": "Cancela 2 H₂O de cada miembro: 2−2=0 a izquierda; 4−2=2 a derecha. Queda Mn²⁺+4OH⁻→MnO₂+2H₂O+2e⁻.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
        },
        {
          "what": "Verifica",
          "why": "Carga izquierda: +2−4; derecha: −2 por 2e⁻.",
          "q": "Mn²⁺ + 4OH⁻ → MnO₂ + 2H₂O + 2e⁻: ¿cuál es la carga de cada lado?",
          "answer": "−2",
          "options": [
            "−2",
            "+2",
            "0"
          ],
          "explain": "Los electrones cuentan como carga −1 cada uno.",
          "paper": "−2 · Los electrones cuentan como carga −1 cada uno.",
          "bridge": "Izquierda: +2+4(−1)=−2. Derecha: MnO₂ y H₂O son neutros; 2·(−1)=−2.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        }
      ],
      "final": "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻.",
      "check": "Explica por qué no pueden añadirse OH⁻ a un solo lado."
    },
    {
      "code": "Q-CER-13",
      "topic": "CERO",
      "title": "Qué es una pila y sus piezas",
      "level": "Principiante",
      "statement": "Visualizar dos recipientes unidos por cable y puente salino.",
      "concept": "Una pila galvánica aprovecha una reacción redox espontánea para producir energía eléctrica. Un electrodo es la superficie conductora donde ocurre una semirreacción. Dos semiceldas separan oxidación y reducción; un conductor externo transporta electrones y un puente salino permite migración de iones para conservar electroneutralidad. No es un experimento de laboratorio: dibuja el modelo.",
      "analogy": "Dos mostradores: uno entrega fichas por un camino (cable), el otro recibe; un segundo camino para iones evita acumular carga.",
      "example": "Zn se oxida y libera e⁻ por el cable; Cu²⁺ los recibe en el cobre. El puente compensa cargas de las disoluciones.",
      "board": [
        "Dibuja dos vasos con metal y disolución",
        "Une los metales con un cable; rotula e⁻",
        "Dibuja puente en U entre disoluciones",
        "Ánodo oxidación (−); cátodo reducción (+)"
      ],
      "steps": [
        {
          "what": "Identifica conductor",
          "why": "El electrodo permite transferencia electrónica en su superficie.",
          "q": "¿Qué une electrónicamente los dos electrodos?",
          "answer": "El cable metálico",
          "options": [
            "El cable metálico",
            "El puente salino",
            "El agua sola"
          ],
          "explain": "Los e⁻ pasan por el cable externo.",
          "paper": "El cable metálico · Los e⁻ pasan por el cable externo.",
          "bridge": "El cable metálico une los dos electrodos y permite circulación de electrones. El puente salino permite movimiento de iones, no electrones.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        },
        {
          "what": "Localiza oxidación",
          "why": "Ánodo es donde la especie pierde e⁻.",
          "q": "En una pila Zn/Cu, ¿quién cede e⁻?",
          "answer": "Zn (ánodo)",
          "options": [
            "Zn (ánodo)",
            "Cu²⁺ (cátodo)",
            "Puente salino"
          ],
          "explain": "Zn → Zn²⁺ + 2 e⁻.",
          "paper": "Zn (ánodo) · Zn → Zn²⁺ + 2 e⁻.",
          "bridge": "Zn metálico cede 2e⁻: Zn→Zn²⁺+2e⁻. Se acumulan iones Zn²⁺ en su vaso, es el ánodo.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        },
        {
          "what": "Localiza reducción",
          "why": "Cátodo: aceptación de electrones.",
          "q": "En la pila Zn/Cu, ¿quién recibe los electrones?",
          "answer": "Cu²⁺ en el cátodo",
          "options": [
            "Cu²⁺ en el cátodo",
            "Zn²⁺ en ánodo",
            "Cl⁻ por cable"
          ],
          "explain": "Cu²⁺ + 2 e⁻ → Cu.",
          "paper": "Cu²⁺ en el cátodo · Cu²⁺ + 2 e⁻ → Cu.",
          "bridge": "Cu²⁺ recibe los 2e⁻ que llegan por el cable: Cu²⁺+2e⁻→Cu. Es el cátodo.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        },
        {
          "what": "Compensa carga",
          "why": "El puente salino transporta iones, no electrones.",
          "q": "En una pila Zn/Cu, ¿qué necesidad resuelve el puente salino?",
          "answer": "Mantener la electroneutralidad",
          "options": [
            "Mantener la electroneutralidad",
            "Hacer llegar electrones al ánodo",
            "Crear átomos nuevos"
          ],
          "explain": "La reacción se frenaría si se acumularan cargas.",
          "paper": "Mantener la electroneutralidad · La reacción se frenaría si se acumularan cargas.",
          "bridge": "Al aumentar positivos en ánodo, llegan aniones; al consumir positivos en cátodo, llegan cationes. Sin compensación la reacción se frenaría.",
          "formula": "Puente salino: aniones hacia el compartimento que acumula carga positiva en el ánodo; cationes hacia el cátodo que consume cationes."
        }
      ],
      "final": "Cable: e⁻; puente: iones; ánodo oxidación, cátodo reducción.",
      "check": "Dibuja ambos recipientes y dos caminos diferentes."
    },
    {
      "code": "Q-CER-14",
      "topic": "CERO",
      "title": "Leer potenciales como una recta numérica",
      "level": "Principiante",
      "statement": "Elegir qué se reduce y calcular el voltaje desde cero.",
      "concept": "El potencial estándar de reducción E° (en voltios, V) expresa la tendencia de un par redox a ganar electrones frente a una referencia. Los datos se escriben siempre como reducción. En la pila espontánea de dos pares, el mayor E° será cátodo (reducción); el menor será ánodo (oxidación). fem es fuerza electromotriz, diferencia de potencial en circuito abierto en el modelo ideal.",
      "analogy": "Ordena alturas en una recta numérica: el desnivel es altura alta menos baja. No confundas altura negativa con valor absoluto.",
      "example": "Zn: −0,76 V; Cu: +0,34 V. Cu es mayor. E° pila=0,34−(−0,76)=1,10 V. Si E°>0, la reacción propuesta es espontánea en estándar.",
      "board": [
        "−0,76 V (Zn²⁺/Zn) < +0,34 V (Cu²⁺/Cu)",
        "Mayor: reducción Cu²⁺ +2e⁻ → Cu",
        "Menor: invierte Zn → Zn²⁺ +2e⁻",
        "E° = 0,34 − (−0,76) = 1,10 V"
      ],
      "steps": [
        {
          "what": "Lee par",
          "why": "Zn²⁺/Zn es el par oxidado/reducido; tabulado significa reducción.",
          "q": "¿Cuál es la semirreacción tabulada de Zn?",
          "answer": "Zn²⁺ + 2 e⁻ → Zn",
          "options": [
            "Zn²⁺ + 2 e⁻ → Zn",
            "Zn → Zn²⁺ + 2 e⁻",
            "Zn²⁺ → Zn + 2 e⁻"
          ],
          "explain": "La tabla da siempre la reducción.",
          "paper": "Zn²⁺ + 2 e⁻ → Zn · La tabla da siempre la reducción.",
          "bridge": "Tabla de reducción: Zn²⁺+2e⁻→Zn, electrones a izquierda. El signo negativo de E° no cambia la dirección en que se tabula.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        },
        {
          "what": "Ordena",
          "why": "Con Fe −0,44 y Cu +0,34, Cu es mayor.",
          "q": "Con E°(Zn²⁺/Zn)=−0,76 V y E°(Cu²⁺/Cu)=+0,34 V, ¿quién será cátodo?",
          "answer": "Cu",
          "options": [
            "Cu",
            "Fe",
            "Ambos"
          ],
          "explain": "El mayor potencial de reducción es Cu.",
          "paper": "Cu · El mayor potencial de reducción es Cu.",
          "bridge": "Comparación para Zn/Cu: +0,34 > −0,76. El par mayor se reduce: Cu²⁺+2e⁻→Cu.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        },
        {
          "what": "Invierte el menor",
          "why": "El ánodo sufre oxidación.",
          "q": "En una nueva pila Fe/Cu, E° Fe=−0,44 V y E° Cu=+0,34 V. ¿Qué reacción ocurre en el ánodo?",
          "answer": "Fe → Fe²⁺ + 2 e⁻",
          "options": [
            "Fe → Fe²⁺ + 2 e⁻",
            "Fe²⁺ + 2 e⁻ → Fe",
            "Cu → Cu²⁺ + 2 e⁻"
          ],
          "explain": "Invertimos solo el par de menor E°.",
          "paper": "Fe → Fe²⁺ + 2 e⁻ · Invertimos solo el par de menor E°.",
          "bridge": "Ahora ejemplo Fe/Cu: E°Fe=−0,44 < E°Cu=+0,34. Invierte la reducción de Fe: Fe→Fe²⁺+2e⁻.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        },
        {
          "what": "Resta",
          "why": "E° cátodo menos E° ánodo, con los valores originales.",
          "q": "0,34−(−0,44) =",
          "answer": "0,78 V",
          "options": [
            "0,78 V",
            "−0,10 V",
            "−0,78 V"
          ],
          "explain": "Restar negativo suma.",
          "paper": "0,78 V · Restar negativo suma.",
          "bridge": "E°pila=E°cátodo−E°ánodo, tomando ambos valores tabulados de reducción. 0,34−(−0,44)=0,34+0,44=0,78 V.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
        },
        {
          "what": "Interpreta",
          "why": "E°>0 en estándar indica ΔG°<0.",
          "q": "Con E°pila Fe/Cu=+0,78 V, ¿es espontáneo el proceso en condiciones estándar?",
          "answer": "Sí",
          "options": [
            "Sí",
            "No",
            "No se puede saber nunca"
          ],
          "explain": "La fem estándar es positiva; no significa que la reacción sea rápida.",
          "paper": "Sí · La fem estándar es positiva; no significa que la reacción sea rápida.",
          "bridge": "0,78 es mayor que 0 ⇒ favorable en condiciones estándar; no garantiza velocidad ni que sea siempre favorable.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
        }
      ],
      "final": "Mayor → cátodo; menor → ánodo; fem = mayor − menor (no multipliques E°).",
      "check": "Explica por qué +0,34 es mayor que −0,76 y calcula su diferencia."
    },
    {
      "code": "Q-CER-15",
      "topic": "CERO",
      "title": "Qué significa mol y masa molar",
      "level": "Principiante",
      "statement": "Pasar entre gramos y moles sin memorizar fórmulas vacías.",
      "concept": "Un mol es una cantidad de entidades (aprox. 6,022×10²³); como una docena contiene 12, un mol contiene muchísimas. La masa molar M indica cuántos gramos pesan 1 mol (g/mol). Masa m en g, cantidad n en mol. n=m/M y m=n×M. Suma las masas atómicas según la fórmula.",
      "analogy": "Si una caja contiene 12 huevos y pesa 240 g, 480 g equivalen a 2 cajas. Mol es un tamaño fijo de conjunto, masa molar es el peso por conjunto.",
      "example": "Con H=1 y O=16 g/mol, M(H₂O)=2×1+16=18 g/mol. 36 g de agua / (18 g/mol)=2 mol.",
      "board": [
        "M(H₂O)=2×1+16=18 g/mol",
        "n=36 g÷18 g/mol=2 mol",
        "m=0,5 mol×18 g/mol=9 g"
      ],
      "steps": [
        {
          "what": "Lee masa molar",
          "why": "M del carbono aproximada 12 g/mol.",
          "q": "Si M(C)=12 g/mol, ¿cuánto pesan 2 mol de C?",
          "answer": "24 g",
          "options": [
            "24 g",
            "6 g",
            "12 g"
          ],
          "explain": "2×12=24 g.",
          "paper": "24 g · 2×12=24 g.",
          "bridge": "M(C)=12 g/mol significa que 1 mol pesa 12 g. 2 mol·12 g/mol=24 g.",
          "formula": "M: gramos que corresponden a un mol."
        },
        {
          "what": "Calcula M",
          "why": "CO₂ tiene 1 C y 2 O.",
          "q": "Si C=12 y O=16, M(CO₂)=",
          "answer": "44 g/mol",
          "options": [
            "44 g/mol",
            "28 g/mol",
            "56 g/mol"
          ],
          "explain": "12+2×16=44.",
          "paper": "44 g/mol · 12+2×16=44.",
          "bridge": "CO₂: C=1, O=2. M=1·12+2·16=44 g/mol. Los valores vienen de masas atómicas de la tabla.",
          "formula": "M(compuesto)=Σ subíndice·masa atómica. Usa los valores de la tabla periódica."
        },
        {
          "what": "Convierte m a n",
          "why": "Divide gramos entre g/mol.",
          "q": "Si M(CO₂)=44 g/mol, ¿cuántos moles son 88 g?",
          "answer": "2 mol",
          "options": [
            "2 mol",
            "44 mol",
            "0,5 mol"
          ],
          "explain": "88÷44=2 mol.",
          "paper": "2 mol · 88÷44=2 mol.",
          "bridge": "n=m/M. Con m=88 g, M=44 g/mol: n=88/44=2 mol (g se cancela).",
          "formula": "n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
        },
        {
          "what": "Convierte n a m",
          "why": "Multiplica mol por g/mol.",
          "q": "Con M(CO₂)=44 g/mol, ¿cuánto pesan 0,25 mol?",
          "answer": "11 g",
          "options": [
            "11 g",
            "176 g",
            "0,25 g"
          ],
          "explain": "0,25×44=11.",
          "paper": "11 g · 0,25×44=11.",
          "bridge": "m=n·M. 0,25 mol·44 g/mol=11 g (mol se cancela).",
          "formula": "n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
        }
      ],
      "final": "n=m/M y m=nM. El resultado depende de la sustancia y sus unidades.",
      "check": "Calcula cuántos mol hay en 54 g de agua (3 mol)."
    },
    {
      "code": "Q-CER-16",
      "topic": "CERO",
      "title": "Proporciones y gases: regla de tres",
      "level": "Principiante",
      "statement": "Leer coeficientes como cantidades de mol y convertir a litros.",
      "concept": "Los coeficientes de una ecuación ajustada dan relaciones en moles, no directamente en gramos. En condiciones normales escolares (0 °C, 1 atm), 1 mol ideal de gas ocupa unos 22,4 L. Para otras condiciones, PV=nRT. P en atm, V en L, T en kelvin (°C+273,15), R=0,082 L·atm/(mol·K).",
      "analogy": "Una receta para dos raciones se duplica para cuatro. Los coeficientes son raciones químicas en moles.",
      "example": "2 H₂ + O₂ → 2 H₂O. Por cada 2 mol H₂, 1 mol O₂. Si tengo 4 mol H₂ necesito 4×1/2=2 mol O₂; en CN 2×22,4=44,8 L.",
      "board": [
        "Dato → moles → razón coeficientes → unidad pedida",
        "4 mol H₂ × (1 mol O₂ / 2 mol H₂) = 2 mol O₂",
        "V=2×22,4=44,8 L",
        "Si T=25 °C → 298,15 K; V=nRT/P"
      ],
      "steps": [
        {
          "what": "Lee relación",
          "why": "Coeficientes 2:1 indican 2 mol H₂ por 1 mol O₂.",
          "q": "2 H₂ + O₂ → 2 H₂O. Por 6 mol H₂, ¿cuántos mol O₂?",
          "answer": "3 mol",
          "options": [
            "3 mol",
            "12 mol",
            "6 mol"
          ],
          "explain": "6×1/2=3.",
          "paper": "3 mol · 6×1/2=3.",
          "bridge": "Ecuación ajustada 2H₂+O₂→2H₂O. Por cada 2 mol H₂, 1 mol O₂. 6·(1/2)=3 mol O₂.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos."
        },
        {
          "what": "Convierte CN",
          "why": "1 mol gas ocupa 22,4 L en CN.",
          "q": "En CN (22,4 L/mol), ¿qué volumen ocupan 3 mol de O₂?",
          "answer": "67,2 L",
          "options": [
            "67,2 L",
            "7,47 L",
            "22,4 L"
          ],
          "explain": "3×22,4=67,2.",
          "paper": "67,2 L · 3×22,4=67,2.",
          "bridge": "En CN del ejercicio (0 °C, 1 atm), cada mol gaseoso ideal ocupa aproximadamente 22,4 L. 3 mol·22,4 L/mol=67,2 L.",
          "formula": "En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
        },
        {
          "what": "Pasa a kelvin",
          "why": "Suma 273,15; nunca introduzcas °C en PV=nRT.",
          "q": "27 °C equivale aproximadamente a…",
          "answer": "300 K",
          "options": [
            "300 K",
            "27 K",
            "246 K"
          ],
          "explain": "27+273,15=300,15.",
          "paper": "300 K · 27+273,15=300,15.",
          "bridge": "T(K)=T(°C)+273,15. 27+273,15=300,15 K≈300 K.",
          "formula": "T(K)=T(°C)+273,15."
        },
        {
          "what": "Despeja volumen",
          "why": "PV=nRT; divide por P.",
          "q": "Con n=1, R=0,082, T≈300 K y P=1 atm, V≈",
          "answer": "24,6 L",
          "options": [
            "24,6 L",
            "0,082 L",
            "300 L"
          ],
          "explain": "1×0,082×300/1=24,6 L.",
          "paper": "24,6 L · 1×0,082×300/1=24,6 L.",
          "bridge": "PV=nRT; divide ambos lados por P: V=nRT/P. Sustituye 1 mol, 0,082 L·atm/(mol·K), 300 K y 1 atm: 24,6 L.",
          "formula": "PV=nRT ⇒ V=nRT/P."
        }
      ],
      "final": "Usa moles como puente y después la unidad solicitada.",
      "check": "Explica la diferencia entre usar 22,4 L/mol y PV=nRT."
    },
    {
      "code": "Q-CER-17",
      "topic": "CERO",
      "title": "Porcentajes, pureza y rendimiento",
      "level": "Principiante",
      "statement": "Entender una fracción y decidir si multiplicar o dividir.",
      "concept": "Un porcentaje es una parte por cada cien. 21%=0,21. Si conoces un total, multiplica por la fracción para obtener una parte. Si conoces la parte y buscas el total, divide por la fracción. Rendimiento (%)=cantidad real/cantidad teórica×100. Conversión es fracción de reactivo consumido; solo cuando el enunciado lo equipara al rendimiento calculamos sobrante así.",
      "analogy": "En 100 L de aire escolar hay 21 L de oxígeno. Si necesitas 21 L de O₂, precisas los 100 L de aire.",
      "example": "Necesitas 11,2 L de O₂: aire=11,2/0,21=53,33 L. Si se consume 57%, queda 43%: 11,2×0,43=4,816 L.",
      "board": [
        "21%=21/100=0,21",
        "parte=total×fracción",
        "total=parte/fracción",
        "resto=total×(1−fracción)"
      ],
      "steps": [
        {
          "what": "Pasa porcentaje a decimal",
          "why": "Divide entre 100.",
          "q": "57% es…",
          "answer": "0,57",
          "options": [
            "0,57",
            "57",
            "5,7"
          ],
          "explain": "57/100=0,57.",
          "paper": "0,57 · 57/100=0,57.",
          "bridge": "57% se lee 57 de cada 100. Divide 57 entre 100: 0,57.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
        },
        {
          "what": "Calcula parte",
          "why": "Aire: de 100 L, 21% es O₂.",
          "q": "Si el aire contiene 21% O₂ en volumen, ¿cuántos litros de O₂ hay en 50 L de aire?",
          "answer": "10,5 L",
          "options": [
            "10,5 L",
            "238 L",
            "21 L"
          ],
          "explain": "50×0,21=10,5.",
          "paper": "10,5 L · 50×0,21=10,5.",
          "bridge": "El 21% es 0,21. 50 L·0,21=10,5 L.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
        },
        {
          "what": "Busca total",
          "why": "Ya tienes la parte O₂, divide por su fracción.",
          "q": "Si el aire contiene 21% O₂, ¿cuántos litros de aire suministran 21 L de O₂?",
          "answer": "100 L",
          "options": [
            "100 L",
            "4,41 L",
            "21 L"
          ],
          "explain": "21/0,21=100.",
          "paper": "100 L · 21/0,21=100.",
          "bridge": "Si 21 L son el 21% de V, 0,21·V=21. Divide ambos lados por 0,21: V=100 L.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
        },
        {
          "what": "Calcula resto",
          "why": "Si consumo 57%, queda 43%.",
          "q": "Se suministraron 10 L de O₂; reacciona un 57%. ¿Qué volumen sobra?",
          "answer": "4,3 L",
          "options": [
            "4,3 L",
            "5,7 L",
            "0,43 L"
          ],
          "explain": "10×0,43=4,3.",
          "paper": "4,3 L · 10×0,43=4,3.",
          "bridge": "Si reaccionó 57%, queda 100−57=43%=0,43. 10 L·0,43=4,3 L.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
        }
      ],
      "final": "Parte = total×fracción; total = parte÷fracción; resto = inicial×(1−fracción consumida).",
      "check": "Decide la operación para pasar de O₂ necesario a aire necesario."
    },
    {
      "code": "Q-CER-18",
      "topic": "CERO",
      "title": "Corriente, carga y electrólisis",
      "level": "Principiante",
      "statement": "Entender unidades eléctricas y calcular sin conceptos eléctricos previos.",
      "concept": "Corriente eléctrica I (amperios, A) es carga por segundo: 1 A=1 C/s. Carga Q en culombios (C), tiempo t en segundos: Q=I×t. F ≈ 96485 C por mol de electrones. Electrólisis usa una fuente eléctrica para forzar una reacción no espontánea; ánodo oxidación (+), cátodo reducción (−), al contrario de los signos de la pila galvánica.",
      "analogy": "Como litros por segundo en una manguera: flujo × tiempo = total. Aquí no fluye agua, se transfiere carga.",
      "example": "A 2 A durante 30 min: 30×60=1800 s; Q=2×1800=3600 C. n(e⁻)=3600/96485≈0,03731 mol. Cu²⁺ requiere 2 e⁻ por Cu; n(Cu)=0,01866 mol.",
      "board": [
        "1 min=60 s, 1 h=3600 s",
        "Q=I×t",
        "n(e⁻)=Q/F",
        "Cu²⁺+2e⁻→Cu: n(Cu)=n(e⁻)/2"
      ],
      "steps": [
        {
          "what": "Convierte unidades",
          "why": "Usa siempre segundos con amperios.",
          "q": "10 min equivalen a…",
          "answer": "600 s",
          "options": [
            "600 s",
            "10 s",
            "3600 s"
          ],
          "explain": "10×60=600.",
          "paper": "600 s · 10×60=600.",
          "bridge": "1 min=60 s. 10 min·60 s/min=600 s.",
          "formula": "1 min=60 s; 1 h=3600 s. Convierte antes de Q=I·t."
        },
        {
          "what": "Carga eléctrica",
          "why": "2 C por segundo durante 600 s.",
          "q": "¿Carga Q si I=2 A y t=600 s (10 min)?",
          "answer": "1200 C",
          "options": [
            "1200 C",
            "300 C",
            "602 C"
          ],
          "explain": "Q=2×600.",
          "paper": "1200 C · Q=2×600.",
          "bridge": "Q=I·t: amperio significa culombio por segundo. Con I=2 A, t=600 s: 2 C/s·600 s=1200 C.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I."
        },
        {
          "what": "Moles e⁻",
          "why": "F convierte mol e⁻ a culombios; divide para invertir.",
          "q": "96485 C equivalen a…",
          "answer": "1 mol e⁻",
          "options": [
            "1 mol e⁻",
            "96485 mol e⁻",
            "2 mol e⁻"
          ],
          "explain": "Q/F=1.",
          "paper": "1 mol e⁻ · Q/F=1.",
          "bridge": "F≈96485 C por mol de electrones. n(e⁻)=Q/F=96485/96485=1 mol.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I."
        },
        {
          "what": "Relación de e⁻",
          "why": "Al³⁺ + 3 e⁻ → Al.",
          "q": "Al³⁺ + 3e⁻ → Al. Si hay 6 mol de e⁻, ¿cuántos mol de Al se obtienen?",
          "answer": "2 mol",
          "options": [
            "2 mol",
            "18 mol",
            "6 mol"
          ],
          "explain": "6/3=2.",
          "paper": "2 mol · 6/3=2.",
          "bridge": "Al³⁺+3e⁻→Al: por cada 3 moles de electrones, 1 mol Al. 6/3=2 mol Al.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I."
        },
        {
          "what": "Signos",
          "why": "En electrólisis fuente negativa entrega e⁻ al cátodo.",
          "q": "¿Cátodo de electrólisis?",
          "answer": "Reducción, negativo",
          "options": [
            "Reducción, negativo",
            "Oxidación, positivo",
            "Reducción, positivo"
          ],
          "explain": "Cátodo siempre reducción; signo depende del tipo de celda.",
          "paper": "Reducción, negativo · Cátodo siempre reducción; signo depende del tipo de celda.",
          "bridge": "Cátodo siempre reducción (gana e⁻). En electrólisis la fuente suministra electrones al electrodo negativo.",
          "formula": "En electrólisis: cátodo (−) reducción y ánodo (+) oxidación."
        }
      ],
      "final": "Para electrólisis: unidades → Q → mol e⁻ → mol metal → gramos.",
      "check": "Diferencia cátodo de pila (+) y de electrólisis (−)."
    },
    {
      "code": "Q-CER-19",
      "topic": "CERO",
      "title": "Carbono, enlaces y fórmula semidesarrollada",
      "level": "Principiante",
      "statement": "Leer y construir cadenas orgánicas desde cero.",
      "concept": "El carbono suele formar cuatro enlaces covalentes: enlace simple cuenta 1, doble 2, triple 3. Un guion indica enlace simple. CH₃ significa carbono con tres H; CH₂, dos H; CH, un H. En cadenas simples, cada C completa cuatro enlaces; paréntesis indica ramificación.",
      "analogy": "Un carbono tiene cuatro plazas de enlace. Cada línea o H ocupa una plaza; doble línea ocupa dos. No se trata de cuatro cargas.",
      "example": "CH₃–CH₂–CH₃ es propano: C₃H₈. CH₃–CH(CH₃)–CH₃ es una cadena ramificada de 4 C (C₄H₁₀).",
      "board": [
        "C necesita cuatro enlaces",
        "CH₃–CH₂–CH₃: 3 carbonos; H=3+2+3=8",
        "CH₃–CH(CH₃)–CH₃: rama CH₃ en C2",
        "CH₂=CH₂: 2 C, 4 H, doble enlace"
      ],
      "steps": [
        {
          "what": "Cuenta enlaces",
          "why": "El C terminal CH₃ está unido a 3 H y a otro C.",
          "q": "En CH₃–CH₃, ¿cuántos enlaces tiene cada C?",
          "answer": "4",
          "options": [
            "4",
            "3",
            "2"
          ],
          "explain": "Tres C−H y un C−C.",
          "paper": "4 · Tres C−H y un C−C.",
          "bridge": "En CH₃– hay tres enlaces C−H y el enlace a otro átomo (por ejemplo C): 3+1=4.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Cuenta C",
          "why": "Cada símbolo C ocupa un carbono.",
          "q": "En CH₃–CH₂–CH₃, ¿cuántos C?",
          "answer": "3",
          "options": [
            "3",
            "8",
            "2"
          ],
          "explain": "Hay tres grupos con C.",
          "paper": "3 · Hay tres grupos con C.",
          "bridge": "CH₃–CH₂–CH₃: cada grupo contiene un C; 1+1+1=3 carbonos.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Cuenta H",
          "why": "Suma los subíndices de H.",
          "q": "CH₃–CH₂–CH₃: ¿qué fórmula molecular tiene el propano?",
          "answer": "C₃H₈",
          "options": [
            "C₃H₈",
            "C₃H₆",
            "C₂H₈"
          ],
          "explain": "3+2+3=8.",
          "paper": "C₃H₈ · 3+2+3=8.",
          "bridge": "CH₃–CH₂–CH₃: suma H de cada grupo 3+2+3=8 ⇒ C₃H₈.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Lee ramificación",
          "why": "El CH₃ entre paréntesis es una rama del CH.",
          "q": "Carbonos en CH₃–CH(CH₃)–CH₃",
          "answer": "4",
          "options": [
            "4",
            "3",
            "5"
          ],
          "explain": "Tres de la cadena y uno de la rama.",
          "paper": "4 · Tres de la cadena y uno de la rama.",
          "bridge": "En CH₃–CH(CH₃)–CH₃ hay 3 C en cadena y 1 C de rama: total 4.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Doble enlace",
          "why": "Dos enlaces C=C; quedan dos H en cada C.",
          "q": "Fórmula molecular de CH₂=CH₂",
          "answer": "C₂H₄",
          "options": [
            "C₂H₄",
            "C₂H₆",
            "CH₄"
          ],
          "explain": "2+2=4 H.",
          "paper": "C₂H₄ · 2+2=4 H.",
          "bridge": "CH₂=CH₂: 2 carbonos y 2+2=4 hidrógenos. Cada C usa dos enlaces con otro C y dos con H.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        }
      ],
      "final": "Cuenta C, completa cuatro enlaces y suma H.",
      "check": "Dibuja una cadena de 4 C y una rama metilo."
    },
    {
      "code": "Q-CER-20",
      "topic": "CERO",
      "title": "Nombres orgánicos: prefijos, grupo funcional y número",
      "level": "Principiante",
      "statement": "Leer nombres como 3-metilpentan-2-ol.",
      "concept": "Prefijos por cadena principal: met-1, et-2, prop-3, but-4, pent-5, hex-6. Enlace simple -an-, doble -en-. Grupos: alcohol –OH (-ol), cetona –CO– (-ona), aldehído –CHO (-al), carboxilo –COOH (ácido -oico), éter –O–, éster –COO–, amino –NH₂. Elige la cadena que contenga el grupo principal; numera para darle el menor localizador permitido.",
      "analogy": "La nomenclatura funciona como una dirección: tamaño de calle, número de casa, tipo de edificio y anexos.",
      "example": "CH₃–CH(OH)–CH(CH₃)–CH₂–CH₃. Cadena con OH de 5 C; OH en C2, rama CH₃ en C3. 3-metilpentan-2-ol.",
      "board": [
        "met 1 | et 2 | prop 3 | but 4 | pent 5 | hex 6",
        "CH₃–CH(OH)–CH₃: propan-2-ol",
        "–COOH = ácido; –CHO = aldehído",
        "3-metilpentan-2-ol: C3 rama y C2 OH"
      ],
      "steps": [
        {
          "what": "Prefijo",
          "why": "Pent- significa cinco carbonos en cadena principal.",
          "q": "¿Qué prefijo corresponde a 6 carbonos?",
          "answer": "Hex-",
          "options": [
            "Hex-",
            "Pent-",
            "Hept-"
          ],
          "explain": "Hex- = seis.",
          "paper": "Hex- · Hex- = seis.",
          "bridge": "Prefijos de 1 a 6: met, et, prop, but, pent, hex. Seis carbonos: hex-.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Grupo",
          "why": "Un alcohol tiene OH en C saturado; carboxilo COOH es otro grupo.",
          "q": "CH₃–CH₂OH es…",
          "answer": "Alcohol",
          "options": [
            "Alcohol",
            "Aldehído",
            "Cetona"
          ],
          "explain": "Contiene –OH alcohólico.",
          "paper": "Alcohol · Contiene –OH alcohólico.",
          "bridge": "CH₃–CH₂OH termina en –OH unido a carbono saturado: alcohol. No es el grupo –COOH.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Numera",
          "why": "Cuenta desde el extremo más próximo al grupo principal.",
          "q": "CH₃–CH(OH)–CH₂–CH₃ se llama…",
          "answer": "Butan-2-ol",
          "options": [
            "Butan-2-ol",
            "Butan-3-ol",
            "Butanal"
          ],
          "explain": "4 C y OH localizador 2, que es menor que 3.",
          "paper": "Butan-2-ol · 4 C y OH localizador 2, que es menor que 3.",
          "bridge": "Cuenta 4 C (but-). Desde izquierda el OH está en carbono 2; desde derecha en 3. Usa el menor 2: butan-2-ol.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Lee rama",
          "why": "Metil es rama CH₃.",
          "q": "En 3-metilpentan-2-ol, ¿posición de la rama?",
          "answer": "3",
          "options": [
            "3",
            "2",
            "5"
          ],
          "explain": "3-metil indica la posición C3.",
          "paper": "3 · 3-metil indica la posición C3.",
          "bridge": "pentan indica cadena de 5; -2-ol, OH en C2; 3-metil, CH₃ unido a C3.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        },
        {
          "what": "Reconoce ácido",
          "why": "COOH es carboxilo y su C cuenta como C1.",
          "q": "Ácido etanoico, fórmula",
          "answer": "CH₃–COOH",
          "options": [
            "CH₃–COOH",
            "CH₃–CHO",
            "CH₃–OH"
          ],
          "explain": "Et- indica 2 C; COOH es ácido.",
          "paper": "CH₃–COOH · Et- indica 2 C; COOH es ácido.",
          "bridge": "etanoico: et=2 C; -oico=ácido carboxílico, cuyo carbono cuenta en cadena: CH₃–COOH.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos."
        }
      ],
      "final": "Identifica grupo, cadena, numera, ramas, sufijo.",
      "check": "Reconoce OH, COOH, CHO, CO y O entre carbonos."
    },
    {
      "code": "Q-CER-21",
      "topic": "CERO",
      "title": "Isómeros: misma fórmula, distinto dibujo",
      "level": "Principiante",
      "statement": "Distinguir cadena, posición y función sin memorizar nombres.",
      "concept": "Isómeros constitucionales tienen la misma fórmula molecular y distinta conectividad. Isomería de cadena: cambia el esqueleto de C; de posición: mismo esqueleto y grupo, cambia lugar; de función: cambia el grupo funcional. No son isómeros si sus fórmulas moleculares difieren.",
      "analogy": "Las mismas piezas de construcción se pueden montar de maneras distintas.",
      "example": "CH₃–CH₂–OH y CH₃–O–CH₃ tienen C₂H₆O; el primero es alcohol, el segundo éter: isomería de función.",
      "board": [
        "Cuenta todos los C, H, O, N…",
        "Fórmulas diferentes → no isómeros",
        "Misma fórmula: compara cadena, posición, grupo",
        "C₂H₆O: etanol / dimetiléter"
      ],
      "steps": [
        {
          "what": "Compara fórmula",
          "why": "Los dos deben contener idénticas cantidades de cada elemento.",
          "q": "CH₄ y C₂H₆, ¿isómeros?",
          "answer": "No",
          "options": [
            "No",
            "Sí, de cadena",
            "Sí, de función"
          ],
          "explain": "Diferente cantidad de C y H.",
          "paper": "No · Diferente cantidad de C y H.",
          "bridge": "CH₄ tiene 1 C,4 H; C₂H₆ tiene 2 C,6 H. Fórmulas distintas, no isómeros.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
        },
        {
          "what": "Posición",
          "why": "Butan-1-ol y butan-2-ol tienen misma cadena y OH en lugar diferente.",
          "q": "Butan-1-ol y butan-2-ol: ¿qué tipo de isomería presentan?",
          "answer": "Posición",
          "options": [
            "Posición",
            "Función",
            "Cadena"
          ],
          "explain": "Cambia la posición del OH.",
          "paper": "Posición · Cambia la posición del OH.",
          "bridge": "Butan-1-ol frente butan-2-ol: ambos C₄H₁₀O y cadena lineal, cambia la posición del OH.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
        },
        {
          "what": "Cadena",
          "why": "Butan-1-ol y 2-metilpropan-1-ol: mismos átomos, distinta rama.",
          "q": "Butan-1-ol y 2-metilpropan-1-ol: ¿qué tipo de isomería presentan?",
          "answer": "Cadena",
          "options": [
            "Cadena",
            "Posición",
            "Función"
          ],
          "explain": "Cambia el esqueleto carbonado.",
          "paper": "Cadena · Cambia el esqueleto carbonado.",
          "bridge": "Butan-1-ol y 2-metilpropan-1-ol: misma fórmula C₄H₁₀O; cadena lineal frente ramificada.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
        },
        {
          "what": "Función",
          "why": "Etanol y dimetiléter tienen distinta función.",
          "q": "Etanol CH₃CH₂OH y dimetiléter CH₃OCH₃: ¿qué tipo de isomería presentan?",
          "answer": "Función",
          "options": [
            "Función",
            "Cadena",
            "Posición"
          ],
          "explain": "Alcohol frente a éter.",
          "paper": "Función · Alcohol frente a éter.",
          "bridge": "Etanol CH₃CH₂OH y dimetiléter CH₃OCH₃: ambos C₂H₆O; cambia alcohol frente éter.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
        }
      ],
      "final": "Primero fórmula; luego verifica qué cambia.",
      "check": "Explica por qué etanol y dimetiléter son isómeros."
    },
    {
      "code": "Q-CER-22",
      "topic": "CERO",
      "title": "Reacciones orgánicas: cuatro patrones básicos",
      "level": "Principiante",
      "statement": "Distinguir adición, eliminación, esterificación y reducción.",
      "concept": "Adición: un doble enlace se abre y entran átomos. Eliminación: se retiran grupos y se forma doble enlace. Esterificación: ácido carboxílico + alcohol → éster + agua (equilibrio). Reducción de COOH con un reductor apropiado da usualmente un alcohol primario. Markovnikov y Záitsev orientan productos mayoritarios en situaciones habituales, no son leyes sin excepciones.",
      "analogy": "Como reparar un dibujo: cuál enlace desaparece, cuál aparece y qué grupos se conservan. Cuenta C para no perder ramas.",
      "example": "CH₂=CH₂ + HBr → CH₃–CH₂Br (adición). CH₃CH₂OH → CH₂=CH₂ + H₂O (eliminación, condiciones ácidas apropiadas); CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O (esterificación).",
      "board": [
        "C=C + HBr → C–C con H y Br añadidos",
        "Alcohol → alqueno + H₂O",
        "COOH + HO–R ⇌ COO–R + H₂O",
        "COOH → CH₂OH (reducción completa)"
      ],
      "steps": [
        {
          "what": "Adición",
          "why": "En un alqueno se rompe el enlace π y entran H y Br.",
          "q": "CH₂=CH₂ + HBr →",
          "answer": "CH₃–CH₂Br",
          "options": [
            "CH₃–CH₂Br",
            "CH₂=CH₂ + H₂O",
            "CH₃–COOH"
          ],
          "explain": "Los dos C del doble enlace reciben un átomo cada uno.",
          "paper": "CH₃–CH₂Br · Los dos C del doble enlace reciben un átomo cada uno.",
          "bridge": "CH₂=CH₂+HBr: rompe uno de los enlaces del doble; un carbono recibe H, el otro Br. CH₃–CH₂Br.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
        },
        {
          "what": "Eliminación",
          "why": "Saldrá agua y aparece doble enlace.",
          "q": "Etanol en deshidratación: ¿qué producto orgánico se forma?",
          "answer": "Eteno",
          "options": [
            "Eteno",
            "Etano",
            "Ácido etanoico"
          ],
          "explain": "Se forma CH₂=CH₂.",
          "paper": "Eteno · Se forma CH₂=CH₂.",
          "bridge": "CH₃CH₂OH: quita OH de un C y H del vecino, formando H₂O; los C se unen por doble enlace. CH₂=CH₂.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
        },
        {
          "what": "Esterificación",
          "why": "El carboxilo del ácido se une al grupo del alcohol.",
          "q": "Ácido etanoico + metanol →",
          "answer": "Etanoato de metilo + agua",
          "options": [
            "Etanoato de metilo + agua",
            "Etano + agua",
            "Metano + O₂"
          ],
          "explain": "El éster es CH₃COOCH₃.",
          "paper": "Etanoato de metilo + agua · El éster es CH₃COOCH₃.",
          "bridge": "CH₃COOH+CH₃OH ⇌ CH₃COOCH₃+H₂O (modelo de esterificación). Conserva carbonos y cuenta H,O.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
        },
        {
          "what": "Reducción",
          "why": "Con reductor apropiado, COOH pasa a CH₂OH.",
          "q": "Producto habitual de reducir CH₃COOH",
          "answer": "CH₃CH₂OH",
          "options": [
            "CH₃CH₂OH",
            "CH₃COOH",
            "CH₂=CH₂"
          ],
          "explain": "Se obtiene etanol en reducción completa.",
          "paper": "CH₃CH₂OH · Se obtiene etanol en reducción completa.",
          "bridge": "CH₃COOH se transforma en CH₃CH₂OH con reductor apropiado; cambia carboxilo a alcohol primario, no se pierde C.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
        }
      ],
      "final": "Busca patrón, conserva carbonos, escribe producto y tipo.",
      "check": "Clasifica las cuatro reacciones con tus palabras."
    },
    {
      "code": "Q-CER-23",
      "topic": "CERO",
      "title": "Formulación inorgánica: sales, oxoácidos y peróxidos",
      "level": "Principiante",
      "statement": "Leer y reconstruir las cinco sustancias inorgánicas del examen.",
      "concept": "Un oxoácido contiene H, un elemento central y O. En la nomenclatura tradicional, el estado menor de una pareja suele terminar en -oso y el mayor en -ico: H₃AsO₃ (As +3) ácido arsenioso; H₃AsO₄ (As +5) ácido arsénico. Para cloro son HClO hipocloroso, HClO₂ cloroso, HClO₃ clórico y HClO₄ perclórico. Las sales combinan cationes y aniones para que la carga total sea 0. En peróxido H₂O₂ el O tiene número −1, excepción a la regla habitual.",
      "analogy": "Imagina la sal como un paquete de cargos positivos y negativos que debe sumar cero. El nombre del ácido te indica la familia; no existe una regla suficiente para deducir todos los oxoácidos sin conocer la familia.",
      "example": "KMnO₄: K⁺ aporta +1 y MnO₄⁻ aporta −1, así que se unen 1:1. En K₂Cr₂O₇, dos K⁺ compensan Cr₂O₇²⁻. HClO tiene Cl +1, es ácido hipocloroso.",
      "board": [
        "K⁺ + MnO₄⁻ → KMnO₄ (+1−1=0)",
        "2 K⁺ + Cr₂O₇²⁻ → K₂Cr₂O₇",
        "H₃AsO₃: As +3; H₃AsO₄: As +5",
        "H₂O₂: O −1; H₂O: O −2"
      ],
      "steps": [
        {
          "what": "Sal neutra",
          "why": "K⁺ y MnO₄⁻ tienen cargas opuestas de igual valor.",
          "q": "Fórmula de permanganato de potasio",
          "answer": "KMnO₄",
          "options": [
            "KMnO₄",
            "K₂MnO₄",
            "KMnO₂"
          ],
          "explain": "Los iones son K⁺ y MnO₄⁻, proporción 1:1.",
          "paper": "KMnO₄ · Los iones son K⁺ y MnO₄⁻, proporción 1:1.",
          "bridge": "K⁺ tiene +1, MnO₄⁻ −1. 1·(+1)+1·(−1)=0 ⇒ KMnO₄.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Compensa carga",
          "why": "Cr₂O₇²⁻ necesita dos cargas positivas de K⁺.",
          "q": "Fórmula del dicromato de potasio",
          "answer": "K₂Cr₂O₇",
          "options": [
            "K₂Cr₂O₇",
            "KCr₂O₇",
            "KCrO₄"
          ],
          "explain": "Dos potasios por dicromato: +2−2=0.",
          "paper": "K₂Cr₂O₇ · Dos potasios por dicromato: +2−2=0.",
          "bridge": "Cr₂O₇²⁻ tiene −2; cada K⁺ aporta +1. Se requieren dos: 2(+1)−2=0 ⇒ K₂Cr₂O₇.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
        },
        {
          "what": "Relaciona nombre y número",
          "why": "H₃AsO₃ tiene As +3; H₃AsO₄ tiene As +5.",
          "q": "Ácido arsenioso",
          "answer": "H₃AsO₃",
          "options": [
            "H₃AsO₃",
            "H₃AsO₄",
            "HClO"
          ],
          "explain": "-oso corresponde al menor estado de esta pareja.",
          "paper": "H₃AsO₃ · -oso corresponde al menor estado de esta pareja.",
          "bridge": "Ácido arsenioso (As +3): H₃AsO₃. Comprueba 3(+1)+3+3(−2)=0; arsénico H₃AsO₄ tiene As +5.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Cloro",
          "why": "HClO se denomina ácido hipocloroso (Cl +1).",
          "q": "¿Nombre de HClO?",
          "answer": "Ácido hipocloroso",
          "options": [
            "Ácido hipocloroso",
            "Ácido clórico",
            "Ácido arsénico"
          ],
          "explain": "Hipo-...-oso corresponde al estado menor de la serie dada.",
          "paper": "Ácido hipocloroso · Hipo-...-oso corresponde al estado menor de la serie dada.",
          "bridge": "HClO neutro: +1+x−2=0 ⇒ x=+1. En la serie de cloro, +1 corresponde hipocloroso.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        },
        {
          "what": "Excepción",
          "why": "En H₂O₂ los dos O valen −1 y los H +1.",
          "q": "Peróxido de hidrógeno",
          "answer": "H₂O₂",
          "options": [
            "H₂O₂",
            "H₂O",
            "HClO"
          ],
          "explain": "2(+1)+2(−1)=0.",
          "paper": "H₂O₂ · 2(+1)+2(−1)=0.",
          "bridge": "En peróxido el O tiene número −1, no −2. H₂O₂: 2(+1)+2(−1)=0.",
          "formula": "En peróxidos, el oxígeno tiene n.o. −1 (en la mayoría de otros compuestos, −2)."
        }
      ],
      "final": "Practica estas fórmulas concretas del examen: H₃AsO₃, H₃AsO₄, HClO, H₂O₂, KMnO₄ y K₂Cr₂O₇.",
      "check": "Nombra H₃AsO₃ y HClO; escribe permanganato de potasio y peróxido de hidrógeno."
    },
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
          "explain": "El superíndice es su carga y aquí coincide con su número de oxidación. Sube una unidad.",
          "paper": "+2 → +3 · El superíndice es su carga y aquí coincide con su número de oxidación. Sube una unidad.",
          "bridge": "Fe²⁺ y Fe³⁺ son iones monoatómicos: sus cargas coinciden con el número de oxidación. +2→+3, sube 1.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "El electrón queda a la derecha: la carga se conserva, +2 = +3 − 1.",
          "paper": "Fe²⁺ → Fe³⁺ + e⁻ · El electrón queda a la derecha: la carga se conserva, +2 = +3 − 1.",
          "bridge": "Fe²⁺→Fe³⁺ requiere que +2=+3+q; q=−1, un e⁻ a derecha. Oxidación.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "Cl elemental vale 0; cada Cl gana un electrón y pasa a −1.",
          "paper": "Cl₂ + 2 e⁻ → 2 Cl⁻ · Cl elemental vale 0; cada Cl gana un electrón y pasa a −1.",
          "bridge": "Cl₂ tiene 2 Cl, ambos NOX 0; cada Cl⁻ tiene −1. Se necesitan 2 e⁻ para dos átomos: Cl₂+2e⁻→2Cl⁻.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "Los agentes son reactivos: Cl₂ acepta electrones y Fe²⁺ los entrega.",
          "paper": "Cl₂ oxidante; Fe²⁺ reductor · Los agentes son reactivos: Cl₂ acepta electrones y Fe²⁺ los entrega.",
          "bridge": "Fe²⁺ pierde y reduce al otro: reductor. Cl₂ gana y oxida al otro: oxidante. Ambos nombres se refieren a reactivos.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "Hay tres H y tres O; la carga total es cero.",
          "paper": "3(+1) + x + 3(−2) = 0 · Hay tres H y tres O; la carga total es cero.",
          "bridge": "H₃AsO₃ sin carga total. H suele +1, O −2. Tres H aportan +3; tres O −6. x+3−6=0.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "x=6−3=+3.",
          "paper": "+3 · x=6−3=+3.",
          "bridge": "x−3=0; añade 3 a ambos miembros ⇒ x=+3.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "3+x−8=0, por tanto x=+5.",
          "paper": "+5 · 3+x−8=0, por tanto x=+5.",
          "bridge": "H₃AsO₄: x+3(+1)+4(−2)=0 ⇒ x+3−8=0 ⇒ x−5=0 ⇒ x=+5.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "Pasa de +3 a +5: diferencia +2.",
          "paper": "Pierde 2 e⁻; se oxida · Pasa de +3 a +5: diferencia +2.",
          "bridge": "Aumento 5−3=2 unidades de NOX; pierde 2 electrones por As. Quien pierde se oxida.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "Mn pasa de +7 a +2; Fe de +2 a +3.",
          "paper": "Reducción: MnO₄⁻ → Mn²⁺. Oxidación: Fe²⁺ → Fe³⁺.",
          "bridge": "MnO₄⁻→Mn²⁺ y Fe²⁺→Fe³⁺. Mn en MnO₄⁻: x+4(−2)=−1 ⇒ x=+7, baja a +2; Fe sube de +2 a +3.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "4 O a cada lado y 8 H a cada lado.",
          "paper": "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O. O y H quedan ajustados.",
          "bridge": "MnO₄⁻ tiene cuatro O, Mn²⁺ ninguno. Pon 4H₂O a derecha. Esas aguas aportan 8 H, pon 8H⁺ a izquierda.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "Ambos lados tienen carga +2.",
          "paper": "Izq.: −1+8=+7; der.: +2. Añade 5 e⁻ a la izq. MnO₄⁻+8H⁺+5e⁻→Mn²⁺+4H₂O.",
          "bridge": "Carga izquierda −1+8=+7; derecha +2. Diferencia 7−2=5. Añade 5e⁻ a izquierda: +7−5=+2.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "Los cinco electrones se cancelan. Carga total +17 en ambos lados.",
          "paper": "Fe²⁺ → Fe³⁺+e⁻ (×5). Suma: MnO₄⁻+8H⁺+5Fe²⁺→Mn²⁺+4H₂O+5Fe³⁺. Carga +17 en ambos lados.",
          "bridge": "Fe²⁺→Fe³⁺+e⁻ cede 1. mcm(1,5)=5: multiplica toda semirreacción Fe por 5. Suma y cancela 5e⁻. Carga izquierda −1+8+10=17; derecha 2+15=17.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor."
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
          "explain": "Masa: As=1, O=4, H=5; carga 0 en ambos lados.",
          "paper": "H₃AsO₃ + H₂O → H₃AsO₄ + 2 H⁺ + 2 e⁻ · Masa: As=1, O=4, H=5; carga 0 en ambos lados.",
          "bridge": "H₃AsO₃→H₃AsO₄: falta 1 O a izquierda, añade H₂O. Quedan 5 H a izquierda y 3 a derecha: añade 2H⁺ a derecha. Carga derecha +2, agrega 2e⁻ a derecha.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "Se reducen dos O de 0 a −2.",
          "paper": "O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O · Se reducen dos O de 0 a −2.",
          "bridge": "O₂→H₂O: dos O ⇒ 2H₂O derecha; 4 H ⇒4H⁺ izquierda; carga +4⇒4e⁻ izquierda.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "Quedan 2 As, 6 H, 8 O en cada lado.",
          "paper": "2 H₃AsO₃ + O₂ → 2 H₃AsO₄ · Quedan 2 As, 6 H, 8 O en cada lado.",
          "bridge": "La oxidación cede 2e⁻ y reducción consume 4e⁻. Multiplica As por 2, suma ambas: cancela 4e⁻, 4H⁺ y 2H₂O de ambos lados.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor."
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
          "explain": "El oxígeno se reduce; el ácido arsenioso se oxida.",
          "paper": "O₂, agente oxidante · El oxígeno se reduce; el ácido arsenioso se oxida.",
          "bridge": "O₂ gana 4e⁻ en reducción; actúa como oxidante. H₃AsO₃ pierde electrones por As: reductor.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "Hay 2 O y 4 H a cada lado.",
          "paper": "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺ · Hay 2 O y 4 H a cada lado.",
          "bridge": "Mn²⁺→MnO₂: faltan 2 O a izquierda, agrega 2H₂O. Esas aguas introducen 4 H; agrega 4H⁺ a derecha.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "Mn pasa de +2 a +4, una oxidación.",
          "paper": "Mn²⁺ + 2 H₂O → MnO₂ + 4 H⁺ + 2 e⁻ · Mn pasa de +2 a +4, una oxidación.",
          "bridge": "Izquierda carga +2, derecha +4. Añade 2e⁻ a derecha: +4−2=+2.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "Cada H⁺ se neutraliza con un OH⁻.",
          "paper": "4 H₂O · Cada H⁺ se neutraliza con un OH⁻.",
          "bridge": "Agrega 4OH⁻ a ambos miembros: a derecha 4H⁺+4OH⁻=4H₂O. A izquierda conserva 2H₂O+4OH⁻.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "Carga −2 a ambos lados y átomos conservados.",
          "paper": "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻ · Carga −2 a ambos lados y átomos conservados.",
          "bridge": "Cancela 2H₂O comunes; queda Mn²⁺+4OH⁻→MnO₂+2H₂O+2e⁻. Cargas +2−4=−2 y −2.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "S pierde cuatro electrones. Carga −4 en ambos miembros.",
          "paper": "S + 4 OH⁻ → SO₂ + 2 H₂O + 4 e⁻ · S pierde cuatro electrones. Carga −4 en ambos miembros.",
          "bridge": "S→SO₂: en ácido agrega 2H₂O izquierda, 4H⁺ derecha, 4e⁻ derecha. Agrega 4OH⁻ a ambos lados, forma 4H₂O derecha y cancela 2; S+4OH⁻→SO₂+2H₂O+4e⁻.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "Hay 2 Cr, 11 O, 8 H y carga −8 a cada lado.",
          "paper": "Cr₂O₇²⁻ + 4 H₂O + 6 e⁻ → Cr₂O₃ + 8 OH⁻ · Hay 2 Cr, 11 O, 8 H y carga −8 a cada lado.",
          "bridge": "Cr₂O₇²⁻→Cr₂O₃: hay 7 O vs 3; agrega 4H₂O a derecha, 8H⁺ izquierda. Carga izquierda −2+8=+6; añade 6e⁻ a izquierda. Agrega 8OH⁻ a ambos; forma 8H₂O izquierda y cancela 4.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "3×4 = 2×6 = 12. Cancela 12 e⁻, 12 OH⁻ y 6 H₂O.",
          "paper": "3 y 2 · 3×4 = 2×6 = 12. Cancela 12 e⁻, 12 OH⁻ y 6 H₂O.",
          "bridge": "mcm(4,6)=12: 4·3=12 y 6·2=12. Multiplica TODA oxidación por 3 y reducción por 2. Suma y cancela 12 e⁻, 12 OH⁻ y 6 H₂O; quedan 4 OH⁻ a derecha.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor."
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
          "explain": "K=4, Cr=4, S=3, O=16 y H=4 en ambos lados.",
          "paper": "3 S + 2 K₂Cr₂O₇ + 2 H₂O → 3 SO₂ + 2 Cr₂O₃ + 4 KOH · K=4, Cr=4, S=3, O=16 y H=4 en ambos lados.",
          "bridge": "Iónica: 3S+2Cr₂O₇²⁻+2H₂O→3SO₂+2Cr₂O₃+4OH⁻. Agrega 4K⁺ a ambos lados: 2K₂Cr₂O₇ izquierda, 4KOH derecha.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "El dicromato acepta electrones; el azufre los cede.",
          "paper": "Cr₂O₇²⁻ · El dicromato acepta electrones; el azufre los cede.",
          "bridge": "Dicromato: Cr pasa de +6 a +3, gana e⁻. S pasa de 0 a +4, pierde e⁻. Oxidante dicromato y reductor S.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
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
          "explain": "0,34 > −0,76; Cu²⁺ recibe electrones.",
          "paper": "E°(Cu²⁺/Cu)=+0,34 V > E°(Zn²⁺/Zn)=−0,76 V. Cátodo: Cu (+). Ánodo: Zn (−).",
          "bridge": "E° son potenciales estándar de reducción tabulados. Mayor +0,34 corresponde a Cu; menor −0,76 a Zn. En pila galvánica Cu cátodo (+), Zn ánodo (−).",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "El metal Zn pierde masa al oxidarse; los e⁻ salen por el cable.",
          "paper": "Oxidación: Zn → Zn²⁺ + 2 e⁻. Reducción: Cu²⁺ + 2 e⁻ → Cu. Suma y cancela 2 e⁻: Zn + Cu²⁺ → Zn²⁺ + Cu.",
          "bridge": "Invierte solo el menor: Zn→Zn²⁺+2e⁻; conserva Cu²⁺+2e⁻→Cu. Los 2e⁻ coinciden; cancela al sumar.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Los aniones del puente van al ánodo y los cationes al cátodo; no pasan electrones por el puente.",
          "paper": "Dibuja los dos vasos y el cable. e⁻: Zn → Cu. Puente: aniones → Zn; cationes → Cu.",
          "bridge": "Electrones salen de Zn y llegan a Cu por cable. Zn²⁺ aumenta en ánodo y Cu²⁺ se consume en cátodo. Puente: aniones hacia Zn, cationes hacia Cu.",
          "formula": "Los electrones viajan por el conductor metálico. El puente salino transporta iones para mantener la electroneutralidad."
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
          "explain": "E° > 0 indica proceso espontáneo en condiciones estándar.",
          "paper": "E°pila = E°cátodo − E°ánodo = 0,34 − (−0,76) = 0,34 + 0,76 = 1,10 V.",
          "bridge": "E°pila=E°cátodo−E°ánodo con los dos valores de la tabla. 0,34−(−0,76)=0,34+0,76=1,10 V.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "Las fases se separan con una barra; las semiceldas con dos.",
          "paper": "Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s).",
          "bridge": "Notación: ánodo sólido, barra, ion acuoso, doble barra (puente), ion acuoso cátodo, barra, sólido. Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s).",
          "formula": "Notación de la pila: ánodo | solución del ánodo || solución del cátodo | cátodo. Una barra separa fases; doble barra es puente salino."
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
          "explain": "−3,05 y −2,71 son inferiores a −0,44 V.",
          "paper": "Orden: Li (−3,05) < Na (−2,71) < Fe (−0,44) < Ni (−0,25) < Pb (−0,13) < Ag (+0,80). Li y Na por debajo de Fe.",
          "bridge": "Ordena de izquierda a derecha por valor numérico: −3,05<−2,71<−0,44<−0,25<−0,13<0,80. Li y Na por debajo de Fe.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "Li es el más reductor; Ag⁺ es el ion más oxidante.",
          "paper": "Ánodo Li (menor, −); cátodo Ag (mayor, +).",
          "bridge": "Para maximizar diferencia elige mayor (Ag, +0,80) como cátodo y menor (Li, −3,05) como ánodo; es un modelo formal de valores estándar.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Cada metal intercambia 1 e⁻ en los pares dados.",
          "paper": "Oxidación: Li → Li⁺ + e⁻. Reducción: Ag⁺ + e⁻ → Ag. Global: Li + Ag⁺ → Li⁺ + Ag.",
          "bridge": "Li⁺+e⁻→Li se invierte a Li→Li⁺+e⁻. Ag⁺+e⁻→Ag se conserva. Cada una intercambia 1 e⁻; se cancela.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "3,85 V y ΔG° < 0 en el modelo termodinámico. Li metálico no debe usarse en agua.",
          "paper": "E°pila = 0,80 − (−3,05) = 3,85 V. Cálculo formal; no es una pila acuosa de litio real.",
          "bridge": "E°pila=E°Ag−E°Li=0,80−(−3,05)=0,80+3,05=3,85 V. No multipliques el voltaje por número de electrones.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "No confundas las especies iónicas y metálicas. Es una pila formal calculada con potenciales estándar.",
          "paper": "Oxidante Ag⁺ (gana e⁻); reductor Li (pierde e⁻).",
          "bridge": "Ag⁺ recibe e⁻ y se reduce (oxidante); Li entrega e⁻ y se oxida (reductor). Nombra las especies que reaccionan.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Contrarrestan el exceso de carga positiva.",
          "paper": "Aniones · Contrarrestan el exceso de carga positiva.",
          "bridge": "Zn→Zn²⁺ aumenta positivos en el vaso del ánodo. Los iones con signo − (aniones) migran hacia él para compensar.",
          "formula": "Los electrones viajan por el conductor metálico. El puente salino transporta iones para mantener la electroneutralidad."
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
          "explain": "Compensan la disminución de carga positiva en esa disolución.",
          "paper": "Cationes · Compensan la disminución de carga positiva en esa disolución.",
          "bridge": "Cu²⁺+2e⁻→Cu elimina positivos del vaso del cátodo; los cationes del puente migran hacia ese vaso.",
          "formula": "Los electrones viajan por el conductor metálico. El puente salino transporta iones para mantener la electroneutralidad."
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
          "explain": "La corriente convencional en el cable tiene sentido opuesto al movimiento electrónico.",
          "paper": "Cátodo → ánodo · La corriente convencional en el cable tiene sentido opuesto al movimiento electrónico.",
          "bridge": "Electrones: Zn→Cu por cable. Corriente convencional se define como movimiento de carga positiva: sentido opuesto, Cu→Zn.",
          "formula": "Los electrones viajan por el conductor metálico. El puente salino transporta iones para mantener la electroneutralidad."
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
          "explain": "El puente permite el flujo iónico, no el electrónico.",
          "paper": "Mantiene electroneutralidad y cierra circuito iónico · El puente permite el flujo iónico, no el electrónico.",
          "bridge": "El puente proporciona camino para iones, no para e⁻. Evita acumulación de cargas y permite que continúe el circuito.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Reducción de un catión a metal.",
          "paper": "Ag⁺ + e⁻ → Ag · Reducción de un catión a metal.",
          "bridge": "Cátodo significa reducción: Ag⁺+e⁻→Ag; la plata metálica se deposita cuando el catión gana una carga −1.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Au tiene 1,52 V y no actuaría espontáneamente como ánodo frente a Ag⁺.",
          "paper": "Cu y Fe · Au tiene 1,52 V y no actuaría espontáneamente como ánodo frente a Ag⁺.",
          "bridge": "Para E°pila>0 con Ag=0,80, el ánodo debe tener E° menor. Cu=0,34 y Fe=−0,44 sí. Au=1,52 no; nitrato=0,96 no en el modelo.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "0,80−0,34=0,46.",
          "paper": "0,46 V · 0,80−0,34=0,46.",
          "bridge": "Con Cu: E°=0,80−0,34=0,46 V. Ambas cifras son los potenciales tabulados.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "0,80−(−0,44)=1,24. La pila con Fe tiene mayor fem.",
          "paper": "1,24 V · 0,80−(−0,44)=1,24. La pila con Fe tiene mayor fem.",
          "bridge": "Con Fe: E°=0,80−(−0,44)=0,80+0,44=1,24 V. Mayor que 0,46 V.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "Los potenciales no se multiplican, aunque sí las semirreacciones.",
          "paper": "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag · Los potenciales no se multiplican, aunque sí las semirreacciones.",
          "bridge": "Fe→Fe²⁺+2e⁻; Ag⁺+e⁻→Ag (×2). Cancela 2e⁻: Fe+2Ag⁺→Fe²⁺+2Ag. No se multiplica el potencial 0,80 por 2.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Es favorable estándar: Ag⁺ se reduce sobre el metal.",
          "paper": "0,80 − (−0,44) = 1,24 V · Es favorable estándar: Ag⁺ se reduce sobre el metal.",
          "bridge": "Si Fe se oxida, es el ánodo; Ag⁺ se reduce en cátodo. E°=0,80−(−0,44)=1,24 V>0.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Masa y carga +2 en ambos lados.",
          "paper": "Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag · Masa y carga +2 en ambos lados.",
          "bridge": "Fe cede 2e⁻, Ag⁺ toma 1: multiplica por 2 la reacción de Ag y cancela electrones. Fe+2Ag⁺→Fe²⁺+2Ag.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor. Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "El proceso propuesto tiene E° negativo; no es espontáneo en estándar.",
          "paper": "−1,18 − (−0,44) = −0,74 V · El proceso propuesto tiene E° negativo; no es espontáneo en estándar.",
          "bridge": "Si Mn²⁺ se redujera: E°=−1,18−(−0,44)=−1,18+0,44=−0,74 V. No favorable estándar.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "La reducción de Ag⁺ acoplada a oxidación Fe es favorable; Mn²⁺ no.",
          "paper": "Ag sí; Mn no, en condiciones estándar · La reducción de Ag⁺ acoplada a oxidación Fe es favorable; Mn²⁺ no.",
          "bridge": "Ag⁺ sí se deposita en modelo estándar (E° positivo); Mn²⁺ no (negativo). La cinética puede afectar la observación.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Cr se oxida, Ni²⁺ se reduce.",
          "paper": "E°(Ni²⁺/Ni)=−0,25 > E°(Cr³⁺/Cr)=−0,74. Cr ánodo (−); Ni cátodo (+).",
          "bridge": "En negativos, −0,25 está más cerca de 0 que −0,74. Mayor Ni se reduce, menor Cr se oxida.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "MCM(3,2)=6. Cargas +6 en ambos lados.",
          "paper": "Cr→Cr³⁺+3e⁻ (×2). Ni²⁺+2e⁻→Ni (×3). Global: 2Cr+3Ni²⁺→2Cr³⁺+3Ni.",
          "bridge": "Cr→Cr³⁺+3e⁻; Ni²⁺+2e⁻→Ni. mcm(3,2)=6. 6÷3=2; 6÷2=3. Multiplica ambas reacciones y cancela 6e⁻.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor. Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "El puente salino se representa con ||.",
          "paper": "Cr(s)|Cr³⁺(aq)||Ni²⁺(aq)|Ni(s).",
          "bridge": "Orden: Cr(s) | Cr³⁺(aq) || Ni²⁺(aq) | Ni(s). Cada barra separa fases, doble barra representa puente.",
          "formula": "Notación de la pila: ánodo | solución del ánodo || solución del cátodo | cátodo. Una barra separa fases; doble barra es puente salino."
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
          "explain": "E° positivo implica ΔG° negativo.",
          "paper": "E°pila=−0,25−(−0,74)=0,49 V; favorable en estándar.",
          "bridge": "E°pila=−0,25−(−0,74)=−0,25+0,74=0,49 V. Positivo ⇒ ΔG° negativo.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "La reacción directa puede suceder sin puente; en la práctica influyen cinética y pasivación.",
          "paper": "Cr + Ni²⁺: se oxida Cr y se deposita Ni en el modelo termodinámico. La cinética puede cambiar la observación.",
          "bridge": "La ecuación global muestra Cr como reactivo consumido y Ni metálico como producto depositado. Es predicción estándar, no garantiza velocidad.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Mn metal cede electrones; Au³⁺ los gana.",
          "paper": "Mn y Au³⁺ · Mn metal cede electrones; Au³⁺ los gana.",
          "bridge": "De los valores dados, Mn −1,18 es menor y Au +1,52 mayor. Diferencia máxima usa ambos extremos.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Se intercambian 6 e⁻.",
          "paper": "3 Mn + 2 Au³⁺ → 3 Mn²⁺ + 2 Au · Se intercambian 6 e⁻.",
          "bridge": "Mn→Mn²⁺+2e⁻; Au³⁺+3e⁻→Au. mcm(2,3)=6 ⇒ multiplica Mn por 3 y Au por 2; cancela 6e⁻.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "1,52−(−1,18)=2,70 V.",
          "paper": "2,70 V · 1,52−(−1,18)=2,70 V.",
          "bridge": "E°=1,52−(−1,18)=1,52+1,18=2,70 V. Los 6e⁻ no son un factor del voltaje.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "No se exige memorizar ΔG°=−nFE° en este examen; basta la relación de signos.",
          "paper": "Negativo, proceso espontáneo estándar · No se exige memorizar ΔG°=−nFE° en este examen; basta la relación de signos.",
          "bridge": "ΔG°=−nFE° (n y F positivos). Si E°>0, ΔG°<0. El signo negativo corresponde a favorable estándar.",
          "formula": "ΔG°=−n·F·E°; n es el número de moles de electrones de la reacción ajustada; F=96485 C/mol e⁻. J y kJ difieren por 1000."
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
          "explain": "El N pasa de +5 en nitrato a +2 en NO.",
          "paper": "NO₃⁻ → NO · El N pasa de +5 en nitrato a +2 en NO.",
          "bridge": "NO₃⁻: N+3(−2)=−1 ⇒ N=5. NO: N−2=0 ⇒ N=2. Baja 3 unidades, acepta 3 e⁻ por N.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Carga izquierda −1+4−3=0.",
          "paper": "NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O · Carga izquierda −1+4−3=0.",
          "bridge": "NO₃⁻→NO: faltan 2 O a derecha ⇒ 2H₂O. Aparecen 4 H derecha ⇒ 4H⁺ izquierda. Carga izquierda +3 ⇒ añade 3e⁻; carga 0=0.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor. Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "Se cancelan 3 electrones.",
          "paper": "NO₃⁻ + 4 H⁺ + 3 Ag → NO + 2 H₂O + 3 Ag⁺ · Se cancelan 3 electrones.",
          "bridge": "Ag→Ag⁺+e⁻; multiplica por 3 para igualar los 3e⁻ del nitrato. Suma y cancela. NO₃⁻+4H⁺+3Ag→NO+2H₂O+3Ag⁺.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "E° estándar positivo. En condiciones reales depende de concentración y cinética.",
          "paper": "0,16 V; Ag puede oxidarse · E° estándar positivo. En condiciones reales depende de concentración y cinética.",
          "bridge": "E°cátodo 0,96 (nitrato), E°ánodo 0,80 (Ag tabulado). 0,96−0,80=0,16 V>0.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "1×(1/2)=0,5 mol de O₂.",
          "paper": "n(O₂)=1 mol H₃AsO₃ × (1 mol O₂ / 2 mol H₃AsO₃)=0,5 mol O₂.",
          "bridge": "Coeficientes 2 H₃AsO₃ y 1 O₂: n(O₂)=1 mol ácido·(1 mol O₂/2 mol ácido)=0,5 mol O₂. Se cancela unidad mol ácido.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos."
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
          "explain": "0,5×22,4=11,2 L.",
          "paper": "V(O₂)=0,5 mol × 22,4 L/mol =11,2 L.",
          "bridge": "V=n·Vm. En CN dadas Vm=22,4 L/mol; 0,5 mol·22,4 L/mol=11,2 L.",
          "formula": "En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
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
          "explain": "11,2/0,21=53,33 L.",
          "paper": "V(aire)=11,2 L / 0,21 = 53,33 L.",
          "bridge": "21%=0,21. V(O₂)=0,21·V(aire); divide ambos lados por 0,21. 11,2/0,21=53,33 L.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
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
          "explain": "11,2×0,43=4,816 L.",
          "paper": "Fracción no reaccionada=1−0,57=0,43. V(O₂ sobrante)=11,2 L × 0,43=4,82 L.",
          "bridge": "Bajo hipótesis de conversión 57%, sobra 43%=0,43 del O₂ estequiométrico suministrado. 11,2·0,43=4,816≈4,82 L. No todo rendimiento implica esa conversión.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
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
          "explain": "15/294,2=0,0509857 mol.",
          "paper": "0,0510 mol · 15/294,2=0,0509857 mol.",
          "bridge": "n=m/M. m=15 g; M=294,2 g/mol. 15/294,2=0,0509857 mol K₂Cr₂O₇.",
          "formula": "n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "0,0509857×3/2=0,0764786 mol.",
          "paper": "0,0765 mol de cada uno · 0,0509857×3/2=0,0764786 mol.",
          "bridge": "La ecuación da 2 mol dicromato : 3 mol S : 3 mol SO₂. Multiplica 0,0509857 por 3/2=1,5: 0,0764786 mol de cada.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos."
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
          "explain": "0,0764786×32=2,4473 g.",
          "paper": "2,45 g · 0,0764786×32=2,4473 g.",
          "bridge": "m=n·M; M(S)=32 g/mol. 0,0764786 mol·32 g/mol=2,4473 g≈2,45 g.",
          "formula": "n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "0,0764786×0,082×298,15/1≈1,87 L.",
          "paper": "1,87 L · 0,0764786×0,082×298,15/1≈1,87 L.",
          "bridge": "T=25+273,15=298,15 K; PV=nRT ⇒ V=nRT/P. Con 0,07648 mol, R=0,082, T=298,15 y P=1: 1,87 L.",
          "formula": "T(K)=T(°C)+273,15. Si se calcula volumen fuera de CN, V=nRT/P."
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
          "explain": "Las unidades mol × g/mol = g.",
          "paper": "m=n×M · Las unidades mol × g/mol = g.",
          "bridge": "M indica gramos por mol. m=n·M y n=m/M. Elige m=n·M si pide gramos.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir. En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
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
          "explain": "Un cuarto de 44 es 11.",
          "paper": "11 g · Un cuarto de 44 es 11.",
          "bridge": "0,25 mol·44 g/mol=11 g: unidades mol se cancelan.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir. En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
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
          "explain": "11/44=0,25.",
          "paper": "0,25 mol · 11/44=0,25.",
          "bridge": "n=m/M=11 g/(44 g/mol)=0,25 mol; operación inversa.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir. En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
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
          "explain": "0,25×22,4=5,6 L.",
          "paper": "5,6 L · 0,25×22,4=5,6 L.",
          "bridge": "V=n·Vm en CN de 22,4 L/mol. 0,25·22,4=5,6 L.",
          "formula": "En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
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
          "explain": "La carga +3 requiere tres electrones.",
          "paper": "Al³⁺ + 3 e⁻ → Al (−) · La carga +3 requiere tres electrones.",
          "bridge": "Al³⁺ necesita 3e⁻ para carga 0: +3+3(−1)=0. Al³⁺+3e⁻→Al; cátodo de electrólisis negativo.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "3×1000/27=111,11.",
          "paper": "111,11 mol · 3×1000/27=111,11.",
          "bridge": "1,0 kg=1000 g. n(Al)=1000/27=37,037 mol; Al³⁺ consume 3e⁻ por átomo ⇒ n(e⁻)=3·37,037=111,111 mol.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "111,11×96485/400=26801,4 s; /3600≈7,44 h.",
          "paper": "7,44 h · 111,11×96485/400=26801,4 s; /3600≈7,44 h.",
          "bridge": "Q=n(e⁻)·F=111,111·96485≈10720556 C; Q=I·t ⇒ t=Q/I=26801,4 s; divide entre 3600 para 7,44 h.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "En fundido: 2 O²⁻ → O₂ + 4 e⁻; en ácido libre O²⁻ se protona. El carbono puede consumirse formando CO₂.",
          "paper": "2 H₂O → O₂ + 4 H⁺ + 4 e⁻ · En fundido: 2 O²⁻ → O₂ + 4 e⁻; en ácido libre O²⁻ se protona. El carbono puede consumirse formando CO₂.",
          "bridge": "Modelo de agua en medio ácido: 2H₂O→O₂+4H⁺+4e⁻ (masa y carga). En fundido ideal 2O²⁻→O₂+4e⁻; industria con ánodos de carbono difiere.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "−1,66−1,23=−2,89. Requiere energía eléctrica. No es el voltaje operativo industrial real.",
          "paper": "−2,89 V; no espontáneo · −1,66−1,23=−2,89. Requiere energía eléctrica. No es el voltaje operativo industrial real.",
          "bridge": "E°reacción=E°reducción cátodo−E°reducción ánodo. −1,66−1,23=−2,89 V. Signo negativo indica energía externa; no es voltaje operativo real.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "Conserva carga: +1−1=0.",
          "paper": "Ag⁺ + e⁻ → Ag · Conserva carga: +1−1=0.",
          "bridge": "Ag⁺ tiene +1; un electrón −1 basta. Ag⁺+e⁻→Ag. Por cada mol Ag, 1 mol e⁻.",
          "formula": "Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "10/107,87 = 0,09270 mol; relación 1:1.",
          "paper": "0,0927 mol · 10/107,87 = 0,09270 mol; relación 1:1.",
          "bridge": "n(Ag)=m/M=10/107,87=0,09270 mol; n(e⁻)=0,09270 mol por proporción 1:1.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "0,09270×96485≈8945 C.",
          "paper": "8945 C · 0,09270×96485≈8945 C.",
          "bridge": "F=96485 C/mol e⁻. Q=n(e⁻)·F=0,09270·96485≈8945 C.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "8945/0,70≈12778 s; /3600≈3,55 h.",
          "paper": "3,55 h · 8945/0,70≈12778 s; /3600≈3,55 h.",
          "bridge": "Q=I·t ⇒ t=Q/I=8945/0,70≈12778 s. 1 h=3600 s: t≈12778/3600=3,55 h.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "También se admiten ortoarsenioso y ortoarsénico.",
          "paper": "Ácido arsenioso y ácido arsénico · También se admiten ortoarsenioso y ortoarsénico.",
          "bridge": "H₃AsO₃: 3+x−6=0 ⇒ As +3 (arsenioso). H₃AsO₄: 3+x−8=0 ⇒ As +5 (arsénico). Menor -oso, mayor -ico en esta pareja.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻). Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "El menor estado de oxidación de la serie usa hipo−...−oso.",
          "paper": "Ácido hipocloroso · El menor estado de oxidación de la serie usa hipo−...−oso.",
          "bridge": "HClO: 1+x−2=0 ⇒ Cl +1. En serie oxoácidos de cloro: +1 hipocloroso, +3 cloroso, +5 clórico, +7 perclórico.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻). Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "Peróxido de hidrógeno es agua oxigenada.",
          "paper": "H₂O₂ · Peróxido de hidrógeno es agua oxigenada.",
          "bridge": "Peróxido de hidrógeno: enlace O−O; cada O NOX−1. H₂O₂: 2(+1)+2(−1)=0. No es H₂O.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻). Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "Las cargas +1 y −1 se neutralizan.",
          "paper": "KMnO₄ · Las cargas +1 y −1 se neutralizan.",
          "bridge": "K⁺ y MnO₄⁻ tienen cargas +1 y −1. Se necesitan 1 y 1 para neutralidad: KMnO₄.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻). Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "Cadena principal 5 C, carbonilo en 2, metilo en 4.",
          "paper": "4-metilpentan-2-ona · Cadena principal 5 C, carbonilo en 2, metilo en 4.",
          "bridge": "A: CH₃₍₁₎–CO₍₂₎–CH₂₍₃₎–CH₍₄₎(CH₃)–CH₃₍₅₎. Carbonilo interno cetona, C2; rama metilo C4 ⇒ 4-metilpentan-2-ona.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "OH en 2; CH₃ ramificado en 3.",
          "paper": "3-metilpentan-2-ol · OH en 2; CH₃ ramificado en 3.",
          "bridge": "B: CH₃(1)–CH(OH)(2)–CH(CH₃)(3)–CH₂(4)–CH₃(5). Alcohol C2, metilo C3 ⇒ 3-metilpentan-2-ol.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "Dos metilos en C3.",
          "paper": "3,3-dimetilbutanal · Dos metilos en C3.",
          "bridge": "C: CHO es C1 (aldehído), CH₂ C2, C con dos metilos C3, CH₃ C4. Nombre 3,3-dimetilbutanal.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "También éter dipropílico. El enlace C–O–C es éter.",
          "paper": "1-propoxipropano; C₆H₁₄O · También éter dipropílico. El enlace C–O–C es éter.",
          "bridge": "D: CH₃–CH₂–CH₂–O–CH₂–CH₂–CH₃: dos grupos propilo enlazados por O; C=6, H=3+2+2+2+2+3=14; O=1 ⇒ C₆H₁₄O.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "Misma fórmula molecular, diferente grupo funcional.",
          "paper": "A/C y B/D · Misma fórmula molecular, diferente grupo funcional.",
          "bridge": "A y C: C₆H₁₂O (cetona/aldehído); B y D: C₆H₁₄O (alcohol/éter). Fórmula igual dentro de cada pareja y grupo funcional distinto.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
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
          "explain": "Los números son posiciones de sustituyentes.",
          "paper": "NH₂ en C2; CH₃ en C4 · Los números son posiciones de sustituyentes.",
          "bridge": "Ácido pentanoico: 5 C contando COOH como C1. 2-amino significa NH₂ en C2; 4-metil significa CH₃ ramificado en C4.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "La tercera pierde un carbono; la segunda cambia posición amino.",
          "paper": "HOOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃ · La tercera pierde un carbono; la segunda cambia posición amino.",
          "bridge": "C1=COOH; C2=CH(NH₂); C3=CH₂; C4=CH(CH₃); C5=CH₃. Une en ese orden.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "C=6; H=1+1+2+1+3+3+2=13.",
          "paper": "C₆H₁₃NO₂ · C=6; H=1+1+2+1+3+3+2=13.",
          "bridge": "C=5 cadena+1 rama=6. H: COOH 1, C2 1, NH₂ 2, C3 2, C4 1, C5 3, rama 3 ⇒ total 13. N=1,O=2.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "HOOC–CH(NH₂)–CH₂–CH₂–CH₂–CH₃ es lineal; conserva C₆H₁₃NO₂.",
          "paper": "Ácido 2-aminohexanoico · HOOC–CH(NH₂)–CH₂–CH₂–CH₂–CH₃ es lineal; conserva C₆H₁₃NO₂.",
          "bridge": "Quita ramificación y alarga la cadena a 6 carbonos, conserva NH₂ en 2 y COOH inicial: HOOC–CH(NH₂)–CH₂–CH₂–CH₂–CH₃. Mismo total C₆H₁₃NO₂.",
          "formula": "Identifica el grupo funcional, elige la cadena principal que lo contiene y numera para darle el localizador apropiado. Completa enlaces: cada carbono tiene valencia 4 en estos ejemplos. Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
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
          "explain": "Se añade HBr al enlace doble (sin peróxidos).",
          "paper": "Adición electrófila · Se añade HBr al enlace doble (sin peróxidos).",
          "bridge": "Un alqueno contiene C=C. En adición HBr, uno de los carbonos recibe H y otro Br; se transforma C=C a C−C.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "CH₃CH₂CH=CHCH₂CH₃ es simétrico.",
          "paper": "Hex-3-eno · CH₃CH₂CH=CHCH₂CH₃ es simétrico.",
          "bridge": "El producto 3-bromohexano tiene Br en C3. Para evitar dos isómeros constitucionales, elige doble enlace simétrico C3=C4: hex-3-eno.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "3-bromohexano. En un medio aquiral pueden formarse los dos enantiómeros.",
          "paper": "CH₃–CH₂–CH(Br)–CH₂–CH₂–CH₃ · 3-bromohexano. En un medio aquiral pueden formarse los dos enantiómeros.",
          "bridge": "CH₃CH₂CH=CHCH₂CH₃ + HBr → CH₃CH₂CH(Br)CH₂CH₂CH₃, numerando desde extremo más cercano a Br (C3).",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "En el hex-3-eno no hay una preferencia constitucional entre los dos C equivalentes.",
          "paper": "Markovnikov · En el hex-3-eno no hay una preferencia constitucional entre los dos C equivalentes.",
          "bridge": "Markovnikov orienta adiciones a alquenos asimétricos bajo condiciones habituales; C3 y C4 de hex-3-eno son equivalentes, mismo producto constitucional.",
          "formula": "En adición iónica de HX a alquenos asimétricos: H va al carbono con más hidrógenos y X al más sustituido (Markovnikov, salvo excepciones)."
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
          "explain": "Se elimina OH y un H de carbono vecino.",
          "paper": "Eliminación (deshidratación) · Se elimina OH y un H de carbono vecino.",
          "bridge": "CH₃–CH(OH)–CH(CH₃)–CH₂–CH₃. C2 pierde OH y un vecino (C1 o C3) pierde H: agua. Se forma C=C.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "CH₃–CH=C(CH₃)–CH₂–CH₃ posee tres sustituyentes carbonados en el doble enlace.",
          "paper": "3-metilpent-2-eno · CH₃–CH=C(CH₃)–CH₂–CH₃ posee tres sustituyentes carbonados en el doble enlace.",
          "bridge": "Quita H de C3 y OH de C2. Une C2=C3: CH₃–CH=C(CH₃)–CH₂–CH₃. Doble enlace empieza en 2 ⇒ 3-metilpent-2-eno.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "CH₂=CH–CH(CH₃)–CH₂–CH₃. En una reacción real pueden existir otros productos por reorganización.",
          "paper": "3-metilpent-1-eno · CH₂=CH–CH(CH₃)–CH₂–CH₃. En una reacción real pueden existir otros productos por reorganización.",
          "bridge": "Quita H de C1 y OH de C2. Une C1=C2: CH₂=CH–CH(CH₃)–CH₂–CH₃ ⇒ 3-metilpent-1-eno.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "El alqueno más sustituido suele ser mayoritario.",
          "paper": "Záitsev; H₂O · El alqueno más sustituido suele ser mayoritario.",
          "bridge": "Záitsev: suele favorecer alqueno más sustituido, aquí doble interno C2=C3. Subproducto agua; en reacciones reales pueden existir reorganizaciones.",
          "formula": "En eliminación, la regla de Záitsev predice generalmente el alqueno más sustituido como mayoritario."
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
          "explain": "El carboxilo se esterifica.",
          "paper": "COOH → COOCH₃ · El carboxilo se esterifica.",
          "bridge": "Grupo COOH al inicio del ácido. Metanol CH₃OH aporta –OCH₃ al éster: COOH→COOCH₃.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "El radical metilo viene del metanol.",
          "paper": "2-amino-4-metilpentanoato de metilo · El radical metilo viene del metanol.",
          "bridge": "CH₃OOC–CH(NH₂)–CH₂–CH(CH₃)–CH₃. Mantiene cadena ácido y metilo C4, amino C2; nombre 2-amino-4-metilpentanoato de metilo.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "Esterificación de Fischer, suele catalizarse con ácido.",
          "paper": "Esterificación; agua · Esterificación de Fischer, suele catalizarse con ácido.",
          "bridge": "Ácido + alcohol ⇌ éster + H₂O. Conserva todos los carbonos; el H y OH separados suman agua en balance global.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "La corrección manuscrita omite 4-metil en el nombre, aunque lo conserva en el dibujo.",
          "paper": "Ácido 2-hidroxi-4-metilpentanoico · La corrección manuscrita omite 4-metil en el nombre, aunque lo conserva en el dibujo.",
          "bridge": "Sustitución formal: HOOC–CH(OH)–CH₂–CH(CH₃)–CH₃. C2 conserva posición, C4 conserva metilo. No implica una ruta experimental directa.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "Con un reductor fuerte apropiado, el carbono carboxílico baja su número de oxidación.",
          "paper": "–COOH · Con un reductor fuerte apropiado, el carbono carboxílico baja su número de oxidación.",
          "bridge": "Señala COOH, carbono del carboxilo C1; la reducción completa usual de ácido a alcohol conserva ese carbono.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "Con condiciones compatibles con el resto de la molécula, el producto es un aminoalcohol.",
          "paper": "–CH₂OH · Con condiciones compatibles con el resto de la molécula, el producto es un aminoalcohol.",
          "bridge": "COOH→CH₂OH: HOCH₂–CH(NH₂)–CH₂–CH(CH₃)–CH₃ con reductor y condiciones adecuados.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "El OH tiene prioridad de nomenclatura sobre amino.",
          "paper": "2-amino-4-metilpentan-1-ol · El OH tiene prioridad de nomenclatura sobre amino.",
          "bridge": "Numera desde OH: C1 OH, C2 NH₂, C4 metilo, cadena 5 ⇒ 2-amino-4-metilpentan-1-ol.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "La rama 4-metil no desaparece. En examen indica hipótesis y consulta al profesor qué producto espera.",
          "paper": "2-amino-4-metilpentanal · La rama 4-metil no desaparece. En examen indica hipótesis y consulta al profesor qué producto espera.",
          "bridge": "Modelo parcial: COOH→CHO. OHC–CH(NH₂)–CH₂–CH(CH₃)–CH₃ ⇒ 2-amino-4-metilpentanal. Requiere condiciones selectivas, no es la reducción completa habitual.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "Fe metálico tiene E° menor y se oxida.",
          "paper": "Fe · Fe metálico tiene E° menor y se oxida.",
          "bridge": "Fe −0,44 < Cu +0,34. Fe (menor) ánodo; Cu cátodo (mayor).",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Carga +2 y un Fe y Cu en cada miembro.",
          "paper": "Fe + Cu²⁺ → Fe²⁺ + Cu · Carga +2 y un Fe y Cu en cada miembro.",
          "bridge": "Fe→Fe²⁺+2e⁻; Cu²⁺+2e⁻→Cu. Mismo 2 e⁻, cancela: Fe+Cu²⁺→Fe²⁺+Cu.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor. Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "Resta un negativo: suma.",
          "paper": "0,78 V · Resta un negativo: suma.",
          "bridge": "E°=E°Cu−E°Fe=0,34−(−0,44)=0,34+0,44=0,78 V.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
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
          "explain": "El metal Fe da electrones al catión Cu²⁺.",
          "paper": "Fe reductor, Cu²⁺ oxidante · El metal Fe da electrones al catión Cu²⁺.",
          "bridge": "Fe pierde e⁻ = reductor; Cu²⁺ gana e⁻ = oxidante.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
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
          "explain": "Conserva dos Cr.",
          "paper": "2 Cr³⁺ · Conserva dos Cr.",
          "bridge": "Cr₂O₇²⁻ tiene 2 Cr izquierda; escribe 2Cr³⁺ derecha. No cambies el subíndice.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "Cr: +6 a +3, 3 e⁻ por Cr; total 6.",
          "paper": "6 e⁻ a la izquierda · Cr: +6 a +3, 3 e⁻ por Cr; total 6.",
          "bridge": "Añade 7H₂O derecha para 7 O, 14H⁺ izquierda para 14 H. Carga izquierda −2+14=+12, derecha 2·3=+6; agrega 6e⁻ izquierda.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "Carga izquierda +24; derecha +24.",
          "paper": "Cr₂O₇²⁻ + 14 H⁺ + 6 Fe²⁺ → 2 Cr³⁺ + 7 H₂O + 6 Fe³⁺ · Carga izquierda +24; derecha +24.",
          "bridge": "Fe²⁺→Fe³⁺+e⁻ (×6); suma y cancela 6e⁻. Izquierda carga −2+14+12=24; derecha 6+18=24.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor."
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
          "explain": "El Cr(VI) se reduce a Cr(III).",
          "paper": "Cr₂O₇²⁻ · El Cr(VI) se reduce a Cr(III).",
          "bridge": "Cr en dicromato: 2x−14=−2 ⇒ x=+6. Baja +6 a +3; dicromato es oxidante.",
          "formula": "Ajusta primero elementos distintos de O e H; O con H₂O, H con H⁺, y después carga con e⁻. Comprueba masa y carga de ambos miembros."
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
          "explain": "30×60=1800.",
          "paper": "1800 s · 30×60=1800.",
          "bridge": "30 min·60 s/min=1800 s. Necesitas segundos porque A=C/s.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "2×1800=3600 C.",
          "paper": "3600 C · 2×1800=3600 C.",
          "bridge": "Q=I·t=2 C/s·1800 s=3600 C.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "3600/(2×96485)=0,0186558.",
          "paper": "0,01866 mol · 3600/(2×96485)=0,0186558.",
          "bridge": "n(e⁻)=3600/96485≈0,03731 mol. Cu²⁺+2e⁻→Cu ⇒ n(Cu)=0,03731/2≈0,01866 mol.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "0,0186558×63,5≈1,18 g.",
          "paper": "1,18 g · 0,0186558×63,5≈1,18 g.",
          "bridge": "m=n·M=0,0186558·63,5≈1,1846 g≈1,18 g.",
          "formula": "Q=I·t (culombios=amperios·segundos); n(e⁻)=Q/F; F≈96485 C/mol e⁻. Con z electrones por ion, n(metal)=n(e⁻)/z. Si piden tiempo, t=Q/I. n=m/M (mol = g ÷ g/mol); m=n·M. Convierte la masa a gramos antes de sustituir."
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
          "explain": "Tiene 4 C y OH terminal.",
          "paper": "CH₃–CH₂–CH₂–CH₂OH · Tiene 4 C y OH terminal.",
          "bridge": "butan significa 4 C, 1-ol significa OH terminal. CH₃–CH₂–CH₂–CH₂OH, total C₄H₁₀O.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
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
          "explain": "Los dos son alcoholes lineales.",
          "paper": "Isómeros de posición · Los dos son alcoholes lineales.",
          "bridge": "Butan-1-ol y butan-2-ol tienen misma cadena 4 C y OH; posición cambia de 1 a 2.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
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
          "explain": "Misma fórmula C₄H₁₀O, esqueleto distinto.",
          "paper": "Isómeros de cadena · Misma fórmula C₄H₁₀O, esqueleto distinto.",
          "bridge": "2-metilpropan-1-ol: HOCH₂–CH(CH₃)–CH₃, cuatro carbonos contando rama. Misma fórmula, diferente esqueleto.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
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
          "explain": "Alcohol frente a éter.",
          "paper": "Isómeros de función · Alcohol frente a éter.",
          "bridge": "Etoxietano CH₃CH₂–O–CH₂CH₃: cuatro C, diez H, un O; éter frente alcohol: isomería de función.",
          "formula": "Isómeros: misma fórmula molecular, distinta estructura. Comprueba número de C,H,O; luego distingue cadena, posición y función."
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
          "explain": "0,40×2=0,80.",
          "paper": "0,80 mol · 0,40×2=0,80.",
          "bridge": "Relación dada 1 mol X→2 mol gas. 0,40 mol X·(2 mol gas/1 mol X)=0,80 mol gas teóricos.",
          "formula": "n(buscado)=n(dato)·coeficiente(buscado)/coeficiente(dato), con ecuación ajustada. Los coeficientes relacionan moles, no gramos."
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
          "explain": "0,80×0,75=0,60.",
          "paper": "0,60 mol · 0,80×0,75=0,60.",
          "bridge": "75%=0,75. moles reales=teóricos·rendimiento=0,80·0,75=0,60 mol.",
          "formula": "Fracción=p/100. Parte=total·fracción; total=parte/fracción. Rendimiento (%)=real/teórico·100; no todo rendimiento equivale a conversión."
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
          "explain": "27+273,15=300,15 K.",
          "paper": "300 K (aprox.) · 27+273,15=300,15 K.",
          "bridge": "T=27+273,15=300,15 K; con R de L·atm/(mol·K), no uses °C.",
          "formula": "T(K)=T(°C)+273,15. Si se calcula volumen fuera de CN, V=nRT/P."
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
          "explain": "0,60×0,082×300,15/1=14,77 L.",
          "paper": "14,8 L · 0,60×0,082×300,15/1=14,77 L.",
          "bridge": "PV=nRT ⇒ V=nRT/P=0,60·0,082·300,15/1≈14,77 L≈14,8 L.",
          "formula": "En las CN indicadas: V=n·V_m, con V_m=22,4 L/mol. En otras condiciones PV=nRT; usa unidades compatibles y T en kelvin."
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
          "explain": "CH₃–CHBr–CH₃ según Markovnikov.",
          "paper": "2-bromopropano · CH₃–CHBr–CH₃ según Markovnikov.",
          "bridge": "Propeno CH₃–CH=CH₂. HBr sin peróxidos: H al C terminal con más H, Br al C central; CH₃–CH(Br)–CH₃.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "Se añade HBr.",
          "paper": "Adición electrófila · Se añade HBr.",
          "bridge": "Se suman H y Br al doble enlace, que se convierte en sencillo; tipo adición electrófila.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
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
          "explain": "El grupo etilo procede de etanol.",
          "paper": "CH₃COOCH₂CH₃ + H₂O · El grupo etilo procede de etanol.",
          "bridge": "CH₃COOH+CH₃CH₂OH ⇌ CH₃COOCH₂CH₃+H₂O. El fragmento etilo CH₂CH₃ viene de etanol.",
          "formula": "Ácido carboxílico + alcohol ⇌ éster + agua (R–COOH + R′–OH ⇌ R–COOR′ + H₂O). Conserva la cadena de cada reactivo."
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
          "explain": "El ácido da el nombre etanoato y el alcohol etilo.",
          "paper": "Etanoato de etilo · El ácido da el nombre etanoato y el alcohol etilo.",
          "bridge": "Ácido etanoico aporta etanoato; alcohol etanol aporta etilo. Nombre etanoato de etilo.",
          "formula": "Identifica el enlace o grupo que cambia; conserva la cadena no modificada. Comprueba átomos y valencias en la fórmula del producto."
        }
      ],
      "final": "2-bromopropano; etanoato de etilo + H₂O."
    },
    {
      "code": "Q-EVA-06",
      "topic": "EVA",
      "title": "Pila en básico: Mn/Au (EVAU)",
      "level": "Máster",
      "statement": "Pares MnO₂/Mn²⁺ (1,23 V, valor dado en el ejercicio) y Au³⁺/Au (1,50 V). Usa la pareja Mn²⁺/MnO₂ como ánodo formal y Au³⁺/Au como cátodo. Ajusta la reacción en básico y calcula la fem con los datos suministrados.",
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
          "explain": "Se cumple masa y carga.",
          "paper": "Mn²⁺ + 4 OH⁻ → MnO₂ + 2 H₂O + 2 e⁻ · Se cumple masa y carga.",
          "bridge": "Mn²⁺→MnO₂: ajuste ácido Mn²⁺+2H₂O→MnO₂+4H⁺+2e⁻. Agrega 4OH⁻ ambos lados, cancela 2 aguas: Mn²⁺+4OH⁻→MnO₂+2H₂O+2e⁻.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "Se reduce de +3 a 0.",
          "paper": "Au³⁺ + 3 e⁻ → Au · Se reduce de +3 a 0.",
          "bridge": "Au³⁺+3e⁻→Au; carga izquierda +3−3=0, derecha 0.",
          "formula": "En básico, tras ajustar como en ácido, añade a ambos miembros tantos OH⁻ como H⁺ haya. H⁺+OH⁻→H₂O. Cancela solo aguas presentes en ambos lados."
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
          "explain": "Multiplica Mn por 3 y Au por 2; carga 0.",
          "paper": "3 Mn²⁺ + 12 OH⁻ + 2 Au³⁺ → 3 MnO₂ + 6 H₂O + 2 Au · Multiplica Mn por 3 y Au por 2; carga 0.",
          "bridge": "mcm(2,3)=6 ⇒ 3 oxidaciones y 2 reducciones. Suma y cancela 6e⁻. Izquierda +6−12+6=0, derecha neutra.",
          "formula": "mcm(e⁻ cedidos, e⁻ ganados): divide el mcm entre el número de e⁻ de cada semirreacción y multiplica TODA esa semirreacción por su factor. Carga de una especie = suma algebraica de sus cargas; un electrón tiene carga −1. e⁻ se añade al lado más positivo hasta igualar ambas cargas."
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
          "explain": "1,50−1,23=0,27. El potencial real de pares que dependen del pH cambia con el medio.",
          "paper": "0,27 V · 1,50−1,23=0,27. El potencial real de pares que dependen del pH cambia con el medio.",
          "bridge": "E°formal=E°Au−E°par Mn (valores suministrados)=1,50−1,23=0,27 V. La estimación no es el potencial real en básico sin datos de pH.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
        }
      ],
      "final": "Fem formal 0,27 V; ΔG° negativa al usar los valores dados. El E del par MnO₂/Mn²⁺ depende del pH."
    },
    {
      "code": "Q-FIC-01",
      "topic": "CERO",
      "title": "Lee el agua",
      "level": "Principiante",
      "statement": "¿Cuántos átomos H y O hay en una molécula de H₂O?",
      "concept": "Un átomo es una unidad de un elemento químico. Elementos distintos tienen distinto número de protones. La tabla periódica asigna a cada elemento un símbolo: H hidrógeno, O oxígeno, C carbono, Fe hierro, Zn cinc, Cu cobre, Ag plata, Li litio. Una molécula es un conjunto de átomos unidos; no todos los materiales están formados por moléculas independientes (un metal o una sal son ejemplos).",
      "analogy": "Las letras forman palabras: H y O son los símbolos, H₂O es una fórmula que representa una molécula de agua. No confundir la analogía con letras reales.",
      "example": "En CO₂ hay un átomo de C y dos de O; por tanto, 3 átomos en esa molécula.",
      "board": [
        "H = hidrógeno; O = oxígeno; Fe = hierro",
        "H₂O = 2 H + 1 O; CO₂ = 1 C + 2 O",
        "NaCl tiene Na y Cl en proporción 1:1; es una sal."
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "¿Cuántos átomos H y O hay en una molécula de H₂O?",
          "answer": "H=2; O=1",
          "options": [
            "H=2; O=1",
            "H=1; O=2",
            "H=2; O=2"
          ],
          "explain": "El ₂ va detrás de H, y O sin subíndice vale uno.",
          "paper": "H₂O: 2 átomos H y 1 átomo O.",
          "bridge": "H₂O: ₂ pertenece a H; O sin subíndice equivale a 1. H=2,O=1.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "H₂O: 2 átomos H y 1 átomo O.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-01",
      "variant": true
    },
    {
      "code": "Q-FIC-02",
      "topic": "CERO",
      "title": "Cuenta tres moléculas",
      "level": "Principiante",
      "statement": "¿Cuántos H y O hay en 3 H₂O?",
      "concept": "Los números pequeños abajo indican cuántos átomos o grupos hay en una unidad. El número grande delante multiplica toda la fórmula. El subíndice tras paréntesis multiplica todo lo encerrado.",
      "analogy": "Una caja trae dos botellas; tres cajas traen seis. El coeficiente cuenta cajas; el subíndice cuenta lo que hay dentro.",
      "example": "2 Ca(OH)₂ significa dos unidades de fórmula: 2 Ca, 4 O y 4 H.",
      "board": [
        "H₂O: H=2, O=1",
        "3 H₂O: H=3×2=6, O=3×1=3",
        "Ca(OH)₂: O=2 y H=2; 2 Ca(OH)₂: Ca=2, O=4, H=4"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "¿Cuántos H y O hay en 3 H₂O?",
          "answer": "H=6; O=3",
          "options": [
            "H=6; O=3",
            "H=2; O=3",
            "H=3; O=6"
          ],
          "explain": "El 3 multiplica cada átomo de la fórmula; H=3×2 y O=3×1.",
          "paper": "3 H₂O: H=3×2=6; O=3×1=3.",
          "bridge": "3 H₂O=3 copias de H₂O. H=3·2=6, O=3·1=3.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "3 H₂O: H=3×2=6; O=3×1=3.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-02",
      "variant": true
    },
    {
      "code": "Q-FIC-03",
      "topic": "CERO",
      "title": "Ganar electrones",
      "level": "Principiante",
      "statement": "Un átomo neutro gana 2 electrones. ¿Qué carga queda?",
      "concept": "Los protones tienen carga +1; los electrones carga −1; los neutrones no aportan carga. Un átomo neutro tiene iguales cantidades de protones y electrones. Un ion es un átomo o grupo con carga neta. Si pierde electrones queda positivo (catión); si gana electrones queda negativo (anión). La carga del electrón se escribe e⁻. Los protones del núcleo no se intercambian en una reacción química ordinaria.",
      "analogy": "Piensa en una cuenta de puntos: cada + suma 1, cada − resta 1. Quitar un − hace que el resultado suba.",
      "example": "Na neutro tiene 11 protones y 11 electrones. Na⁺ tiene 11 protones y 10 electrones; ha perdido un electrón. Cl⁻ tiene un electrón de más respecto a Cl neutro.",
      "board": [
        "Carga = protones − electrones",
        "11 − 11 = 0 (Na)",
        "11 − 10 = +1 (Na⁺)",
        "Cl + e⁻ → Cl⁻"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Un átomo neutro gana 2 electrones. ¿Qué carga queda?",
          "answer": "−2",
          "options": [
            "−2",
            "+2",
            "0"
          ],
          "explain": "Un electrón tiene carga negativa; 0−2=−2.",
          "paper": "Carga inicial 0; gana 2 e⁻, carga final −2.",
          "bridge": "Carga inicial 0; añade dos cargas −1. 0−1−1=−2.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        }
      ],
      "final": "Carga inicial 0; gana 2 e⁻, carga final −2.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-03",
      "variant": true
    },
    {
      "code": "Q-FIC-04",
      "topic": "CERO",
      "title": "Interpreta una flecha",
      "level": "Principiante",
      "statement": "En Fe(s) → Fe²⁺(aq) + 2 e⁻, ¿qué hay a la izquierda y a la derecha?",
      "concept": "Una reacción transforma sustancias. A la izquierda de → están los reactivos (lo que entra); a la derecha los productos (lo que sale). Entre fórmulas, + significa «junto con»; arriba junto al símbolo puede ser carga. (s) sólido, (l) líquido, (g) gas, (aq) disuelto en agua. Una semirreacción describe solo una parte del intercambio electrónico.",
      "analogy": "La flecha es una receta: ingredientes → resultado. No crea ni destruye átomos.",
      "example": "2 H₂(g) + O₂(g) → 2 H₂O(l). Entran hidrógeno y oxígeno; se forma agua.",
      "board": [
        "Reactivos | → | Productos",
        "2 H₂ + O₂ → 2 H₂O",
        "H a izquierda = 4, derecha = 4; O: 2 y 2"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "En Fe(s) → Fe²⁺(aq) + 2 e⁻, ¿qué hay a la izquierda y a la derecha?",
          "answer": "Fe sólido a la izquierda; ion Fe²⁺ y 2 e⁻ a la derecha",
          "options": [
            "Fe sólido a la izquierda; ion Fe²⁺ y 2 e⁻ a la derecha",
            "Ion Fe²⁺ y e⁻ a la izquierda",
            "Fe sólido y Fe²⁺ a la izquierda"
          ],
          "explain": "La flecha va del reactivo Fe al ion y los electrones; (s) es sólido, (aq) disuelto en agua.",
          "paper": "Reactivo: Fe(s). Productos de la semirreacción: Fe²⁺(aq) y 2 e⁻.",
          "bridge": "Izquierda de →: Fe(s) sólido. Derecha: Fe²⁺(aq) ion acuoso y 2e⁻ cedidos.",
          "formula": "Reactivos → productos."
        }
      ],
      "final": "Reactivo: Fe(s). Productos de la semirreacción: Fe²⁺(aq) y 2 e⁻.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-04",
      "variant": true
    },
    {
      "code": "Q-FIC-05",
      "topic": "CERO",
      "title": "Ajustar amoníaco",
      "level": "Principiante",
      "statement": "Ajusta N₂ + H₂ → NH₃ sin cambiar los subíndices.",
      "concept": "En una ecuación ajustada hay igual número de átomos de cada elemento a ambos lados. Solo cambia el coeficiente delante de la fórmula; nunca el subíndice de una sustancia.",
      "analogy": "Si montas bicicletas, hacen falta dos ruedas por bicicleta: no desaparecen ruedas, cambia el número de bicicletas.",
      "example": "H₂ + O₂ → H₂O. O: 2 a izquierda, 1 derecha. Pon 2 delante de H₂O. Ahora H: 2 izquierda, 4 derecha. Pon 2 delante de H₂. Resultado 2 H₂ + O₂ → 2 H₂O.",
      "board": [
        "H₂ + O₂ → H₂O",
        "O: 2 ≠ 1 → 2 H₂O",
        "H: 2 ≠ 4 → 2 H₂",
        "2 H₂ + O₂ → 2 H₂O; H: 4=4, O: 2=2"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Ajusta N₂ + H₂ → NH₃ sin cambiar los subíndices.",
          "answer": "N₂ + 3 H₂ → 2 NH₃",
          "options": [
            "N₂ + 3 H₂ → 2 NH₃",
            "N₂ + H₂ → 2 NH₃",
            "2 N₂ + 3 H₂ → NH₃"
          ],
          "explain": "Primero N: coloca 2 delante de NH₃. Ahora hay 6 H a la derecha, coloca 3 delante de H₂.",
          "paper": "N₂ + 3 H₂ → 2 NH₃. N: 2=2; H: 6=6.",
          "bridge": "N₂+H₂→NH₃. N izquierda=2, derecha=1: pon 2NH₃. H derecha=2·3=6, izquierda H₂ aporta 2: 6÷2=3H₂. N₂+3H₂→2NH₃.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "N₂ + 3 H₂ → 2 NH₃. N: 2=2; H: 6=6.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-05",
      "variant": true
    },
    {
      "code": "Q-FIC-06",
      "topic": "CERO",
      "title": "Ordena números negativos",
      "level": "Principiante",
      "statement": "Ordena −3,05; +0,80; −0,44 de menor a mayor.",
      "concept": "Restar un negativo equivale a sumar: a−(−b)=a+b. Una igualdad se conserva si haces la misma operación en ambos miembros. El mínimo común múltiplo (MCM) de dos enteros positivos es el menor múltiplo positivo que comparten.",
      "analogy": "Una deuda de 3 euros que se elimina equivale a ganar 3. Para igualar paquetes de 2 y de 3, usa 6 unidades.",
      "example": "0,34−(−0,76)=1,10. Si 3+x−6=0, entonces x−3=0, suma 3: x=3. MCM(2,3)=6: 2×3 y 3×2.",
      "board": [
        "−0,76 < +0,34",
        "0,34−(−0,76)=0,34+0,76=1,10",
        "3+x−6=0 → x−3=0 → x=3",
        "2,4,6; 3,6 → MCM=6"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Ordena −3,05; +0,80; −0,44 de menor a mayor.",
          "answer": "−3,05; −0,44; +0,80",
          "options": [
            "−3,05; −0,44; +0,80",
            "−0,44; −3,05; +0,80",
            "+0,80; −0,44; −3,05"
          ],
          "explain": "En la recta numérica, los negativos más alejados de cero son menores.",
          "paper": "−3,05 < −0,44 < +0,80.",
          "bridge": "En la recta numérica los negativos más lejanos de cero son menores: −3,05<−0,44<+0,80.",
          "formula": "En la recta numérica, el número mayor queda a la derecha."
        }
      ],
      "final": "−3,05 < −0,44 < +0,80.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-06",
      "variant": true
    },
    {
      "code": "Q-FIC-07",
      "topic": "CERO",
      "title": "Resta de potenciales",
      "level": "Principiante",
      "statement": "Calcula 0,34 − (−0,76).",
      "concept": "Restar un negativo equivale a sumar: a−(−b)=a+b. Una igualdad se conserva si haces la misma operación en ambos miembros. El mínimo común múltiplo (MCM) de dos enteros positivos es el menor múltiplo positivo que comparten.",
      "analogy": "Una deuda de 3 euros que se elimina equivale a ganar 3. Para igualar paquetes de 2 y de 3, usa 6 unidades.",
      "example": "0,34−(−0,76)=1,10. Si 3+x−6=0, entonces x−3=0, suma 3: x=3. MCM(2,3)=6: 2×3 y 3×2.",
      "board": [
        "−0,76 < +0,34",
        "0,34−(−0,76)=0,34+0,76=1,10",
        "3+x−6=0 → x−3=0 → x=3",
        "2,4,6; 3,6 → MCM=6"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Calcula 0,34 − (−0,76).",
          "answer": "1,10",
          "options": [
            "1,10",
            "−0,42",
            "−1,10"
          ],
          "explain": "Restar un negativo equivale a sumar su valor absoluto.",
          "paper": "0,34 − (−0,76) = 0,34 + 0,76 = 1,10.",
          "bridge": "a−(−b)=a+b. 0,34−(−0,76)=0,34+0,76=1,10.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
        }
      ],
      "final": "0,34 − (−0,76) = 0,34 + 0,76 = 1,10.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-06",
      "variant": true
    },
    {
      "code": "Q-FIC-08",
      "topic": "CERO",
      "title": "Quién entrega electrones",
      "level": "Principiante",
      "statement": "Fe → Fe²⁺ + 2 e⁻ y Ag⁺ + e⁻ → Ag. Nombra oxidación, reducción, donante y receptor.",
      "concept": "Redox significa reducción y oxidación. Una especie se oxida al perder electrones y se reduce al ganarlos. Siempre que una parte pierde electrones, otra los recibe. El electrón a la derecha indica pérdida; a la izquierda, ganancia. El reductor dona; el oxidante acepta.",
      "analogy": "Imagina dos personas pasando una ficha: una la entrega, la otra la recibe. Las fichas son electrones; no son protones.",
      "example": "Zn → Zn²⁺ + 2 e⁻ (pierde, se oxida). Cu²⁺ + 2 e⁻ → Cu (gana, se reduce). Suma: Zn + Cu²⁺ → Zn²⁺ + Cu.",
      "board": [
        "Zn: 0 → +2, pierde 2 e⁻",
        "Cu²⁺: +2 → 0, gana 2 e⁻",
        "Zn reductor, Cu²⁺ oxidante",
        "Cancela 2 e⁻ → global"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Fe → Fe²⁺ + 2 e⁻ y Ag⁺ + e⁻ → Ag. Nombra oxidación, reducción, donante y receptor.",
          "answer": "Fe se oxida y dona; Ag⁺ se reduce y recibe",
          "options": [
            "Fe se oxida y dona; Ag⁺ se reduce y recibe",
            "Fe se reduce y recibe; Ag⁺ se oxida y dona",
            "Ambos se reducen"
          ],
          "explain": "Los electrones salen a la derecha en Fe; entran a la izquierda en Ag⁺.",
          "paper": "Oxidación: Fe → Fe²⁺ + 2 e⁻. Reducción: Ag⁺ + e⁻ → Ag. Fe reductor; Ag⁺ oxidante.",
          "bridge": "Fe→Fe²⁺+2e⁻ pierde electrones ⇒ oxidación, Fe reductor. Ag⁺+e⁻→Ag gana ⇒ reducción, Ag⁺ oxidante.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        }
      ],
      "final": "Oxidación: Fe → Fe²⁺ + 2 e⁻. Reducción: Ag⁺ + e⁻ → Ag. Fe reductor; Ag⁺ oxidante.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-08",
      "variant": true
    },
    {
      "code": "Q-FIC-09",
      "topic": "CERO",
      "title": "Lee el dióxido de carbono",
      "level": "Principiante",
      "statement": "¿Cuántos átomos de C y O hay en una molécula de CO₂?",
      "concept": "Un átomo es una unidad de un elemento químico. Elementos distintos tienen distinto número de protones. La tabla periódica asigna a cada elemento un símbolo: H hidrógeno, O oxígeno, C carbono, Fe hierro, Zn cinc, Cu cobre, Ag plata, Li litio. Una molécula es un conjunto de átomos unidos; no todos los materiales están formados por moléculas independientes (un metal o una sal son ejemplos).",
      "analogy": "Las letras forman palabras: H y O son los símbolos, H₂O es una fórmula que representa una molécula de agua. No confundir la analogía con letras reales.",
      "example": "En CO₂ hay un átomo de C y dos de O; por tanto, 3 átomos en esa molécula.",
      "board": [
        "H = hidrógeno; O = oxígeno; Fe = hierro",
        "H₂O = 2 H + 1 O; CO₂ = 1 C + 2 O",
        "NaCl tiene Na y Cl en proporción 1:1; es una sal."
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "¿Cuántos átomos de C y O hay en una molécula de CO₂?",
          "answer": "C=1; O=2",
          "options": [
            "C=1; O=2",
            "C=2; O=1",
            "C=2; O=2"
          ],
          "explain": "El C no tiene subíndice; el O lleva ₂.",
          "paper": "CO₂: 1 C y 2 O.",
          "bridge": "CO₂ es C₁O₂: C=1, O=2.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "CO₂: 1 C y 2 O.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-01",
      "variant": true
    },
    {
      "code": "Q-FIC-10",
      "topic": "CERO",
      "title": "Cuenta dos aguas",
      "level": "Principiante",
      "statement": "¿Cuántos átomos H y O hay en 2 H₂O?",
      "concept": "Los números pequeños abajo indican cuántos átomos o grupos hay en una unidad. El número grande delante multiplica toda la fórmula. El subíndice tras paréntesis multiplica todo lo encerrado.",
      "analogy": "Una caja trae dos botellas; tres cajas traen seis. El coeficiente cuenta cajas; el subíndice cuenta lo que hay dentro.",
      "example": "2 Ca(OH)₂ significa dos unidades de fórmula: 2 Ca, 4 O y 4 H.",
      "board": [
        "H₂O: H=2, O=1",
        "3 H₂O: H=3×2=6, O=3×1=3",
        "Ca(OH)₂: O=2 y H=2; 2 Ca(OH)₂: Ca=2, O=4, H=4"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "¿Cuántos átomos H y O hay en 2 H₂O?",
          "answer": "H=4; O=2",
          "options": [
            "H=4; O=2",
            "H=2; O=1",
            "H=2; O=4"
          ],
          "explain": "El coeficiente 2 multiplica toda la fórmula.",
          "paper": "2 H₂O: H=2×2=4; O=2×1=2.",
          "bridge": "2 H₂O multiplica toda fórmula: H=2·2=4, O=2·1=2.",
          "formula": "Átomos de un elemento = coeficiente × subíndice × multiplicador del paréntesis (si no hay número, es 1). No cambies subíndices al ajustar."
        }
      ],
      "final": "2 H₂O: H=2×2=4; O=2×1=2.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-02",
      "variant": true
    },
    {
      "code": "Q-FIC-11",
      "topic": "CERO",
      "title": "Perder electrones",
      "level": "Principiante",
      "statement": "Un átomo neutro pierde 2 e⁻. ¿Qué carga adquiere?",
      "concept": "Los protones tienen carga +1; los electrones carga −1; los neutrones no aportan carga. Un átomo neutro tiene iguales cantidades de protones y electrones. Un ion es un átomo o grupo con carga neta. Si pierde electrones queda positivo (catión); si gana electrones queda negativo (anión). La carga del electrón se escribe e⁻. Los protones del núcleo no se intercambian en una reacción química ordinaria.",
      "analogy": "Piensa en una cuenta de puntos: cada + suma 1, cada − resta 1. Quitar un − hace que el resultado suba.",
      "example": "Na neutro tiene 11 protones y 11 electrones. Na⁺ tiene 11 protones y 10 electrones; ha perdido un electrón. Cl⁻ tiene un electrón de más respecto a Cl neutro.",
      "board": [
        "Carga = protones − electrones",
        "11 − 11 = 0 (Na)",
        "11 − 10 = +1 (Na⁺)",
        "Cl + e⁻ → Cl⁻"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Un átomo neutro pierde 2 e⁻. ¿Qué carga adquiere?",
          "answer": "+2",
          "options": [
            "+2",
            "−2",
            "0"
          ],
          "explain": "Quitar dos cargas negativas deja una carga positiva neta de dos.",
          "paper": "Carga inicial 0; pierde 2 e⁻, carga final +2.",
          "bridge": "Carga inicial 0. Quitar 2 electrones de −1: 0−(−2)=+2.",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        }
      ],
      "final": "Carga inicial 0; pierde 2 e⁻, carga final +2.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-03",
      "variant": true
    },
    {
      "code": "Q-FIC-12",
      "topic": "CERO",
      "title": "Otra resta de potenciales",
      "level": "Principiante",
      "statement": "Calcula 0,80 − (−0,44).",
      "concept": "Restar un negativo equivale a sumar: a−(−b)=a+b. Una igualdad se conserva si haces la misma operación en ambos miembros. El mínimo común múltiplo (MCM) de dos enteros positivos es el menor múltiplo positivo que comparten.",
      "analogy": "Una deuda de 3 euros que se elimina equivale a ganar 3. Para igualar paquetes de 2 y de 3, usa 6 unidades.",
      "example": "0,34−(−0,76)=1,10. Si 3+x−6=0, entonces x−3=0, suma 3: x=3. MCM(2,3)=6: 2×3 y 3×2.",
      "board": [
        "−0,76 < +0,34",
        "0,34−(−0,76)=0,34+0,76=1,10",
        "3+x−6=0 → x−3=0 → x=3",
        "2,4,6; 3,6 → MCM=6"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Calcula 0,80 − (−0,44).",
          "answer": "1,24",
          "options": [
            "1,24",
            "0,36",
            "−1,24"
          ],
          "explain": "El doble signo cambia la resta a suma.",
          "paper": "0,80 − (−0,44) = 0,80 + 0,44 = 1,24.",
          "bridge": "Quita paréntesis con resta negativa: 0,80−(−0,44)=0,80+0,44=1,24.",
          "formula": "E°pila = E°cátodo − E°ánodo, usando potenciales de reducción de la tabla. Resta con paréntesis; restar un negativo equivale a sumar. No multipliques E° por coeficientes."
        }
      ],
      "final": "0,80 − (−0,44) = 0,80 + 0,44 = 1,24.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-06",
      "variant": true
    },
    {
      "code": "Q-FIC-13",
      "topic": "CERO",
      "title": "Plata: identificar el proceso",
      "level": "Principiante",
      "statement": "Ag⁺ + e⁻ → Ag: ¿qué gana y cómo se llama el proceso?",
      "concept": "Redox significa reducción y oxidación. Una especie se oxida al perder electrones y se reduce al ganarlos. Siempre que una parte pierde electrones, otra los recibe. El electrón a la derecha indica pérdida; a la izquierda, ganancia. El reductor dona; el oxidante acepta.",
      "analogy": "Imagina dos personas pasando una ficha: una la entrega, la otra la recibe. Las fichas son electrones; no son protones.",
      "example": "Zn → Zn²⁺ + 2 e⁻ (pierde, se oxida). Cu²⁺ + 2 e⁻ → Cu (gana, se reduce). Suma: Zn + Cu²⁺ → Zn²⁺ + Cu.",
      "board": [
        "Zn: 0 → +2, pierde 2 e⁻",
        "Cu²⁺: +2 → 0, gana 2 e⁻",
        "Zn reductor, Cu²⁺ oxidante",
        "Cancela 2 e⁻ → global"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "Ag⁺ + e⁻ → Ag: ¿qué gana y cómo se llama el proceso?",
          "answer": "Gana un electrón; reducción",
          "options": [
            "Gana un electrón; reducción",
            "Pierde un electrón; oxidación",
            "Gana un protón; reducción"
          ],
          "explain": "El electrón está a la izquierda y reacciona con el ion plata.",
          "paper": "Ag⁺ + e⁻ → Ag. Ag⁺ gana 1 e⁻ y se reduce.",
          "bridge": "Ag⁺+e⁻→Ag: +1−1=0. Se gana 1 e⁻ (reducción).",
          "formula": "Número de oxidación: suma de (número de átomos × n.o.) = carga de la especie. Si sube, oxidación (cede e⁻); si baja, reducción (gana e⁻)."
        }
      ],
      "final": "Ag⁺ + e⁻ → Ag. Ag⁺ gana 1 e⁻ y se reduce.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-08",
      "variant": true
    },
    {
      "code": "Q-FIC-14",
      "topic": "CERO",
      "title": "Dos caminos de una pila",
      "level": "Principiante",
      "statement": "¿Qué transporta el puente salino y qué transporta el cable?",
      "concept": "Una pila galvánica aprovecha una reacción redox espontánea para producir energía eléctrica. Un electrodo es la superficie conductora donde ocurre una semirreacción. Dos semiceldas separan oxidación y reducción; un conductor externo transporta electrones y un puente salino permite migración de iones para conservar electroneutralidad. No es un experimento de laboratorio: dibuja el modelo.",
      "analogy": "Dos mostradores: uno entrega fichas por un camino (cable), el otro recibe; un segundo camino para iones evita acumular carga.",
      "example": "Zn se oxida y libera e⁻ por el cable; Cu²⁺ los recibe en el cobre. El puente compensa cargas de las disoluciones.",
      "board": [
        "Dibuja dos vasos con metal y disolución",
        "Une los metales con un cable; rotula e⁻",
        "Dibuja puente en U entre disoluciones",
        "Ánodo oxidación (−); cátodo reducción (+)"
      ],
      "steps": [
        {
          "what": "Aplica lo aprendido",
          "why": "Lee el enunciado y aplica el concepto anterior. Resuelve en papel antes de elegir.",
          "q": "¿Qué transporta el puente salino y qué transporta el cable?",
          "answer": "Puente: iones; cable: electrones",
          "options": [
            "Puente: iones; cable: electrones",
            "Puente: electrones; cable: iones",
            "Ambos: electrones"
          ],
          "explain": "Los iones mantienen la neutralidad en la disolución y los electrones circulan por el conductor externo.",
          "paper": "Cable: e⁻ del ánodo al cátodo. Puente: aniones al ánodo y cationes al cátodo.",
          "bridge": "Cable externo: electrones del ánodo al cátodo. Puente salino: aniones al ánodo y cationes al cátodo, nunca electrones.",
          "formula": "Pila galvánica: mayor potencial de reducción → cátodo (+), reducción; menor → ánodo (−), oxidación. Los e⁻ van por el cable del ánodo al cátodo."
        }
      ],
      "final": "Cable: e⁻ del ánodo al cátodo. Puente: aniones al ánodo y cationes al cátodo.",
      "check": "Resuélvelo sin mirar y explica por qué.",
      "support": "Q-CER-13",
      "variant": true
    }
  ],
  "prereqs": {
    "CERO": [],
    "BAS": [
      "Q-CER-01",
      "Q-CER-02",
      "Q-CER-03",
      "Q-CER-04",
      "Q-CER-06",
      "Q-CER-08",
      "Q-CER-09"
    ],
    "ACI": [
      "Q-CER-02",
      "Q-CER-03",
      "Q-CER-04",
      "Q-CER-05",
      "Q-CER-06",
      "Q-CER-07",
      "Q-CER-08",
      "Q-CER-09",
      "Q-CER-10",
      "Q-CER-11"
    ],
    "BASICO": [
      "Q-CER-07",
      "Q-CER-10",
      "Q-CER-11",
      "Q-CER-12"
    ],
    "PIL": [
      "Q-CER-01",
      "Q-CER-03",
      "Q-CER-04",
      "Q-CER-06",
      "Q-CER-07",
      "Q-CER-08",
      "Q-CER-10",
      "Q-CER-13",
      "Q-CER-14"
    ],
    "EVA": [
      "Q-CER-08",
      "Q-CER-10",
      "Q-CER-13",
      "Q-CER-14"
    ],
    "EST": [
      "Q-CER-02",
      "Q-CER-05",
      "Q-CER-06",
      "Q-CER-15",
      "Q-CER-16",
      "Q-CER-17"
    ],
    "ELE": [
      "Q-CER-03",
      "Q-CER-08",
      "Q-CER-10",
      "Q-CER-15",
      "Q-CER-18"
    ],
    "ORG": [
      "Q-CER-01",
      "Q-CER-02",
      "Q-CER-19",
      "Q-CER-20",
      "Q-CER-21",
      "Q-CER-23"
    ],
    "REA": [
      "Q-CER-19",
      "Q-CER-20",
      "Q-CER-21",
      "Q-CER-22"
    ],
    "SIM": [
      "Q-CER-01",
      "Q-CER-02",
      "Q-CER-03",
      "Q-CER-04",
      "Q-CER-05",
      "Q-CER-06",
      "Q-CER-07",
      "Q-CER-08",
      "Q-CER-09",
      "Q-CER-10",
      "Q-CER-11",
      "Q-CER-12",
      "Q-CER-13",
      "Q-CER-14",
      "Q-CER-15",
      "Q-CER-16",
      "Q-CER-17",
      "Q-CER-18",
      "Q-CER-19",
      "Q-CER-20",
      "Q-CER-21",
      "Q-CER-22",
      "Q-CER-23"
    ]
  },
  "routes": [
    {
      "id": "pila",
      "title": "Prioridad del alumno · pilas",
      "description": "De átomo y carga hasta la primera pila y potenciales. Recorre solo lo que todavía no comprendes.",
      "codes": [
        "Q-CER-01",
        "Q-CER-02",
        "Q-CER-03",
        "Q-CER-04",
        "Q-CER-06",
        "Q-CER-07",
        "Q-CER-08",
        "Q-CER-10",
        "Q-CER-13",
        "Q-CER-14",
        "Q-PIL-01",
        "Q-PIL-02",
        "Q-PIL-03",
        "Q-EVA-01",
        "Q-EVA-03"
      ]
    },
    {
      "id": "redox",
      "title": "Redox de principio a fin",
      "description": "Ajuste ordinario, números de oxidación, ion-electrón en ácido y básico.",
      "codes": [
        "Q-CER-01",
        "Q-CER-02",
        "Q-CER-03",
        "Q-CER-04",
        "Q-CER-05",
        "Q-CER-06",
        "Q-CER-07",
        "Q-CER-08",
        "Q-CER-09",
        "Q-CER-10",
        "Q-CER-11",
        "Q-CER-12",
        "Q-BAS-02",
        "Q-ACI-01",
        "Q-ACI-02",
        "Q-BASICO-01",
        "Q-BASICO-02"
      ]
    },
    {
      "id": "calculo",
      "title": "Cálculos y electrólisis",
      "description": "Desde gramos, moles y unidades hasta gases, rendimiento, carga y deposición.",
      "codes": [
        "Q-CER-02",
        "Q-CER-03",
        "Q-CER-05",
        "Q-CER-06",
        "Q-CER-08",
        "Q-CER-10",
        "Q-CER-15",
        "Q-CER-16",
        "Q-CER-17",
        "Q-CER-18",
        "Q-EST-03",
        "Q-EST-01",
        "Q-EST-02",
        "Q-ELE-02",
        "Q-ELE-01"
      ]
    },
    {
      "id": "organica",
      "title": "Orgánica desde cero",
      "description": "Carbonos, enlaces, lectura de nombres, isomerías y reacciones.",
      "codes": [
        "Q-CER-01",
        "Q-CER-02",
        "Q-CER-04",
        "Q-CER-19",
        "Q-CER-20",
        "Q-CER-21",
        "Q-CER-22",
        "Q-CER-23",
        "Q-ORG-01",
        "Q-ORG-04",
        "Q-ORG-02",
        "Q-ORG-03",
        "Q-REA-01",
        "Q-REA-02",
        "Q-REA-03",
        "Q-REA-04"
      ]
    },
    {
      "id": "fichas",
      "title": "Práctica de las fichas impresas",
      "description": "14 preguntas breves del cuaderno y los deberes, con su clave exacta.",
      "codes": [
        "Q-FIC-01",
        "Q-FIC-02",
        "Q-FIC-03",
        "Q-FIC-04",
        "Q-FIC-05",
        "Q-FIC-06",
        "Q-FIC-07",
        "Q-FIC-08",
        "Q-FIC-09",
        "Q-FIC-10",
        "Q-FIC-11",
        "Q-FIC-12",
        "Q-FIC-13",
        "Q-FIC-14"
      ]
    }
  ],
  "introductions": {
    "BAS": "No tienes que adivinar: leerás los números de una fórmula, harás una suma con signo y decidirás quién entrega o recibe electrones. El signo pequeño arriba es carga. El número de oxidación es una cuenta formal; no siempre es una carga real.",
    "ACI": "Vamos a partir la reacción en dos mitades. Deja los elementos centrales iguales primero; añade agua para igualar oxígeno, H⁺ para igualar hidrógeno y electrones para que la carga coincida. No cambies subíndices. Une las mitades solo al final.",
    "BASICO": "OH⁻ se lee ion hidróxido. Primero haz la misma receta del medio ácido; después pon OH⁻ a ambos lados, forma agua y tacha el agua que se repite. No es una nueva química: es conservar el balance.",
    "PIL": "Una pila tiene dos recipientes, dos electrodos, un cable para electrones y un puente para iones. Los valores que te dan se leen como números con signo: el mayor acepta electrones. El menor los cede. Calcularemos una resta.",
    "EVA": "El enunciado ya da voltios. Decide qué ion acepta electrones y qué metal los entrega; calcula E° con los dos valores de tabla originales. Si te piden recubrimiento, propones que el ion se convierte en metal y compruebas el signo.",
    "EST": "Los gramos no se comparan directamente con los coeficientes de la reacción. Convierte a moles (cantidad de partículas), usa una regla de tres y vuelve a gramos o litros. Escribe las unidades en cada línea.",
    "ELE": "Un amperio es un culombio de carga por segundo. El ejercicio pide cantidad o tiempo. Convierte unidades, usa Q=I×t, pasa carga a moles de electrones y relaciona con el metal. Los electrones de la semirreacción indican la proporción.",
    "ORG": "Un compuesto orgánico se representa como una cadena de carbonos. Cada carbono suele tener cuatro enlaces. Localiza primero el grupo que manda (OH, COOH, CHO, CO…), cuenta carbonos, numera y después nombra.",
    "REA": "No memorices dibujos completos: identifica el grupo que cambia, mira qué pierde o gana la molécula y conserva todos los demás carbonos. Escribe reactivos y productos y pon nombre al tipo de reacción."
  },
  "glossary": [
    [
      "Átomo",
      "Unidad de un elemento: protones, neutrones y electrones."
    ],
    [
      "Elemento",
      "Tipo de átomo definido por su número de protones."
    ],
    [
      "Molécula",
      "Grupo de átomos enlazados."
    ],
    [
      "Ion",
      "Átomo o grupo con carga neta."
    ],
    [
      "Catión / anión",
      "Ion positivo / ion negativo."
    ],
    [
      "Electrón (e⁻)",
      "Partícula de carga negativa."
    ],
    [
      "Subíndice",
      "Número pequeño abajo: cantidad de átomos o grupos."
    ],
    [
      "Coeficiente",
      "Número delante de fórmula: multiplica toda la fórmula."
    ],
    [
      "Superíndice",
      "Número y signo arriba: carga del ion."
    ],
    [
      "Reactivos / productos",
      "Antes / después de la flecha."
    ],
    [
      "Semirreacción",
      "Mitad de una reacción redox."
    ],
    [
      "Oxidación / reducción",
      "Pérdida / ganancia de electrones."
    ],
    [
      "Reductor / oxidante",
      "Dona / acepta electrones."
    ],
    [
      "N.º oxidación",
      "Asignación formal para contabilizar cambios de electrones."
    ],
    [
      "Electrodo",
      "Conductor donde tiene lugar una semirreacción."
    ],
    [
      "Ánodo / cátodo",
      "Oxidación / reducción; los signos dependen del tipo de celda."
    ],
    [
      "Puente salino",
      "Camino de iones para conservar electroneutralidad."
    ],
    [
      "Potencial E°",
      "Potencial estándar de reducción, voltios."
    ],
    [
      "fem",
      "Fuerza electromotriz: diferencia de potencial en circuito abierto ideal."
    ],
    [
      "Espontáneo",
      "Favorable termodinámicamente; no implica rapidez."
    ],
    [
      "MCM",
      "Mínimo común múltiplo, iguala electrones."
    ],
    [
      "Mol",
      "Cantidad de entidades: aproximadamente 6,022×10²³ por mol."
    ],
    [
      "Masa molar",
      "Gramos que corresponden a un mol (g/mol)."
    ],
    [
      "CN",
      "0 °C, 1 atm en la convención del examen; 22,4 L/mol ideal."
    ],
    [
      "F",
      "Constante de Faraday, aproximadamente 96485 C/mol e⁻."
    ],
    [
      "Grupo funcional",
      "Parte de una molécula que determina propiedades y reactividad."
    ],
    [
      "Isómeros",
      "Misma fórmula molecular, diferente estructura."
    ],
    [
      "Acuoso (aq)",
      "Disuelto en agua."
    ],
    [
      "H⁺ / OH⁻",
      "Ion hidrógeno (abreviado en agua) / ion hidróxido."
    ]
  ],
  "methods": {
    "CERO": {
      "title": "Leer el lenguaje químico",
      "intro": "Cuenta las letras y números sin cambiarlos. Distingue la posición de cada número: delante multiplica, abajo cuenta átomos, arriba informa de carga.",
      "model": "Q-CER-01",
      "variant": "Q-CER-02",
      "recipe": [
        "Identifica cada símbolo y su nombre.",
        "Lee el subíndice (si no hay, vale 1).",
        "Multiplica si hay coeficiente o paréntesis.",
        "Distingue cuenta de átomos y carga."
      ]
    },
    "BAS": {
      "title": "Reconocer quién se oxida",
      "intro": "No adivines por el nombre del compuesto. Calcula el número de oxidación (una cuenta formal), compara antes/después; subir equivale a perder electrones y bajar a ganarlos.",
      "model": "Q-BAS-01",
      "variant": "Q-BAS-02",
      "recipe": [
        "Localiza los elementos que cambian.",
        "Calcula números de oxidación antes y después; la suma da la carga.",
        "Si sube, oxidación; si baja, reducción.",
        "Escribe las semirreacciones y nombra los reactivos: reductor se oxida, oxidante se reduce."
      ]
    },
    "ACI": {
      "title": "Ajustar en medio ácido",
      "intro": "La materia y la carga no desaparecen. Ajusta dos mitades sin cambiar subíndices.",
      "model": "Q-ACI-01",
      "variant": "Q-ACI-03",
      "recipe": [
        "Escribe dos semirreacciones con los elementos que cambian.",
        "Ajusta los átomos distintos de H y O.",
        "Pon H₂O donde falte O y H⁺ donde falte H.",
        "Suma las cargas de cada lado y añade e⁻ al lado más positivo.",
        "Multiplica cada semirreacción completa para igualar e⁻; suma y cancela.",
        "Cuenta átomos y suma cargas a ambos lados."
      ]
    },
    "BASICO": {
      "title": "Ajustar en medio básico",
      "intro": "Comienza por la técnica en ácido; luego convierte H⁺ en agua con OH⁻.",
      "model": "Q-BASICO-01",
      "variant": "Q-BASICO-02",
      "recipe": [
        "Ajusta en ácido con agua, H⁺ y electrones.",
        "Añade a ambos lados tantos OH⁻ como H⁺ haya.",
        "Sustituye H⁺ + OH⁻ por H₂O.",
        "Cancela el agua que aparece a ambos lados.",
        "Si hay dos semirreacciones, iguala electrones y suma; comprueba carga y masa."
      ]
    },
    "PIL": {
      "title": "Construir una pila y calcular voltaje",
      "intro": "Los potenciales de la tabla son potenciales de reducción. El mayor se queda como reducción; el menor se invierte para oxidación.",
      "model": "Q-PIL-01",
      "variant": "Q-PIL-04",
      "recipe": [
        "Copia ambos pares y potenciales con sus signos.",
        "Mayor E°: cátodo (+); menor E°: ánodo (−).",
        "Escribe semirreacciones, iguala e⁻ y suma.",
        "Dibuja los electrodos y dos caminos: cable (e⁻) y puente (iones).",
        "E°pila = E°cátodo − E°ánodo, usando la tabla sin invertir signos ni multiplicar voltios.",
        "Escribe notación ánodo | solución || solución | cátodo."
      ]
    },
    "EVA": {
      "title": "Elegir pares y predecir recubrimientos",
      "intro": "Usa el método de la pila. Si el enunciado dice que se deposita un metal, el ion de ese metal debe reducirse.",
      "model": "Q-EVA-02",
      "variant": "Q-EVA-03",
      "recipe": [
        "Identifica la especie que debe reducirse o que se propone que se oxide.",
        "Escribe la reacción de reducción y la de oxidación.",
        "Resta potenciales de reducción originales; si E° > 0, favorable en condiciones estándar.",
        "Comprueba masa y carga; indica límites del modelo (cinética, agua, pasivación)."
      ]
    },
    "EST": {
      "title": "Convertir cantidades sin perder unidades",
      "intro": "Mol significa una cantidad de partículas. No uses gramos como coeficientes de reacción.",
      "model": "Q-EST-03",
      "variant": "Q-EST-04",
      "recipe": [
        "Copia y ajusta la reacción.",
        "Convierte el dato a moles: n=m/M.",
        "Usa el cociente de coeficientes: mol buscados/mol del dato.",
        "Aplica rendimiento o composición cuando proceda.",
        "Convierte a gramos (m=nM), litros en CN (n×22,4) o PV=nRT.",
        "Comprueba la unidad pedida y el orden de magnitud."
      ]
    },
    "ELE": {
      "title": "Electrólisis desde unidades eléctricas",
      "intro": "La corriente aporta carga. En el cátodo se produce reducción; en una celda electrolítica es negativo.",
      "model": "Q-ELE-02",
      "variant": "Q-ELE-03",
      "recipe": [
        "Escribe semirreacción del metal y número de e⁻.",
        "Si hay tiempo en horas/minutos, conviértelo a segundos.",
        "Q=I×t; luego mol e⁻=Q/F; relaciona e⁻ y metal con coeficientes.",
        "Si piden tiempo, recorre el camino inverso desde gramos: m/M, e⁻, Q, t=Q/I.",
        "Convierte unidades y distingue voltaje formal de voltaje aplicado."
      ]
    },
    "ORG": {
      "title": "Leer, dibujar y nombrar fórmulas",
      "intro": "Cada C suele formar cuatro enlaces. Lee el grupo funcional antes de numerar la cadena.",
      "model": "Q-ORG-04",
      "variant": "Q-ORG-02",
      "recipe": [
        "Señala el grupo funcional (COOH, CHO, CO, OH, O entre carbonos).",
        "Elige la cadena principal que contiene el grupo; cuenta y numera.",
        "Coloca ramas y posiciones; comprueba cuatro enlaces por C.",
        "Cuenta átomos para la fórmula molecular.",
        "Si dos compuestos tienen misma fórmula, compara cadena, posición y función."
      ]
    },
    "REA": {
      "title": "Reconocer el cambio orgánico",
      "intro": "Localiza lo que cambia y conserva los carbonos que el enunciado no modifica.",
      "model": "Q-REA-05",
      "variant": "Q-REA-01",
      "recipe": [
        "Dibuja el reactivo con el grupo funcional visible.",
        "Decide patrón: adición, eliminación, esterificación o reducción.",
        "Marca enlaces que se rompen y forman; conserva la cadena.",
        "Escribe producto(s) y reactivos secundarios si proceden.",
        "Comprueba átomos y condiciones; no presentes una reacción formal como una vía experimental."
      ]
    }
  }
};
