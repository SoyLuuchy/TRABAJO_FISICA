# La física detrás de la fotografía
## De la luz a la imagen digital

Presentación interactiva de Lucas Pérez para Física de 2.º de Bachillerato. Contiene 33 diapositivas: portada, 31 subapartados del documento y bibliografía. Las notas privadas incluyen el texto de apoyo para la exposición.

## Presentar sin conexión

Abre **dist/index.html** con doble clic en Chrome o Edge. Puedes copiar ese único archivo a un USB o a otro ordenador. Lleva incorporadas las fotografías ilustrativas, las fuentes, las fórmulas KaTeX, el código y los diagramas. Los enlaces de la bibliografía requieren conexión para visitar los documentos originales.

1. En un equipo con proyector, elige **Extender** las pantallas en Windows con Win + P.
2. Deja la ventana principal en el proyector. Abre **Notas privadas** en la barra superior y coloca esa segunda ventana en el portátil. Las notas se sincronizan y sus botones permiten dirigir la exposición.
3. Pulsa **F** para entrar en pantalla completa y **P** para ocultar la interfaz de navegación. Si compartes pantalla por videollamada, comparte la ventana principal.
4. Avanza o retrocede con las flechas, los botones inferiores o un gesto horizontal sobre el texto. Las flechas ajustan el valor cuando un deslizador tiene el foco. **Esc** recupera los controles. **Reiniciar** restaura el modelo de la diapositiva actual.

## Instalar y ejecutar

Usa Node.js 24 y npm. Desde la carpeta del proyecto, en PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre la dirección local indicada por Vite. La instalación inicial de las dependencias requiere Internet. Para verificar los modelos y generar el HTML portátil:

```powershell
npm.cmd test
npm.cmd run build
```

La compilación comprueba los tipos con TypeScript. Para servir el resultado por HTTP de forma local, ejecuta `npm.cmd run preview`.

## Modelos y experimentación

- **Óptica.** Lente delgada paraxial, exposición proporcional al tiempo y al área de la pupila, difracción de una pupila circular ideal y suma de intensidades para dos fuentes incoherentes. Los patrones realzan los anillos débiles para verlos en proyección. Los perfiles representan la intensidad calculada.
- **Sensor.** Modelo esquemático de fotodiodo de silicio a temperatura ambiente. El umbral energético describe la posibilidad de una transición. La eficiencia cuántica y el muestreo binomial describen cuántos electrones se recogen. La ganancia del circuito y el ADC son ilustrativos.
- **Imagen.** Una fotografía de Eileen Collins (NASA, distribuida como `astronaut` por scikit-image) sirve como referencia visual para exposición y Bayer. La demostración extrae un único canal RGGB por posición y reconstruye los restantes por interpolación bilineal en luz lineal. [Imagen de referencia y procedencia](https://scikit-image.org/docs/stable/api/skimage.data.html#skimage.data.astronaut).
- **Ruido.** La superficie y el histograma proceden de las mismas muestras de Poisson. La comparación conserva el brillo medio. La demostración ISO usa una exposición fija y una ganancia ideal. Sus constantes son didácticas.
- **Fotos aportadas.** Las diapositivas 7.1 y 7.2 muestran las dos tomas monocromas del experimento con sus datos EXIF: Canon EOS R6 Mark II, EF 24–105 mm f/4L IS USM, ISO 100, 24 mm, f/8 y 1/1000 s o 1/30 s. Como ambas son f/8, la serie con distintas aperturas sigue pendiente.
- **Experimento.** En 7.1 se presenta el montaje previsto y el diámetro teórico de Airy al variar la apertura. En 7.2 puedes cargar fotografías reales JPEG, PNG o WebP, elegir dos aperturas y comparar el detalle al 100 %. Los resultados experimentales siguen pendientes; no se generan mediciones automáticamente.

### Control numérico de la difracción

Con luz de 550 nm y un paso de píxel aproximado de 6 µm, el diámetro hasta el primer mínimo se obtiene con `2,44 × 0,550 µm × N`. Los valores redondeados son 2,42 µm a f/1,8, 5,37 µm a f/4, 10,74 µm a f/8, 21,47 µm a f/16 y 29,52 µm a f/22. Representan predicciones para una abertura circular ideal. Las fotos del experimento muestran dos tiempos de exposición distintos; ambas se tomaron a f/8, así que no permiten comparar el efecto de la difracción al variar el diafragma.

## Organización

`slides.ts` contiene los 31 subapartados, las fórmulas, las notas y las seis referencias de la bibliografía. `main.tsx` controla la navegación y la ventana del presentador. `Anatomy.tsx` y `LightPath.tsx` contienen los esquemas de cámara. `UserPhotos.tsx` presenta las fotos reales del experimento; `Ruido.tsx` las compara y permite inspeccionarlas con zoom. Las simulaciones de óptica, sensor y ruido están en `Optica.tsx`, `Sensor.tsx` y `Ruido.tsx`; sus modelos están separados en `optics.ts`, `sensorPhysics.ts` y `noisePhysics.ts`.

## Primer commit y publicación en GitHub

Desde la raíz del proyecto, con un repositorio remoto vacío ya creado, sustituye la URL de ejemplo por la tuya:

```powershell
git add .
git commit -m "Añade la presentación interactiva sobre la física de la fotografía"
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

El repositorio guarda el código fuente, la fotografía de demostración y el archivo de bloqueo de dependencias. Las carpetas generadas `node_modules/` y `dist/` están excluidas mediante `.gitignore`.
