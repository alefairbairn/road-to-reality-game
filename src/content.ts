import type { LevelCopy, LevelId } from "./types";

export const COPY: Record<LevelId, LevelCopy> = {
  plano: {
    kind: "math",
    title: "El plano que se deja tocar",
    blurb: "Mové un punto y medí el atajo hasta el centro.",
    goal: "Apoyá el punto sobre el círculo de distancia 5, sin pegarlo a un eje, y comprobá.",
    paragraphs: [
      "Un punto en el plano se nombra con dos números. El primero dice cuánto te corrés en horizontal: positivo a la derecha, negativo a la izquierda. El segundo dice cuánto subís o bajás.",
      "La distancia al centro es el atajo recto, no la suma de esos dos números. Con ellos se arma un triángulo rectángulo: los catetos son el corrimiento horizontal y el vertical, y el lado largo es la distancia. El círculo punteado junta todos los puntos que están a distancia 5.",
    ],
    greeting: "Hola, Alejandro. Estoy mirando el plano con vos. Preguntame por el punto, el círculo o la distancia.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué la distancia no es x más y?",
      "¿Qué marca el círculo punteado?",
    ],
    fallbackLead: "En esta estación el plano muestra el punto, el triángulo hasta el centro y el círculo punteado.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Tenés que dejar el punto sobre el círculo punteado. Ese círculo está a distancia 5 del centro. No lo dejes pegado a un eje: si x o y valen casi cero, no se ve el triángulo. Podés arrastrar el punto o usar los dos deslizadores.",
      },
      {
        id: "distancia",
        keywords: ["distancia", "por que no es x mas y", "no sumo", "atajo", "hipotenusa", "pitagoras"],
        answer:
          "La distancia es el tramo recto hasta el centro. Abajo del plano la cuenta dice √(x² + y²). Sumar x + y sería ir primero todo de costado y después todo para arriba: ese camino es más largo que la diagonal. El segmento grueso del dibujo es el atajo.",
      },
      {
        id: "circulo",
        keywords: ["circulo", "punteado", "radio", "distancia 5"],
        answer:
          "El círculo punteado es el conjunto de puntos que están a 5 del centro. No importa para qué lado: si la cuenta de abajo da cerca de 5, el punto está sobre esa línea. El ejercicio pide eso, y además que el punto no quede sobre un eje.",
      },
      {
        id: "coordenadas",
        keywords: ["coordenada", "negativ", "eje", "horizontal", "vertical", "que es x", "que es y"],
        answer:
          "El deslizador horizontal es x y el vertical es y. Si x es negativo, el punto se va a la izquierda del cruce. Si y es negativo, se va para abajo. Los ejes son esas dos rectas que se cruzan en el centro, donde x e y valen cero.",
      },
      {
        id: "cuadrados",
        keywords: ["cuadrado", "x2", "y2", "raiz", "cuenta de abajo", "por que al cuadrado"],
        answer:
          "Cada cateto se multiplica por sí mismo: x² e y². Esos dos números se suman y después se saca la raíz. Así el resultado vuelve a ser una longitud. En el recuadro de abajo ves las tres partes de esa cuenta actualizadas con el punto.",
      },
      {
        id: "ejemplo",
        keywords: ["3 y 4", "3, 4", "tres y cuatro", "ejemplo", "donde lo pongo"],
        answer:
          "Un lugar cómodo es x = 3 e y = 4. Esos dos deslizadores dejan la distancia en 5 justos, y el triángulo se ve bien. También sirven otros puntos del círculo, siempre que no estén pegados a un eje.",
      },
    ],
  },
  reloj: {
    kind: "physics",
    title: "El reloj que viaja",
    blurb: "Mirá un reloj de luz que se atrasa al moverse.",
    goal: "Subí la velocidad hasta que un tick del reloj viajero dure por lo menos el doble que el del quieto.",
    paragraphs: [
      "Imaginá un reloj hecho con un pulso de luz que rebota entre dos espejos. Si estás al lado, la luz sube y baja. Si el reloj pasa de largo, el rastro de esa misma luz es un zigzag: entre un rebote y el otro recorre más camino.",
      "La luz no va más rápido por eso. Tarda más en cerrar el tick, y el reloj viajero se atrasa comparado con el que queda quieto. El deslizador elige la velocidad como fracción de la velocidad de la luz. Es un modelo de taller: los contadores muestran la idea.",
    ],
    greeting: "Hola, Alejandro. Estoy con los dos relojes. Preguntame por los ticks, el zigzag o la velocidad.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué el reloj viajero se atrasa?",
      "¿La luz va más rápido si el reloj se mueve?",
    ],
    fallbackLead: "En esta estación hay un reloj quieto y el rastro del que viaja, cada uno con su contador de ticks.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo", "el doble"],
        answer:
          "Mové el deslizador de velocidad hasta que el número de al lado diga ×2,00 o más. Eso quiere decir que un tick del reloj viajero dura por lo menos el doble que un tick del quieto. Cuando llegues, tocá Comprobar. Los contadores de abajo te dejan ver cómo uno se adelanta.",
      },
      {
        id: "lento",
        keywords: ["se atrasa", "mas lento", "tarda mas", "zigzag", "camino mas largo", "por que tarda"],
        answer:
          "En el dibujo de la derecha la luz hace un zigzag. Ese camino, de un rebote al otro, es más largo que la subida y bajada del reloj quieto. Como la luz no acelera, tarda más en completar el tick. Por eso el contador viajero avanza más despacio.",
      },
      {
        id: "luz",
        keywords: ["velocidad de la luz", "va mas rapido", "la luz acelera", "misma luz", "no acelera"],
        answer:
          "No. En este modelo la luz va siempre igual de rápido, se mueva o no el reloj. Lo que cambia es el camino que ves desde afuera. El deslizador no acelera la luz: elige qué tan rápido viaja el reloj, en fracciones de esa velocidad.",
      },
      {
        id: "deslizador",
        keywords: ["deslizador", "fraccion", "que es c", "0,87", "velocidad del reloj"],
        answer:
          "El deslizador está medido en fracciones de la velocidad de la luz. 0,20 c quiere decir un 20% de esa velocidad. El × de al lado cuenta cuántas veces más tarda un tick viajero. Para el ejercicio necesitás llegar a ×2,00.",
      },
      {
        id: "ticks",
        keywords: ["tick", "contador", "rebote", "que cuenta"],
        answer:
          "Un tick es un ida y vuelta de la luz entre los dos espejos. El número grande de cada lado cuenta cuántos ticks se completaron desde que entraste. Si subís la velocidad, el de la derecha crece más despacio que el de la izquierda.",
      },
      {
        id: "quieto",
        keywords: ["velocidad cero", "si no se mueve", "reloj quieto", "al lado del reloj"],
        answer:
          "Si dejás la velocidad en cero, el rastro de la derecha queda vertical, igual que el reloj de al lado. Los dos contadores avanzan juntos. El atraso aparece cuando el reloj se mueve y el camino se abre en zigzag.",
      },
    ],
  },
  balanza: {
    kind: "math",
    title: "La balanza de la ecuación",
    blurb: "Encontrá el número que equilibra los dos lados.",
    goal: "Mové x hasta que los dos platillos marquen lo mismo.",
    paragraphs: [
      "Una ecuación dice que dos lados valen lo mismo. Acá el lado izquierdo es 2x + 1 y el derecho es 9. La x es el número que todavía no conocés.",
      "Si el izquierdo pesa más, la barra se inclina para ese lado. Si pesa menos, se va para el otro. El equilibrio aparece cuando los dos números coinciden. Mové x y mirá los platillos.",
    ],
    greeting: "Hola, Alejandro. Estoy mirando la balanza. Preguntame por la x o por los platillos.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Cómo despejo la x?",
      "¿Qué quiere decir que la barra quede derecha?",
    ],
    fallbackLead: "En esta estación la balanza compara 2x + 1, a la izquierda, con 9, a la derecha.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Mové el deslizador de x hasta que los dos platillos muestren el mismo número y la barra quede horizontal. El izquierdo calcula 2x + 1. El derecho está fijo en 9. Cuando coinciden, tocá Comprobar.",
      },
      {
        id: "despejar",
        keywords: ["despejo", "como despejo", "resolver", "pasos", "algebra", "sacar la x"],
        answer:
          "Podés pensarlo en dos pasos, iguales de los dos lados. Si restás 1, a la izquierda queda 2x y a la derecha queda 8. Si después partís por 2, x queda en 4. La balanza te deja probar ese valor: con x = 4 los platillos dicen 9 y 9.",
      },
      {
        id: "derecha",
        keywords: ["barra quede derecha", "equilibrio", "platillos", "se inclina", "mismo numero"],
        answer:
          "La barra derecha significa que los dos lados pesan igual. En la pantalla, cada platillo muestra su número. Si la izquierda es más grande, ese lado baja. Si es más chica, baja la derecha. El cruce del medio es el apoyo.",
      },
      {
        id: "incognita",
        keywords: ["que es x", "incognita", "el deslizador", "valor de x"],
        answer:
          "La x es el hueco de la ecuación, el número que estás buscando. El deslizador la prueba de a un décimo. Cada vez que la movés, el platillo izquierdo recalcula 2 por ese número, más 1.",
      },
      {
        id: "dos lados",
        keywords: ["los dos lados", "por que los dos", "restar de un solo", "truco"],
        answer:
          "Si cambiás un solo lado, la igualdad se rompe. Por eso, en la cuenta de cabeza, lo que le hacés a uno se lo hacés al otro. La balanza de la pantalla no resta sola: te muestra el resultado de la x que elegiste.",
      },
    ],
  },
  puertas: {
    kind: "physics",
    title: "Dos puertas y un patrón",
    blurb: "Soltá partículas y compará los dos gráficos.",
    goal: "Juntá impactos en los dos modos y marcá en cuál aparecen las franjas.",
    paragraphs: [
      "Una partícula muy chica va hacia una pared con dos puertas abiertas y después pega en una pantalla. Si no mirás por cuál puerta pasó, muchos impactos juntos arman franjas: bandas con golpes y bandas casi vacías.",
      "Si en cambio detectás la puerta, cada partícula queda asociada a una sola y las franjas se desarman: quedan dos montones. Este dibujo no calcula un laboratorio. Reparte los golpes con una regla simple para que veas la diferencia.",
    ],
    greeting: "Hola, Alejandro. Estoy con las dos puertas. Preguntame por las franjas o por el modo de mirar.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Qué son las franjas?",
      "¿Por qué mirar cambia el gráfico?",
    ],
    fallbackLead: "En esta estación hay una pared con dos puertas y dos gráficos de impactos: sin mirar y mirando.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Elegí un modo, tocá Soltar un puñado y repetí hasta tener unos 60 impactos en cada gráfico. Después mirá cuál tiene rayas de lleno y vacío, y marcalo en los botones de abajo. Con eso ya podés comprobar.",
      },
      {
        id: "franjas",
        keywords: ["franjas", "rayas", "bandas", "zonas vacias", "patron"],
        answer:
          "Las franjas son esas subidas y bajadas del gráfico: lugares con muchos golpes y lugares casi sin nada. En la pantalla se arman en el modo Sin mirar. El modo Mirando, en cambio, junta dos montones, uno frente a cada puerta.",
      },
      {
        id: "mirar",
        keywords: ["por que mirar", "cambia el grafico", "detector", "which", "cual puerta", "mirando"],
        answer:
          "Mirar, en este modelo, quiere decir anotar por cuál puerta pasó cada partícula. Esa nota alcanza para que el golpe quede en uno de los dos montones. Sin esa nota, los impactos se reparten en franjas. Los dos gráficos quedan guardados para que los compares.",
      },
      {
        id: "modelo",
        keywords: ["laboratorio", "de verdad", "modelo", "regla simple", "es real"],
        answer:
          "No es una medición de laboratorio. Cada puñado se reparte con una regla de taller: una hace franjas y la otra hace dos grupos. Sirve para ver la idea en la pantalla, no para predecir un experimento con números finos.",
      },
      {
        id: "puertas",
        keywords: ["dos puertas", "la pared", "los puntitos", "impactos", "pantalla"],
        answer:
          "Arriba hay una pared con dos huecos y, debajo, una pantalla donde caen los puntitos del último puñado. Esos mismos golpes alimentan el gráfico del modo que tengas elegido. El otro gráfico no se borra.",
      },
    ],
  },
  pendiente: {
    kind: "math",
    title: "La pendiente que cambia",
    blurb: "Buscá el lugar donde la curva se aplana.",
    goal: "Recorré la curva hasta encontrar donde la pendiente vale cero.",
    paragraphs: [
      "La pendiente cuenta cuánto sube o baja la curva cuando das un pasito a la derecha. En una recta, ese número no cambia. En esta curva, sí.",
      "Si la pendiente es negativa, la curva baja hacia la derecha. Si es positiva, sube. Donde vale cero, el trazo se aplana: es el fondo de esta curva. Arrastrá el punto o usá el deslizador.",
    ],
    greeting: "Hola, Alejandro. Estoy sobre la curva. Preguntame por la pendiente o por el punto plano.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Qué significa una pendiente negativa?",
      "¿Dónde la pendiente vale cero?",
    ],
    fallbackLead: "En esta estación hay una curva, un punto que se mueve y la recta que la toca justo ahí.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Mové el punto por la curva, arrastrándolo o con el deslizador, hasta que el número de la pendiente quede en cero. Ahí la recta que toca la curva queda horizontal y el punto está en el fondo. Después comprobá.",
      },
      {
        id: "negativa",
        keywords: ["negativ", "baja", "menor que cero", "signo"],
        answer:
          "Una pendiente negativa quiere decir que, si avanzás a la derecha, la curva baja. En el dibujo la recta que acompaña al punto se inclina para abajo. Del otro lado del fondo, la pendiente pasa a positiva y la curva sube.",
      },
      {
        id: "cero",
        keywords: ["vale cero", "se aplana", "el fondo", "horizontal", "minimo"],
        answer:
          "En cero, un pasito a la derecha no sube ni baja: la curva está en el fondo. La recta del dibujo se pone horizontal. En esta estación hay un solo lugar así. El número grande de abajo te avisa cuando llegás.",
      },
      {
        id: "recta",
        keywords: ["recta", "tangente", "toca la curva", "diferencia con una recta"],
        answer:
          "La recta del dibujo toca la curva solo en el punto elegido y sigue su inclinación de ese lugar. En una recta de verdad la pendiente sería la misma en todos lados. Acá cambia mientras movés el punto: por eso el número de abajo no se queda quieto.",
      },
      {
        id: "paso",
        keywords: ["pasito", "cuanto sube", "como se calcula", "definicion"],
        answer:
          "Pensá un pasito chico hacia la derecha. La pendiente es cuánto cambia la altura en ese pasito, partida por el largo del pasito. Si la altura no cambia, da cero. La pantalla ya hace esa cuenta por vos en el punto que elegiste.",
      },
    ],
  },
  cohetes: {
    kind: "physics",
    title: "Dos cohetes y un tope",
    blurb: "Sumá dos velocidades grandes sin pasar la luz.",
    goal: "Poné las dos velocidades en 0,80 c o más y fijate que la suma con tope no llega a la luz.",
    paragraphs: [
      "Si una nave va rápido y desde ella lanzás otra hacia adelante, la velocidad que ve alguien quieto no es una suma común. Con velocidades chicas, la diferencia casi no se nota. Cerca de la luz, se nota un montón.",
      "Hay un tope: la luz. La suma que respeta ese tope siempre queda por debajo, aunque sumar los dos números a mano se pase. Las dos barras comparan esas cuentas. Las velocidades van en la misma dirección y se miden como fracción de la luz.",
    ],
    greeting: "Hola, Alejandro. Estoy comparando las dos sumas. Preguntame por el tope o por las barras.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué no se suman como siempre?",
      "¿Qué marca la línea de la luz?",
    ],
    fallbackLead: "En esta estación dos barras comparan la suma común con la suma que no pasa la luz.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Subí los dos deslizadores hasta 0,80 c o más. La barra de la suma común se pasa de la línea de la luz. La otra, la del tope, se acerca pero se queda antes. Cuando veas eso, comprobá.",
      },
      {
        id: "suma",
        keywords: ["no se suman", "suma comun", "como siempre", "formula", "1 + v"],
        answer:
          "La suma común es v + w y puede pasar de 1. La otra es (v + w) / (1 + v·w), con las dos velocidades en fracciones de la luz. El denominador es mayor que 1 cuando las dos avanzan, así que el resultado queda más chico. La fórmula está escrita debajo de las barras.",
      },
      {
        id: "tope",
        keywords: ["linea de la luz", "el tope", "no llega", "pasar la luz", "1 c"],
        answer:
          "La línea marcada como luz es la velocidad 1 c. Nada de este modelo la cruza en la barra de abajo. Aunque pongas las dos naves en 0,90 c, la suma con tope sigue del lado de acá de esa línea. La barra de arriba, la común, sí puede cruzarla: esa cuenta no respeta el tope.",
      },
      {
        id: "bajas",
        keywords: ["velocidades chicas", "casi no se nota", "lento", "poca diferencia"],
        answer:
          "Con los deslizadores bajos, las dos barras quedan parecidas. Probá 0,10 c y 0,10 c: la diferencia es chiquita. El tope se vuelve imposible de ignorar cuando las dos velocidades son una fracción grande de la luz. Por eso el ejercicio te manda cerca de 0,80 c.",
      },
      {
        id: "direccion",
        keywords: ["misma direccion", "hacia adelante", "en contra", "que es c"],
        answer:
          "Las dos naves apuntan para el mismo lado: una se mueve respecto del piso y la otra se lanza hacia adelante desde la primera. La letra c es la velocidad de la luz. 0,80 c quiere decir ocho décimos de esa velocidad.",
      },
    ],
  },
  giro: {
    kind: "math",
    title: "Girar al multiplicar por i",
    blurb: "Un cuarto de vuelta, y otro, hasta el −1.",
    goal: "Multiplicá por i hasta llevar la flecha del 1 al −1.",
    paragraphs: [
      "Un número complejo se puede dibujar como una flecha en un plano. La parte real va en horizontal y la parte imaginaria, en vertical. El número 1 es una flecha de largo 1 hacia la derecha.",
      "Multiplicar por i gira esa flecha un cuarto de vuelta hacia la izquierda, sin cambiarle el largo. Dos cuartos de vuelta llevan el 1 hasta el −1. Por eso, en este plano, i por i da −1.",
    ],
    greeting: "Hola, Alejandro. Estoy mirando la flecha. Preguntame por la i o por el giro.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué i por i da −1?",
      "¿El largo de la flecha cambia?",
    ],
    fallbackLead: "En esta estación una flecha del plano complejo gira cada vez que multiplicás por i.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Tocá el botón × i hasta que la flecha apunte a la izquierda, al −1. Son dos cuartos de vuelta desde el 1. El texto de abajo va armando la cuenta. Si te pasás, podés seguir girando o volver a empezar.",
      },
      {
        id: "menosuno",
        keywords: ["i por i", "da -1", "da −1", "dos cuartos", "media vuelta", "por que menos"],
        answer:
          "Cada × i gira un cuarto de vuelta a la izquierda. La primera vez, el 1 pasa a i, para arriba. La segunda, i pasa a −1, a la izquierda. Es media vuelta en total. En el plano de la pantalla se ve el recorrido: por eso i × i = −1, sin cambiar el largo.",
      },
      {
        id: "largo",
        keywords: ["largo de la flecha", "cambia el largo", "misma longitud", "modulo"],
        answer:
          "No cambia. La flecha sigue midiendo 1. Multiplicar por i, en este dibujo, es solo un giro. Los cuatro puntos marcados —1, i, −1 y −i— están a la misma distancia del centro.",
      },
      {
        id: "plano",
        keywords: ["parte real", "imaginaria", "el plano", "que es i", "numero complejo"],
        answer:
          "El eje horizontal es la parte real y el vertical, la imaginaria. i es la flecha de largo 1 que apunta para arriba: cero en lo real y 1 en lo imaginario. −i apunta para abajo. El botón no cambia de plano: gira dentro de este.",
      },
      {
        id: "vuelta",
        keywords: ["cuarto de vuelta", "sentido", "izquierda", "cuatro veces"],
        answer:
          "El sentido es hacia la izquierda, el contrario de las agujas de un reloj. Cuatro toques te devuelven al 1, porque cuatro cuartos hacen una vuelta entera. Para el ejercicio alcanzan dos, los que caen en −1.",
      },
    ],
  },
  chance: {
    kind: "physics",
    title: "La flecha y la chance",
    blurb: "Convertí el largo de una flecha en probabilidad.",
    goal: "Dejá las dos chances cerca de la mitad y medí por lo menos 10 veces ahí.",
    paragraphs: [
      "Antes de medir, este modelo guarda cada resultado posible como una flecha. El largo de la flecha no es la chance. La chance es ese largo elevado al cuadrado. Las dos chances de la pantalla siempre suman 100%.",
      "Cuando medís, sale un solo resultado, al azar, respetando esas chances. El recuento de varias mediciones se acerca a los cuadrados, aunque con pocas puede quedar desparejo. Hay dos caminos, A y B.",
    ],
    greeting: "Hola, Alejandro. Estoy con las flechas de amplitud. Preguntame por la chance o por medir.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué la chance es el largo al cuadrado?",
      "¿Por qué el recuento puede quedar desparejo?",
    ],
    fallbackLead: "En esta estación se ven dos flechas, sus chances y el botón Medir una vez.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Mové la mezcla hasta que las dos chances queden cerca del 50%. Recién ahí, tocá Medir una vez unas 10 veces. El aviso de abajo cuenta solo las mediciones hechas en esa zona pareja. Después comprobá.",
      },
      {
        id: "cuadrado",
        keywords: ["al cuadrado", "largo al cuadrado", "por que no es el largo", "amplitud"],
        answer:
          "La flecha de arriba es la amplitud. Su largo puede ser, por ejemplo, 0,71. La chance es 0,71 por 0,71, o sea cerca de 50%. Por eso la barra de abajo no copia a la de arriba: es más corta, porque es el cuadrado. Las dos chances, A y B, cierran en 100%.",
      },
      {
        id: "medir",
        keywords: ["medir", "un solo resultado", "colapsa", "al azar", "sale a o b"],
        answer:
          "Cada toque en Medir una vez elige un solo camino, A o B. No salen los dos juntos. La elección es al azar, con la chance que marca la pantalla en ese momento. El camino elegido se ilumina y suma uno a su recuento.",
      },
      {
        id: "desparejo",
        keywords: ["desparejo", "no da 50", "pocas mediciones", "recuento", "no coincide"],
        answer:
          "Con 10 mediciones, 7 y 3 puede pasar aunque las chances sean parejas. El azar de una tanda corta no calca el porcentaje. Si reiniciás el recuento y medís muchas más, los números se acercan a las dos barras de chance. El ejercicio no te pide que el recuento quede perfecto.",
      },
      {
        id: "mitad",
        keywords: ["cerca de la mitad", "50", "parejas", "45"],
        answer:
          "La zona que cuenta para el ejercicio es cuando las dos chances están entre 45% y 55%. En el deslizador, eso queda cerca de la mitad del recorrido. Si medís muy corrido hacia un camino, esas veces no suman al 10 que pide la consigna.",
      },
    ],
  },
  area: {
    kind: "math",
    title: "El área hecha de rectángulos",
    blurb: "Rellená la superficie de abajo de la curva.",
    goal: "Subí el control hasta 6 rectángulos o más y mirá cómo se achica la diferencia.",
    paragraphs: [
      "El área bajo la curva se puede aproximar con rectángulos. Cada uno toma un pedacito del ancho y una altura. Con pocos, la escalera deja huecos grandes. Con más, copia mejor la forma.",
      "La altura de cada rectángulo sale del medio de su intervalo. Al lado ves la estimación, el área fina de esta curva y la diferencia. El área fina ya está calculada para comparar: no hace falta sacarla a mano.",
    ],
    greeting: "Hola, Alejandro. Estoy contando rectángulos. Preguntame por el área o por la diferencia.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué más rectángulos se acercan?",
      "¿De dónde sale la altura de cada uno?",
    ],
    fallbackLead: "En esta estación unos rectángulos cubren el área bajo la curva, con tres números al lado.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Subí el deslizador hasta 6 rectángulos o más. Vas a ver que la diferencia entre la estimación y el área fina se achica. No hace falta llegar al 12. Cuando estés en 6 o más, comprobá.",
      },
      {
        id: "acercan",
        keywords: ["mas rectangulos", "se acercan", "se achica", "huecos", "escalera"],
        answer:
          "Cada rectángulo nuevo parte el ancho en un pedazo más chico. La escalera sigue a la curva de más cerca y sobra menos hueco entre el techo de los rectángulos y la línea. Por eso el número de la diferencia baja cuando subís el control.",
      },
      {
        id: "altura",
        keywords: ["altura", "del medio", "intervalo", "punto medio", "de donde sale"],
        answer:
          "El ancho se parte en partes iguales. En cada parte, el rectángulo usa la altura de la curva en el medio, no en la punta. Es una elección de este taller, simple de dibujar. Con esa altura se calcula el área del rectángulo: base por altura.",
      },
      {
        id: "fina",
        keywords: ["area fina", "diferencia", "estimacion", "los tres numeros"],
        answer:
          "La estimación es la suma de las áreas de los rectángulos que ves. El área fina es la superficie exacta bajo esta curva, calculada de antemano. La diferencia es qué tanto se apartan. Cuando los rectángulos son muchos, esa diferencia queda chiquita.",
      },
      {
        id: "uno",
        keywords: ["un solo rectangulo", "con uno", "por que arranca mal"],
        answer:
          "Con un solo rectángulo, la altura es la del medio de toda la curva, que es el punto más alto. El rectángulo se pasa bastante de la superficie real y la diferencia se ve grande. Por eso la estación arranca ahí: para que el cambio se note al agregar más.",
      },
    ],
  },
  color: {
    kind: "physics",
    title: "El color que alcanza",
    blurb: "Probá qué colores logran soltar electrones.",
    goal: "Mostrá que un color anterior al azul, aunque brille mucho, no arranca electrones, y que un azul o violeta sí.",
    paragraphs: [
      "En este metal de juguete, la luz solo suelta electrones si el color pasa un umbral. Hacia el violeta, la luz oscila más rápido. Hacia el rojo, más lento. El brillo no cambia ese dato: solo cambia cuántos electrones salen cuando el color ya alcanza.",
      "Por eso una lámpara roja, aunque la pongas al máximo, no arranca nada. Una azul o violeta sí, incluso más baja. Los nombres de color y el umbral son de este taller, no un dato de un metal de laboratorio.",
    ],
    greeting: "Hola, Alejandro. Estoy con la lámpara. Preguntame por el color, el brillo o los electrones.",
    suggested: [
      "¿Qué tengo que hacer acá?",
      "¿Por qué el rojo a full no alcanza?",
      "¿Qué cambia el brillo?",
    ],
    fallbackLead: "En esta estación hay una lámpara, un color, un brillo y una placa que suelta electrones o no.",
    intents: [
      {
        id: "hacer",
        keywords: ["que tengo que hacer", "que hago", "que hay que hacer", "como completo", "la consigna", "objetivo"],
        answer:
          "Hacé las dos pruebas que marca la lista. Primero un color anterior al azul —rojo, naranja, amarillo o verde— con el brillo en 70% o más: no tiene que salir ningún electrón. Después pasá a azul o violeta y dejá que salgan algunos. Cuando las dos frases queden marcadas, comprobá.",
      },
      {
        id: "rojo",
        keywords: ["rojo a full", "no alcanza", "color calido", "mucha luz", "umbral"],
        answer:
          "En este metal de juguete el umbral está entre el verde y el azul. El rojo oscila más lento que ese umbral. Subir el brillo manda más luz del mismo color, pero no la hace pasar al otro lado. Por eso la placa sigue quieta y la primera frase de la lista se marca.",
      },
      {
        id: "brillo",
        keywords: ["que cambia el brillo", "intensidad", "cuantos electrones", "bajar la luz"],
        answer:
          "El brillo cambia la cantidad, no el permiso. Con azul o violeta, más brillo suelta más electrones: los puntitos de la placa se multiplican. Con rojo, más brillo sigue soltando cero. Si bajás un azul casi a cero, también se apagan, porque no queda luz.",
      },
      {
        id: "oscila",
        keywords: ["oscila", "mas rapido", "frecuencia", "violeta", "verde"],
        answer:
          "Acá el color está ordenado por qué tan rápido oscila la luz: el rojo, más lento, y el violeta, más rápido. El verde de este taller todavía queda debajo del umbral. El azul ya lo pasa. No son longitudes de un laboratorio: son los nombres del deslizador.",
      },
      {
        id: "lista",
        keywords: ["la lista", "las dos pruebas", "checklist", "frases"],
        answer:
          "Las dos frases de abajo de la lámpara se marcan solas cuando la pantalla vio ese caso. No se borran si después movés los deslizadores. Sirven de ayuda memoria para no tener las dos pruebas en la cabeza al mismo tiempo.",
      },
    ],
  },
};
