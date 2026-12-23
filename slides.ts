export type Slide={id:string;title:string;chapter:string;body:string;notes:string;formula?:string|null}
export const chapters=["Portada", "Introducción a la fotografía", "La óptica de una cámara fotográfica", "La naturaleza de la luz y los límites ópticos", "La física del sensor fotográfico", "De la luz a la imagen digital", "Los límites físicos de la fotografía digital", "Investigación experimental y conclusiones", "Bibliografía"] as const
export const slides:Slide[]=[
  {
    "id": "0",
    "title": "La física detrás de la fotografía",
    "chapter": "Portada",
    "body": "De la luz a la imagen digital",
    "notes": "Lucas Pérez · Física, 2.º de Bachillerato.",
    "formula": null
  },
  {
    "id": "1.1",
    "title": "Qué es la fotografía",
    "chapter": "Introducción a la fotografía",
    "body": "La fotografía es una técnica que permite capturar y conservar imágenes mediante la luz. Su nombre procede del griego y hace referencia a «escribir con luz». Aunque normalmente se relaciona con el arte y la creatividad, también tiene una gran base científica, ya que en su funcionamiento intervienen la óptica, la electricidad y la física cuántica.",
    "notes": "La fotografía es una técnica que permite capturar y conservar imágenes mediante la luz. Su nombre \nprocede del griego y hace referencia a «escribir con luz». Aunque normalmente se relaciona con el \narte y la creatividad, también tiene una gran base científica, ya que en su funcionamiento \nintervienen la óptica, la electricidad y la física cuántica.\n1.2. En la película, la luz provoca cambios químicos. En el sensor digital genera cargas que se convierten en datos.",
    "formula": null
  },
  {
    "id": "1.3",
    "title": "Partes físicas de una cámara fotográfica",
    "chapter": "Introducción a la fotografía",
    "body": "",
    "notes": "• Objetivo: conjunto de lentes que dirige la luz para formar una imagen sobre el sensor. \n• Diafragma: abertura de tamaño variable situada en el objetivo que controla la cantidad de \nluz que pasa por él. \n• Obturador: sistema mecánico o electrónico que controla el tiempo de exposición del \nsensor. \n• Montura: unión entre el objetivo y el cuerpo de la cámara. \n• Sensor CMOS: conjunto de elementos fotosensibles que convierte la luz en señales \neléctricas. \n• Procesador de imagen: componente electrónico que procesa los datos obtenidos por el \nsensor. \n• Sistema de estabilización: compensa determinados movimientos de la cámara \ndesplazando el sensor o algunas lentes. \n• Visor electrónico y pantalla: permiten visualizar la imagen captada por el sensor. \n• Batería: proporciona la energía eléctrica necesaria para el funcionamiento de la cámara.",
    "formula": null
  },
  {
    "id": "1.4",
    "title": "Recorrido de la luz hasta la formación de una imagen",
    "chapter": "Introducción a la fotografía",
    "body": "La luz procedente de la escena entra por el objetivo, atraviesa sus lentes y forma una imagen sobre el sensor. El diafragma y el obturador controlan cuánta luz recibe el sensor, que transforma esta información luminosa en una señal eléctrica y, posteriormente, en datos digitales.",
    "notes": "La luz procedente de la escena entra por el objetivo, atraviesa sus lentes y forma una imagen sobre \nel sensor. El diafragma y el obturador controlan cuánta luz recibe el sensor, que transforma esta \ninformación luminosa en una señal eléctrica y, posteriormente, en datos digitales.",
    "formula": null
  },
  {
    "id": "2.1",
    "title": "La refracción de la luz",
    "chapter": "La óptica de una cámara fotográfica",
    "body": "La refracción se produce cuando la luz pasa de un medio a otro, por ejemplo, del aire al vidrio. Al cambiar su velocidad, también puede cambiar su dirección. Gracias a este fenómeno, las lentes pueden desviar los rayos luminosos hacia el sensor. Lucas Pérez | 2 El índice de refracción indica cuánto disminuye la velocidad de la luz en un medio respecto al vacío: 𝑛= 𝑐 𝑣 La ley de Snell permite calcular el cambio de dirección: 𝑛1sin𝜃1=𝑛2sin𝜃2 Los ángulos se miden respecto a la perpendicular a la superficie que separa ambos medios.",
    "notes": "La refracción se produce cuando la luz pasa de un medio a otro, por ejemplo, del aire al vidrio. Al \ncambiar su velocidad, también puede cambiar su dirección. Gracias a este fenómeno, las lentes \npueden desviar los rayos luminosos hacia el sensor. \nEl índice de refracción indica cuánto disminuye la velocidad de la luz en un medio respecto al \nvacío: \n𝑛= 𝑐 𝑣 \nLa ley de Snell permite calcular el cambio de dirección: \n𝑛1sin𝜃1=𝑛2sin𝜃2 \nLos ángulos se miden respecto a la perpendicular a la superficie que separa ambos medios.",
    "formula": "n=\\frac{c}{v}\\qquad n_1\\sin\\theta_1=n_2\\sin\\theta_2"
  },
  {
    "id": "2.2",
    "title": "Funcionamiento de las lentes del objetivo",
    "chapter": "La óptica de una cámara fotográfica",
    "body": "Las lentes convergentes permiten acercar los rayos luminosos entre sí, mientras que las divergentes pueden separarlos. Un objetivo combina diferentes lentes para dirigir la luz y reducir defectos ópticos. Por ejemplo, la aberración cromática se produce porque los diferentes colores de la luz no se desvían exactamente de la misma manera, lo que puede generar bordes de color en la imagen.",
    "notes": "Las lentes convergentes permiten acercar los rayos luminosos entre sí, mientras que las \ndivergentes pueden separarlos. Un objetivo combina diferentes lentes para dirigir la luz y reducir \ndefectos ópticos. Por ejemplo, la aberración cromática se produce porque los diferentes colores de \nla luz no se desvían exactamente de la misma manera, lo que puede generar bordes de color en la \nimagen.",
    "formula": null
  },
  {
    "id": "2.3",
    "title": "Distancia focal y formación de la imagen",
    "chapter": "La óptica de una cámara fotográfica",
    "body": "La distancia focal está relacionada con el ángulo de visión del objetivo. Para un mismo tamaño de sensor, una distancia focal de 24 mm permite abarcar una zona más amplia de la escena que una de 200 mm. Mediante el modelo simplificado de una lente delgada podemos calcular dónde se forma la imagen: 1 𝑓= 1 𝑑𝑜 + 1 𝑑𝑖 𝑓 es la distancia focal, 𝑑𝑜 la distancia al objeto y 𝑑𝑖 la distancia a la imagen. Se toman positivas las distancias del objeto y de la imagen real. La imagen formada sobre el sensor es real e invertida. Al enfocar, la cámara modifica la posición de determinados grupos de lentes para situarla correctamente sobre el sensor.",
    "notes": "La distancia focal está relacionada con el ángulo de visión del objetivo. Para un mismo tamaño de \nsensor, una distancia focal de 24 mm permite abarcar una zona más amplia de la escena que una de \n200 mm. \nMediante el modelo simplificado de una lente delgada podemos calcular dónde se forma la imagen: \n1\n𝑓= 1 𝑑𝑜 + 1 𝑑𝑖  \n𝑓 es la distancia focal, 𝑑𝑜 la distancia al objeto y 𝑑𝑖 la distancia a la imagen. Se toman positivas las \ndistancias del objeto y de la imagen real. La imagen formada sobre el sensor es real e invertida. Al \nenfocar, la cámara modifica la posición de determinados grupos de lentes para situarla \ncorrectamente sobre el sensor.",
    "formula": "\\frac{1}{f}=\\frac{1}{d_o}+\\frac{1}{d_i}"
  },
  {
    "id": "2.4",
    "title": "El diafragma y la apertura",
    "chapter": "La óptica de una cámara fotográfica",
    "body": "El número f indica la relación entre la distancia focal del objetivo y el diámetro aparente de la abertura visto desde delante, denominado pupila de entrada: 𝑁= 𝑓 𝐷 Un número f pequeño indica una abertura relativamente grande. Como la superficie de una abertura circular es proporcional al cuadrado de su diámetro, para un mismo objetivo se obtiene: 𝐴∝ 1 𝑁2 Por ejemplo, al pasar de f/4 a f/8, el diámetro se reduce a la mitad y su superficie a una cuarta parte. Por ello, en condiciones ideales y con el mismo tiempo de exposición, el sensor recibe aproximadamente cuatro veces menos luz. Lucas Pérez | 3",
    "notes": "El número f indica la relación entre la distancia focal del objetivo y el diámetro aparente de la \nabertura visto desde delante, denominado pupila de entrada: \n𝑁= 𝑓 𝐷 \nUn número f pequeño indica una abertura relativamente grande. Como la superficie de una \nabertura circular es proporcional al cuadrado de su diámetro, para un mismo objetivo se obtiene: \n𝐴∝ 1 𝑁2 \nPor ejemplo, al pasar de f/4 a f/8, el diámetro se reduce a la mitad y su superficie a una cuarta \nparte. Por ello, en condiciones ideales y con el mismo tiempo de exposición, el sensor recibe \naproximadamente cuatro veces menos luz.",
    "formula": "N=\\frac{f}{D}\\qquad A\\propto\\frac{1}{N^2}"
  },
  {
    "id": "2.5",
    "title": "El obturador y el tiempo de exposición",
    "chapter": "La óptica de una cámara fotográfica",
    "body": "El obturador controla cuánto tiempo capta luz el sensor. Si duplicamos el tiempo y mantenemos constante la iluminación, recibimos el doble de energía por unidad de superficie. Esta magnitud se denomina exposición radiante: 𝐻=𝐼⋅𝑡 𝐼 es la irradiancia que llega al sensor, en W/m², y 𝑡 el tiempo de exposición, en segundos. Al relacionar el tiempo con la apertura, obtenemos, en condiciones ideales: 𝐻∝ 𝑡 𝑁2 Esto explica por qué f/4 a 1/250 s y f/8 a 1/60 s producen exposiciones similares, aunque puedan representar el movimiento y la profundidad de campo de forma diferente.",
    "notes": "El obturador controla cuánto tiempo capta luz el sensor. Si duplicamos el tiempo y mantenemos \nconstante la iluminación, recibimos el doble de energía por unidad de superficie. Esta magnitud se \ndenomina exposición radiante: \n𝐻=𝐼⋅𝑡 \n𝐼 es la irradiancia que llega al sensor, en W/m², y 𝑡 el tiempo de exposición, en segundos. Al \nrelacionar el tiempo con la apertura, obtenemos, en condiciones ideales: \n𝐻∝ 𝑡 𝑁2 \nEsto explica por qué f/4 a 1/250 s y f/8 a 1/60 s producen exposiciones similares, aunque puedan \nrepresentar el movimiento y la profundidad de campo de forma diferente.",
    "formula": "H=I\\,t\\qquad H\\propto\\frac{t}{N^2}"
  },
  {
    "id": "3.1",
    "title": "Dualidad onda-partícula de la luz",
    "chapter": "La naturaleza de la luz y los límites ópticos",
    "body": "La luz presenta propiedades de las ondas, como la interferencia y la difracción, pero también intercambia energía en cantidades discretas denominadas fotones. Ambas propiedades son necesarias para explicar la fotografía: el comportamiento ondulatorio permite comprender los límites del objetivo, mientras que los fotones permiten explicar cómo el sensor detecta la luz. En el vacío, la frecuencia (𝜈) y la longitud de onda (𝜆) están relacionadas mediante 𝑐=𝜆𝜈, donde 𝑐 es la velocidad de la luz.",
    "notes": "La luz presenta propiedades de las ondas, como la interferencia y la difracción, pero también \nintercambia energía en cantidades discretas denominadas fotones. Ambas propiedades son \nnecesarias para explicar la fotografía: el comportamiento ondulatorio permite comprender los \nlímites del objetivo, mientras que los fotones permiten explicar cómo el sensor detecta la luz. \nEn el vacío, la frecuencia (𝜈) y la longitud de onda (𝜆) están relacionadas mediante 𝑐=𝜆𝜈, donde 𝑐 \nes la velocidad de la luz.",
    "formula": "c=\\lambda\\nu"
  },
  {
    "id": "3.2",
    "title": "La difracción en aberturas circulares",
    "chapter": "La naturaleza de la luz y los límites ópticos",
    "body": "Cuando una onda atraviesa una abertura, se extiende más allá de lo que predice la óptica geométrica. Este fenómeno recibe el nombre de difracción. Cuanto menor es la abertura respecto a la longitud de onda, mayor es la extensión angular del patrón de difracción. En fotografía, al cerrar mucho el diafragma, la luz procedente de cada punto de la escena se distribuye sobre una superficie mayor del sensor. Por ello, los detalles pequeños pueden resultar más difíciles de distinguir.",
    "notes": "Cuando una onda atraviesa una abertura, se extiende más allá de lo que predice la óptica \ngeométrica. Este fenómeno recibe el nombre de difracción. Cuanto menor es la abertura respecto a \nla longitud de onda, mayor es la extensión angular del patrón de difracción. \nEn fotografía, al cerrar mucho el diafragma, la luz procedente de cada punto de la escena se \ndistribuye sobre una superficie mayor del sensor. Por ello, los detalles pequeños pueden resultar \nmás difíciles de distinguir.",
    "formula": null
  },
  {
    "id": "3.3",
    "title": "El disco de Airy",
    "chapter": "La naturaleza de la luz y los límites ópticos",
    "body": "Si fotografiamos un punto luminoso con un objetivo ideal, la difracción hace que no se forme un punto perfecto sobre el sensor, sino una pequeña zona luminosa rodeada de anillos menos intensos. La zona central, hasta el primer mínimo de intensidad, se denomina disco de Airy. Su diámetro en el plano focal se puede calcular aproximadamente mediante: 𝑑=2,44𝜆𝑁 𝑑 es el diámetro del disco, 𝜆 la longitud de onda y 𝑁 el número f. Esta expresión procede de un modelo ondulatorio de una abertura circular que utiliza funciones de Bessel, cuyo desarrollo no es necesario para comprender el resultado. La relación es directa: si duplicamos el número f, duplicamos el diámetro del disco de Airy. También es mayor para la luz roja que para la azul, porque la luz roja tiene una longitud de onda mayor. Lucas Pérez | 4",
    "notes": "Si fotografiamos un punto luminoso con un objetivo ideal, la difracción hace que no se forme un \npunto perfecto sobre el sensor, sino una pequeña zona luminosa rodeada de anillos menos \nintensos. La zona central, hasta el primer mínimo de intensidad, se denomina disco de Airy. \nSu diámetro en el plano focal se puede calcular aproximadamente mediante: \n𝑑=2,44𝜆𝑁 \n𝑑 es el diámetro del disco, 𝜆 la longitud de onda y 𝑁 el número f. Esta expresión procede de un \nmodelo ondulatorio de una abertura circular que utiliza funciones de Bessel, cuyo desarrollo no es \nnecesario para comprender el resultado. \nLa relación es directa: si duplicamos el número f, duplicamos el diámetro del disco de Airy. \nTambién es mayor para la luz roja que para la azul, porque la luz roja tiene una longitud de onda \nmayor.",
    "formula": "d=2{,}44\\,\\lambda N"
  },
  {
    "id": "3.4",
    "title": "El criterio de Rayleigh y el límite de resolución",
    "chapter": "La naturaleza de la luz y los límites ópticos",
    "body": "Si fotografiamos dos puntos luminosos muy próximos, sus patrones de difracción pueden superponerse hasta dificultar su diferenciación. El criterio de Rayleigh establece una referencia: dos puntos se consideran justo resolubles cuando el centro del patrón de uno coincide con el primer mínimo de intensidad del otro. La separación angular correspondiente, en radianes, es aproximadamente: 𝜃min=1,22𝜆 𝐷 𝐷 representa el diámetro de la abertura. Al reducirlo, aumenta la separación angular necesaria para distinguir ambos puntos según este criterio. Esto demuestra que existen límites de resolución incluso cuando se utiliza un objetivo ideal.",
    "notes": "Si fotografiamos dos puntos luminosos muy próximos, sus patrones de difracción pueden \nsuperponerse hasta dificultar su diferenciación. El criterio de Rayleigh establece una referencia: \ndos puntos se consideran justo resolubles cuando el centro del patrón de uno coincide con el \nprimer mínimo de intensidad del otro. \nLa separación angular correspondiente, en radianes, es aproximadamente: \n𝜃min=1,22𝜆 𝐷 \n𝐷 representa el diámetro de la abertura. Al reducirlo, aumenta la separación angular necesaria \npara distinguir ambos puntos según este criterio. Esto demuestra que existen límites de resolución \nincluso cuando se utiliza un objetivo ideal.",
    "formula": "\\theta_{\\min}=1{,}22\\frac{\\lambda}{D}"
  },
  {
    "id": "3.5",
    "title": "Aplicación matemática a mi cámara",
    "chapter": "La naturaleza de la luz y los límites ópticos",
    "body": "Mi Canon EOS R6 Mark II dispone de un sensor de aproximadamente 36 × 24 mm y una resolución de 6000 × 4000 píxeles. La separación aproximada entre los centros de dos píxeles se obtiene dividiendo la anchura del sensor entre el número de píxeles horizontales: 𝑝=36 mm 6000 =0,006 mm=6 μm Para una longitud de onda de 550 nm (luz verde), a f/8 obtenemos: 𝑑=2,44⋅550⋅10−9⋅8=10,74 μm Apertura Diámetro del disco de Airy Anchura en píxeles (𝑑/𝑝) f/1,8 2,42 µm 0,40 f/4 5,37 µm 0,89 f/8 10,74 µm 1,79 f/11 14,76 µm 2,46 f/16 21,47 µm 3,58 f/22 29,52 µm 4,92 A f/22, el diámetro del disco de Airy equivale a la anchura de unos cinco píxeles. Esto no significa que se pierdan cinco píxeles de resolución, sino que la luz se reparte sobre una región mayor y resulta más difícil distinguir detalles cercanos. Tampoco significa que f/1,8 sea siempre la mejor apertura, porque a aperturas grandes pueden predominar las aberraciones del objetivo. Por ello, muchos objetivos consiguen su mayor nitidez en aperturas intermedias.",
    "notes": "Mi Canon EOS R6 Mark II dispone de un sensor de aproximadamente 36 × 24 mm y una resolución \nde 6000 × 4000 píxeles. La separación aproximada entre los centros de dos píxeles se obtiene \ndividiendo la anchura del sensor entre el número de píxeles horizontales: \n𝑝=36 mm 6000 =0,006 mm=6 μm \nPara una longitud de onda de 550 nm (luz verde), a f/8 obtenemos: \n𝑑=2,44⋅550⋅10−9⋅8=10,74 μm \nApertura Diámetro del disco de Airy Anchura en píxeles (𝑑/𝑝) \nf/1,8 2,42 µm 0,40 \nf/4 5,37 µm 0,89 \nf/8 10,74 µm 1,79 \nf/11 14,76 µm 2,46 \nf/16 21,47 µm 3,58 \nf/22 29,52 µm 4,92 \nA f/22, el diámetro del disco de Airy equivale a la anchura de unos cinco píxeles. Esto no significa \nque se pierdan cinco píxeles de resolución, sino que la luz se reparte sobre una región mayor y \nresulta más difícil distinguir detalles cercanos. Tampoco significa que f/1,8 sea siempre la mejor \napertura, porque a aperturas grandes pueden predominar las aberraciones del objetivo. Por ello, \nmuchos objetivos consiguen su mayor nitidez en aperturas intermedias.",
    "formula": "p\\approx6\\,\\mu\\mathrm{m}\\qquad d_{\\mathrm{Airy}}(f/8,550\\,\\mathrm{nm})\\approx10{,}74\\,\\mu\\mathrm{m}"
  },
  {
    "id": "4.1",
    "title": "Estructura de un sensor CMOS",
    "chapter": "La física del sensor fotográfico",
    "body": "El sensor está formado por millones de elementos fotosensibles. Cada uno recoge información de una pequeña región de la imagen. Una microlente puede concentrar la luz hacia el fotodiodo, un filtro de color selecciona parte de la radiación y los circuitos electrónicos permiten leer la señal. El fotodiodo, fabricado principalmente con silicio, es el componente que convierte la luz en portadores de carga eléctrica. Lucas Pérez | 5",
    "notes": "El sensor está formado por millones de elementos fotosensibles. Cada uno recoge información de \nuna pequeña región de la imagen. Una microlente puede concentrar la luz hacia el fotodiodo, un \nfiltro de color selecciona parte de la radiación y los circuitos electrónicos permiten leer la señal. El \nfotodiodo, fabricado principalmente con silicio, es el componente que convierte la luz en \nportadores de carga eléctrica.",
    "formula": null
  },
  {
    "id": "4.2",
    "title": "La energía de los fotones",
    "chapter": "La física del sensor fotográfico",
    "body": "Cada fotón transporta una cantidad de energía que depende de su frecuencia. Según la ecuación de Planck: 𝐸 =ℎ𝜈=ℎ𝑐 𝜆 ℎ es la constante de Planck y 𝑐 la velocidad de la luz. Cuanto menor es la longitud de onda, mayor es la energía de cada fotón. Color Longitud de onda Energía aproximada Violeta 400 nm 3,10 eV Azul 450 nm 2,76 eV Verde 550 nm 2,25 eV Rojo 650 nm 1,91 eV El electronvoltio (eV) es una unidad de energía útil para estudiar procesos a escala atómica. Un fotón azul tiene más energía que uno rojo, aunque esto no significa necesariamente que el sensor detecte mejor la luz azul.",
    "notes": "Cada fotón transporta una cantidad de energía que depende de su frecuencia. Según la ecuación de \nPlanck: \n𝐸 =ℎ𝜈=ℎ𝑐 𝜆  \nℎ es la constante de Planck y 𝑐 la velocidad de la luz. Cuanto menor es la longitud de onda, mayor es \nla energía de cada fotón. \nColor Longitud de onda Energía aproximada \nVioleta 400 nm 3,10 eV \nAzul 450 nm 2,76 eV \nVerde 550 nm 2,25 eV \nRojo 650 nm 1,91 eV \nEl electronvoltio (eV) es una unidad de energía útil para estudiar procesos a escala atómica. Un \nfotón azul tiene más energía que uno rojo, aunque esto no significa necesariamente que el sensor \ndetecte mejor la luz azul.",
    "formula": "E=h\\nu=\\frac{hc}{\\lambda}"
  },
  {
    "id": "4.3",
    "title": "El silicio como semiconductor y sus bandas de energía",
    "chapter": "La física del sensor fotográfico",
    "body": "El silicio es un semiconductor. Esto significa que su capacidad para conducir electricidad depende de las condiciones en las que se encuentre. Para explicar este comportamiento podemos distinguir dos conjuntos de niveles de energía: • Banda de valencia: los electrones están relacionados con los enlaces del material. • Banda de conducción: los electrones pueden contribuir al transporte de carga eléctrica. Entre ambas existe una diferencia mínima de energía denominada banda prohibida (𝐸𝑔). En el silicio a temperatura ambiente es aproximadamente de 1,12 eV. Si un electrón recibe energía suficiente, puede pasar a la banda de conducción. En la banda de valencia queda un estado vacío, llamado hueco, que se comporta como un portador de carga positiva.",
    "notes": "El silicio es un semiconductor. Esto significa que su capacidad para conducir electricidad depende \nde las condiciones en las que se encuentre. Para explicar este comportamiento podemos distinguir \ndos conjuntos de niveles de energía: \n• Banda de valencia: los electrones están relacionados con los enlaces del material. \n• Banda de conducción: los electrones pueden contribuir al transporte de carga eléctrica. \nEntre ambas existe una diferencia mínima de energía denominada banda prohibida (𝐸𝑔). En el \nsilicio a temperatura ambiente es aproximadamente de 1,12 eV. Si un electrón recibe energía \nsuficiente, puede pasar a la banda de conducción. En la banda de valencia queda un estado vacío, \nllamado hueco, que se comporta como un portador de carga positiva.",
    "formula": "E_g\\approx1{,}12\\,\\mathrm{eV}"
  },
  {
    "id": "4.4",
    "title": "El efecto fotoeléctrico interno",
    "chapter": "La física del sensor fotográfico",
    "body": "Cuando un fotón es absorbido por el silicio, puede transferir energía a un electrón y generar un par electrón-hueco. A diferencia del efecto fotoeléctrico externo, el electrón no sale del material, sino que pasa a la banda de conducción. Para que esta transición sea energéticamente posible, la energía del fotón debe ser al menos igual a la banda prohibida: 𝐸fotón ≥𝐸𝑔 Utilizando la ecuación de Planck, podemos calcular el límite aproximado de longitud de onda del silicio: 𝜆max=ℎ𝑐 𝐸𝑔 ≈1107 nm Este valor se obtiene convirtiendo los 1,12 eV a julios. Como el límite supera las longitudes de onda de la luz visible, el silicio también puede detectar parte del infrarrojo cercano. Por ello, las cámaras Lucas Pérez | 6 convencionales incorporan filtros que reducen esta radiación para que los colores se parezcan más a los que percibimos. No todos los fotones por debajo de ese límite son absorbidos.",
    "notes": "Cuando un fotón es absorbido por el silicio, puede transferir energía a un electrón y generar un par \nelectrón-hueco. A diferencia del efecto fotoeléctrico externo, el electrón no sale del material, sino \nque pasa a la banda de conducción. \nPara que esta transición sea energéticamente posible, la energía del fotón debe ser al menos igual a \nla banda prohibida: \n𝐸fotón ≥𝐸𝑔 \nUtilizando la ecuación de Planck, podemos calcular el límite aproximado de longitud de onda del \nsilicio: \n𝜆max=ℎ𝑐 𝐸𝑔 ≈1107 nm \nEste valor se obtiene convirtiendo los 1,12 eV a julios. Como el límite supera las longitudes de onda \nde la luz visible, el silicio también puede detectar parte del infrarrojo cercano. Por ello, las cámaras \nconvencionales incorporan filtros que reducen esta radiación para que los colores se parezcan más \na los que percibimos. No todos los fotones por debajo de ese límite son absorbidos.",
    "formula": "\\lambda_{\\max}\\approx1107\\,\\mathrm{nm}"
  },
  {
    "id": "4.5",
    "title": "Los fotodiodos y el campo eléctrico en la unión PN",
    "chapter": "La física del sensor fotográfico",
    "body": "Una vez generado el par electrón-hueco, es necesario separar ambos portadores para poder recoger la carga. Para ello, el fotodiodo utiliza regiones de silicio modificadas mediante un proceso denominado dopaje, que consiste en introducir pequeñas cantidades de otros elementos para cambiar sus propiedades eléctricas. En la región de tipo N predominan los electrones móviles, mientras que en la región de tipo P predominan los huecos. Cuando ambas regiones se unen, parte de los electrones y huecos se recombinan cerca de la unión. Quedan cargas fijas que crean un campo eléctrico interno dirigido de N hacia P. Según la expresión del campo eléctrico estudiada en Bachillerato: 𝐹⃗ =𝑞𝐸⃗ El electrón, al tener carga negativa, experimenta una fuerza contraria al campo. El hueco, que se comporta como una carga positiva, experimenta una fuerza en el mismo sentido. De esta manera, ambos se separan y la cámara puede recoger los electrones generados durante la exposición.",
    "notes": "Una vez generado el par electrón-hueco, es necesario separar ambos portadores para poder \nrecoger la carga. Para ello, el fotodiodo utiliza regiones de silicio modificadas mediante un proceso \ndenominado dopaje, que consiste en introducir pequeñas cantidades de otros elementos para \ncambiar sus propiedades eléctricas. \nEn la región de tipo N predominan los electrones móviles, mientras que en la región de tipo P \npredominan los huecos. Cuando ambas regiones se unen, parte de los electrones y huecos se \nrecombinan cerca de la unión. Quedan cargas fijas que crean un campo eléctrico interno dirigido de \nN hacia P. \nSegún la expresión del campo eléctrico estudiada en Bachillerato: \n𝐹⃗ =𝑞𝐸⃗  \nEl electrón, al tener carga negativa, experimenta una fuerza contraria al campo. El hueco, que se \ncomporta como una carga positiva, experimenta una fuerza en el mismo sentido. De esta manera, \nambos se separan y la cámara puede recoger los electrones generados durante la exposición.",
    "formula": "\\vec F=q\\vec E"
  },
  {
    "id": "4.6",
    "title": "La eficiencia cuántica",
    "chapter": "La física del sensor fotográfico",
    "body": "No todos los fotones que llegan al sensor se aprovechan. Algunos se reflejan, otros no se absorben y parte de los portadores generados pueden recombinarse antes de recogerse. La eficiencia cuántica indica qué proporción de los fotones incidentes se transforma en electrones recogidos, de media: 𝜂=𝑁𝑒 𝑁𝛾 Por ejemplo, si llegan 10 000 fotones y la eficiencia cuántica es del 70 %, se recogerán de media 7000 electrones. Una mayor eficiencia permite aprovechar mejor la luz disponible, aunque su valor depende de la longitud de onda.",
    "notes": "No todos los fotones que llegan al sensor se aprovechan. Algunos se reflejan, otros no se absorben \ny parte de los portadores generados pueden recombinarse antes de recogerse. \nLa eficiencia cuántica indica qué proporción de los fotones incidentes se transforma en electrones \nrecogidos, de media: \n𝜂=𝑁𝑒\n𝑁𝛾\n \nPor ejemplo, si llegan 10 000 fotones y la eficiencia cuántica es del 70 %, se recogerán de media \n7000 electrones. Una mayor eficiencia permite aprovechar mejor la luz disponible, aunque su valor \ndepende de la longitud de onda.",
    "formula": "\\eta=\\frac{N_e}{N_\\gamma}"
  },
  {
    "id": "5.1",
    "title": "La matriz de Bayer y la captación del color",
    "chapter": "De la luz a la imagen digital",
    "body": "Un fotodiodo mide la señal producida por la luz, pero por sí solo no permite saber si esa señal procede de luz roja, verde o azul. Por ello, muchos sensores utilizan una matriz de Bayer, formada por un 50 % de filtros verdes, un 25 % de rojos y un 25 % de azules. Se utilizan más filtros verdes por la importancia de esta región del espectro en la percepción humana de la luminosidad y el detalle.",
    "notes": "Un fotodiodo mide la señal producida por la luz, pero por sí solo no permite saber si esa señal \nprocede de luz roja, verde o azul. Por ello, muchos sensores utilizan una matriz de Bayer, formada \npor un 50 % de filtros verdes, un 25 % de rojos y un 25 % de azules. Se utilizan más filtros verdes \npor la importancia de esta región del espectro en la percepción humana de la luminosidad y el \ndetalle.",
    "formula": null
  },
  {
    "id": "5.2",
    "title": "Transformación de la carga eléctrica en voltaje",
    "chapter": "De la luz a la imagen digital",
    "body": "La cantidad de electrones recogidos determina la carga eléctrica acumulada: |𝑄|=𝑁𝑒⋅𝑒 Lucas Pérez | 7 𝑒 es el valor absoluto de la carga del electrón. Para medir esta carga, el sensor utiliza un nodo de lectura con una determinada capacidad eléctrica 𝐶, que permite convertirla en una variación de voltaje: |𝛥𝑉|= |𝑄| 𝐶 De esta manera, una mayor cantidad de electrones produce una mayor variación de voltaje, dentro del intervalo de funcionamiento del circuito.",
    "notes": "La cantidad de electrones recogidos determina la carga eléctrica acumulada: \n|𝑄|=𝑁𝑒⋅𝑒 \n𝑒 es el valor absoluto de la carga del electrón. Para medir esta carga, el sensor utiliza un nodo de \nlectura con una determinada capacidad eléctrica 𝐶, que permite convertirla en una variación de \nvoltaje: \n|𝛥𝑉|= |𝑄| 𝐶  \nDe esta manera, una mayor cantidad de electrones produce una mayor variación de voltaje, dentro \ndel intervalo de funcionamiento del circuito.",
    "formula": "|Q|=N_e e\\qquad |\\Delta V|=\\frac{|Q|}{C}"
  },
  {
    "id": "5.3",
    "title": "Conversión analógica-digital",
    "chapter": "De la luz a la imagen digital",
    "body": "El voltaje puede variar de forma continua, pero la cámara necesita valores numéricos para almacenar la información. Un convertidor analógico-digital (ADC) asigna un número a cada intervalo de voltaje. Si utiliza 𝑏 bits, puede representar 2𝑏 valores distintos. Profundidad Valores posibles 8 bits 256 12 bits 4096 14 bits 16 384 16 bits 65 536 Una mayor profundidad de bits permite distinguir diferencias de voltaje más pequeñas, aunque no toda esa información es necesariamente útil si existe mucho ruido.",
    "notes": "El voltaje puede variar de forma continua, pero la cámara necesita valores numéricos para \nalmacenar la información. Un convertidor analógico-digital (ADC) asigna un número a cada \nintervalo de voltaje. Si utiliza 𝑏 bits, puede representar 2𝑏 valores distintos. \nProfundidad Valores posibles \n8 bits 256 \n12 bits 4096 \n14 bits 16 384 \n16 bits 65 536 \nUna mayor profundidad de bits permite distinguir diferencias de voltaje más pequeñas, aunque no \ntoda esa información es necesariamente útil si existe mucho ruido.",
    "formula": "L=2^b"
  },
  {
    "id": "5.4",
    "title": "Reconstrucción de la imagen",
    "chapter": "De la luz a la imagen digital",
    "body": "Cada elemento de una matriz de Bayer registra principalmente un color. Para obtener una imagen RGB completa, la cámara estima los otros dos colores utilizando la información de los elementos vecinos. Este proceso se denomina interpolación cromática o demosaicing. Los datos pueden almacenarse en un archivo RAW, antes de completar la reconstrucción y el procesamiento de la imagen, o procesarse para generar una fotografía en formatos como JPEG.",
    "notes": "Cada elemento de una matriz de Bayer registra principalmente un color. Para obtener una imagen \nRGB completa, la cámara estima los otros dos colores utilizando la información de los elementos \nvecinos. Este proceso se denomina interpolación cromática o demosaicing. \nLos datos pueden almacenarse en un archivo RAW, antes de completar la reconstrucción y el \nprocesamiento de la imagen, o procesarse para generar una fotografía en formatos como JPEG.",
    "formula": null
  },
  {
    "id": "6.1",
    "title": "La naturaleza estadística de los fotones",
    "chapter": "Los límites físicos de la fotografía digital",
    "body": "Aunque una superficie tenga una iluminación constante, los fotones no llegan al sensor de manera perfectamente uniforme. Por ejemplo, si esperamos que cada elemento detecte 100 fotones, uno podría detectar 96 y otro 104. Estas diferencias aleatorias producen pequeñas variaciones de luminosidad que no corresponden a detalles reales de la escena.",
    "notes": "Aunque una superficie tenga una iluminación constante, los fotones no llegan al sensor de manera \nperfectamente uniforme. Por ejemplo, si esperamos que cada elemento detecte 100 fotones, uno \npodría detectar 96 y otro 104. Estas diferencias aleatorias producen pequeñas variaciones de \nluminosidad que no corresponden a detalles reales de la escena.",
    "formula": null
  },
  {
    "id": "6.2",
    "title": "El ruido fotónico y la distribución de Poisson",
    "chapter": "Los límites físicos de la fotografía digital",
    "body": "El ruido fotónico es el resultado de esas fluctuaciones. Bajo determinadas condiciones, podemos describirlas mediante la distribución de Poisson, que permite estudiar la probabilidad de detectar un número concreto de fotones cuando conocemos el número medio esperado (𝜇). Una propiedad importante de esta distribución es que su varianza coincide con la media, por lo que su desviación típica, que indica el tamaño de las fluctuaciones habituales, es: 𝜎2 =𝜇 ⇒ 𝜎=√𝜇 Lucas Pérez | 8 Por ejemplo, si se recogen de media 100 electrones, el ruido fotónico será de unos 10 electrones; si se recogen 10 000, será de unos 100. Aunque el ruido absoluto aumenta, su importancia respecto a la señal disminuye.",
    "notes": "El ruido fotónico es el resultado de esas fluctuaciones. Bajo determinadas condiciones, podemos \ndescribirlas mediante la distribución de Poisson, que permite estudiar la probabilidad de detectar \nun número concreto de fotones cuando conocemos el número medio esperado (𝜇). \nUna propiedad importante de esta distribución es que su varianza coincide con la media, por lo que \nsu desviación típica, que indica el tamaño de las fluctuaciones habituales, es: \n𝜎2 =𝜇  ⇒  𝜎=√𝜇 \nPor ejemplo, si se recogen de media 100 electrones, el ruido fotónico será de unos 10 electrones; si \nse recogen 10 000, será de unos 100. Aunque el ruido absoluto aumenta, su importancia respecto a \nla señal disminuye.",
    "formula": "\\sigma^2=\\mu\\qquad \\sigma=\\sqrt{\\mu}"
  },
  {
    "id": "6.3",
    "title": "La relación señal-ruido",
    "chapter": "Los límites físicos de la fotografía digital",
    "body": "La relación señal-ruido (SNR) compara la señal útil con las fluctuaciones que la acompañan. Si únicamente tenemos en cuenta el ruido fotónico y 𝑁𝑒 es el número medio de electrones recogidos: SNR= 𝑁𝑒 √𝑁𝑒 =√𝑁𝑒 El ruido relativo es el inverso de esta relación: 𝑅=1/√𝑁𝑒. Electrones recogidos de media Ruido relativo SNR 25 20 % 5 100 10 % 10 400 5 % 20 2500 2 % 50 10 000 1 % 100 Esto explica por qué, para reducir el ruido relativo a la mitad, necesitamos recoger cuatro veces más electrones y no solamente el doble. Es un límite asociado a la naturaleza estadística de la luz, incluso si el sensor fuese ideal.",
    "notes": "La relación señal-ruido (SNR) compara la señal útil con las fluctuaciones que la acompañan. Si \núnicamente tenemos en cuenta el ruido fotónico y 𝑁𝑒 es el número medio de electrones recogidos: \nSNR= 𝑁𝑒\n√𝑁𝑒\n=√𝑁𝑒 \nEl ruido relativo es el inverso de esta relación: 𝑅=1/√𝑁𝑒. \nElectrones recogidos de media Ruido relativo SNR \n25 20 % 5 \n100 10 % 10 \n400 5 % 20 \n2500 2 % 50 \n10 000 1 % 100 \nEsto explica por qué, para reducir el ruido relativo a la mitad, necesitamos recoger cuatro veces \nmás electrones y no solamente el doble. Es un límite asociado a la naturaleza estadística de la luz, \nincluso si el sensor fuese ideal.",
    "formula": "\\mathrm{SNR}=\\sqrt{N_e}\\qquad R=\\frac{1}{\\sqrt{N_e}}"
  },
  {
    "id": "6.4",
    "title": "El funcionamiento físico del ISO",
    "chapter": "Los límites físicos de la fotografía digital",
    "body": "Aumentar el ISO no hace que lleguen más fotones al sensor. Principalmente modifica la amplificación y el tratamiento de la señal eléctrica. Podemos representar una amplificación sencilla mediante: 𝑉salida=𝐺⋅𝑉entrada 𝐺 es la ganancia. Si mantenemos la apertura, la velocidad de obturación y la iluminación, a ISO 100 y a ISO 6400 llega aproximadamente la misma cantidad de luz al sensor. La segunda imagen puede ser más luminosa debido a la amplificación, pero no contiene más fotones por ese motivo. Normalmente utilizamos un ISO alto cuando tenemos poca luz, por lo que el ruido fotónico resulta más visible. También existe ruido introducido por los circuitos y por la generación térmica de carga, de modo que la amplificación puede afectar de forma diferente al ruido final según el sensor.",
    "notes": "Aumentar el ISO no hace que lleguen más fotones al sensor. Principalmente modifica la \namplificación y el tratamiento de la señal eléctrica. Podemos representar una amplificación sencilla \nmediante: \n𝑉salida=𝐺⋅𝑉entrada \n𝐺 es la ganancia. Si mantenemos la apertura, la velocidad de obturación y la iluminación, a ISO 100 \ny a ISO 6400 llega aproximadamente la misma cantidad de luz al sensor. La segunda imagen puede \nser más luminosa debido a la amplificación, pero no contiene más fotones por ese motivo. \nNormalmente utilizamos un ISO alto cuando tenemos poca luz, por lo que el ruido fotónico resulta \nmás visible. También existe ruido introducido por los circuitos y por la generación térmica de \ncarga, de modo que la amplificación puede afectar de forma diferente al ruido final según el sensor.",
    "formula": "V_{\\mathrm{salida}}=G\\,V_{\\mathrm{entrada}}"
  },
  {
    "id": "6.5",
    "title": "La saturación del sensor y el rango dinámico",
    "chapter": "Los límites físicos de la fotografía digital",
    "body": "Un elemento fotosensible tiene una capacidad limitada para almacenar electrones. Cuando se llena, deja de distinguir aumentos de intensidad luminosa: se ha saturado. Por otro lado, una señal muy pequeña puede quedar oculta por el ruido. El rango dinámico indica la diferencia entre la señal máxima que puede registrarse y el nivel de ruido que se toma como referencia. Una aproximación en pasos de exposición es: 𝑅𝐷=log2( 𝑁sat 𝜎lectura ) Por ejemplo, si un sensor hipotético admite 60 000 electrones y presenta un ruido de lectura de 3 electrones, su rango dinámico según este modelo sería de aproximadamente 14,3 pasos. Cada paso Lucas Pérez | 9 corresponde a un factor de dos en la señal. Un mayor rango dinámico permite registrar más detalle tanto en las luces como en las sombras.",
    "notes": "Un elemento fotosensible tiene una capacidad limitada para almacenar electrones. Cuando se llena, \ndeja de distinguir aumentos de intensidad luminosa: se ha saturado. Por otro lado, una señal muy \npequeña puede quedar oculta por el ruido. \nEl rango dinámico indica la diferencia entre la señal máxima que puede registrarse y el nivel de \nruido que se toma como referencia. Una aproximación en pasos de exposición es: \n𝑅𝐷=log2( 𝑁sat 𝜎lectura ) \nPor ejemplo, si un sensor hipotético admite 60 000 electrones y presenta un ruido de lectura de 3 \nelectrones, su rango dinámico según este modelo sería de aproximadamente 14,3 pasos. Cada paso \ncorresponde a un factor de dos en la señal. Un mayor rango dinámico permite registrar más detalle \ntanto en las luces como en las sombras.",
    "formula": "RD=\\log_2\\!\\left(\\frac{N_{\\mathrm{sat}}}{\\sigma_{\\mathrm{lectura}}}\\right)"
  },
  {
    "id": "7.1",
    "title": "Experimento sobre la difracción y la nitidez",
    "chapter": "Investigación experimental y conclusiones",
    "body": "La serie propuesta compara f/4 a 1/1000 s con f/11 a 1/30 s. Con iluminación constante, la segunda exposición recibe 4,41 veces más luz. Para aislar la apertura hay que igualar la exposición y fijar el enfoque. Los JPEG disponibles son de otra serie, a 75 mm e ISO 6400. En cada JPEG convertido a gris se toman las medias máxima y mínima de ventanas de 25 × 25 píxeles centradas al 30 % de la altura, entre el 46 % y el 57 % del ancho, sobre la Ó. Son niveles de gris procesados, no intensidades lineales. El contraste global no mide directamente la resolución ni permite validar el diámetro de Airy.",
    "notes": "La serie propuesta compara f/4 a 1/1000 s con f/11 a 1/30 s. Con iluminación constante, la segunda exposición recibe 4,41 veces más luz. Para aislar la apertura hay que igualar la exposición y fijar el enfoque. Los JPEG disponibles son de otra serie, a 75 mm e ISO 6400. En cada JPEG convertido a gris se toman las medias máxima y mínima de ventanas de 25 × 25 píxeles centradas al 30 % de la altura, entre el 46 % y el 57 % del ancho, sobre la Ó. Son niveles de gris procesados, no intensidades lineales. El contraste global no mide directamente la resolución ni permite validar el diámetro de Airy.",
    "formula": null
  },
  {
    "id": "7.2",
    "title": "Comparación entre los resultados teóricos y experimentales",
    "chapter": "Investigación experimental y conclusiones",
    "body": "La serie propuesta compara f/4 a 1/1000 s con f/11 a 1/30 s. Con iluminación constante, la segunda exposición recibe 4,41 veces más luz. Para aislar la apertura hay que igualar la exposición y fijar el enfoque. Los JPEG disponibles son de otra serie, a 75 mm e ISO 6400. En cada JPEG convertido a gris se toman las medias máxima y mínima de ventanas de 25 × 25 píxeles centradas al 30 % de la altura, entre el 46 % y el 57 % del ancho, sobre la Ó. Son niveles de gris procesados, no intensidades lineales. El contraste global no mide directamente la resolución ni permite validar el diámetro de Airy.",
    "notes": "La serie propuesta compara f/4 a 1/1000 s con f/11 a 1/30 s. Con iluminación constante, la segunda exposición recibe 4,41 veces más luz. Para aislar la apertura hay que igualar la exposición y fijar el enfoque. Los JPEG disponibles son de otra serie, a 75 mm e ISO 6400. En cada JPEG convertido a gris se toman las medias máxima y mínima de ventanas de 25 × 25 píxeles centradas al 30 % de la altura, entre el 46 % y el 57 % del ancho, sobre la Ó. Son niveles de gris procesados, no intensidades lineales. El contraste global no mide directamente la resolución ni permite validar el diámetro de Airy.",
    "formula": "C=\\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}"
  },
  {
    "id": "7.3",
    "title": "Conclusiones",
    "chapter": "Investigación experimental y conclusiones",
    "body": "El funcionamiento de una cámara fotográfica reúne diferentes ramas de la física. La óptica geométrica explica cómo se forma una imagen; la óptica ondulatoria, por qué su resolución tiene límites; y la física cuántica y el campo eléctrico, cómo la luz se convierte en una señal eléctrica. Una de las principales razones por las que he elegido este tema es mi afición por la fotografía. Aunque conozco el funcionamiento práctico de una cámara, este estudio me permite comprender por qué cerrar demasiado el diafragma puede reducir la nitidez o por qué disponer de más luz mejora la relación señal-ruido. La calidad de una fotografía no depende únicamente de la tecnología, sino también de las propias leyes de la física.",
    "notes": "El funcionamiento de una cámara fotográfica reúne diferentes ramas de la física. La óptica \ngeométrica explica cómo se forma una imagen; la óptica ondulatoria, por qué su resolución tiene \nlímites; y la física cuántica y el campo eléctrico, cómo la luz se convierte en una señal eléctrica. \nUna de las principales razones por las que he elegido este tema es mi afición por la fotografía. \nAunque conozco el funcionamiento práctico de una cámara, este estudio me permite comprender \npor qué cerrar demasiado el diafragma puede reducir la nitidez o por qué disponer de más luz \nmejora la relación señal-ruido. La calidad de una fotografía no depende únicamente de la \ntecnología, sino también de las propias leyes de la física.",
    "formula": null
  },
  {
    "id": "8",
    "title": "Bibliografía",
    "chapter": "Bibliografía",
    "body": "",
    "notes": "Referencias bibliográficas del documento.",
    "formula": null
  }
]
export const sources=
[
  [
    "OpenStax",
    "University Physics, Volume 3 · Óptica y física moderna",
    "https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution"
  ],
  [
    "Edmund Optics",
    "The Airy Disk and Diffraction Limit",
    "https://www.edmundoptics.eu/knowledge-center/application-notes/imaging/limitations-on-resolution-and-contrast-the-airy-disk/"
  ],
  [
    "Hamamatsu Photonics",
    "Fotodiodos, eficiencia cuántica y sensores CMOS",
    "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/image_sensor_kmpd0002e.pdf"
  ],
  [
    "Florida State University",
    "CMOS Image Sensors",
    "https://micro.magnet.fsu.edu/primer/digitalimaging/cmosimagesensors.html"
  ],
  [
    "Canon",
    "EOS R6 Mark II · Especificaciones",
    "https://cam.start.canon/es/C012/manual/html/UG-10_Reference_0100.html"
  ],
  [
    "Electronics",
    "Photographic Noise Performance Measures Based on RAW Files Analysis of Consumer Cameras",
    "https://www.mdpi.com/2079-9292/8/11/1284"
  ]
] as const
