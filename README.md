# La física detrás de la fotografía
## De la luz a la imagen digital

Presentación interactiva de Lucas Pérez para Física de 2.º de Bachillerato. Contiene 19 diapositivas. Las notas privadas proponen un recorrido oral de unos 11 minutos, con margen para repetir las demostraciones.

## Presentar sin conexión

Abre **dist/index.html** con doble clic en Chrome o Edge. Puedes copiar ese único archivo a un USB o a otro ordenador. Lleva incorporadas las fotografías ilustrativas, las fuentes, las fórmulas KaTeX, el código y los diagramas. Los enlaces de la bibliografía requieren conexión para visitar los documentos originales.

1. En un equipo con proyector, elige **Extender** las pantallas en Windows con Win + P.
2. Deja la ventana principal en el proyector. Abre **Notas privadas** en la barra superior y coloca esa segunda ventana en el portátil. Las notas se sincronizan y sus botones permiten dirigir la exposición.
3. Pulsa **F** para entrar en pantalla completa y **P** para ocultar la interfaz de navegación. Si compartes pantalla por videollamada, comparte la ventana principal.
4. Avanza o retrocede con las flechas, los botones inferiores o un gesto horizontal sobre el texto. Las flechas ajustan el valor cuando un deslizador tiene el foco. La tecla **I** abre el índice. **Esc** cierra el índice o recupera los controles. **Reiniciar** restaura el modelo de la diapositiva actual.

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
- **Galería de la Canon.** En 7.1, selecciona las aperturas A y B y carga fotografías reales JPEG, PNG o WebP. Si partes de RAW, exporta a tamaño original y aplica el mismo revelado. Activa la ampliación al 100 % y desplaza ambas vistas con X e Y. Para comparar píxeles, usa tomas con dimensiones idénticas y el navegador al 100 %. Las fotos y observaciones permanecen disponibles al cambiar de diapositiva durante la sesión. Al cerrar o recargar, tendrás que volver a introducirlas. Guarda por separado las observaciones que quieras conservar.

### Control numérico de la difracción

Con luz de 550 nm y un paso de píxel aproximado de 6 µm, el diámetro hasta el primer mínimo se obtiene con `2,44 × 0,550 µm × N`. Los valores redondeados son 2,42 µm a f/1,8, 5,37 µm a f/4, 10,74 µm a f/8, 21,47 µm a f/16 y 29,52 µm a f/22. Representan predicciones para una abertura circular ideal. La galería reserva las observaciones para las fotografías del experimento.

## Organización

`slides.ts` contiene textos, fórmulas, tiempos, notas y las seis referencias científicas enlazadas en la bibliografía. `main.tsx` controla la navegación y la ventana del presentador. `Camera.tsx` dibuja el despiece de portada. Las vistas interactivas están en `Optica.tsx`, `Sensor.tsx` y `Ruido.tsx`. Los modelos comprobables están separados en `optics.ts`, `sensorPhysics.ts` y `noisePhysics.ts`, con sus pruebas en los archivos `*.test.ts`.

## Primer commit y publicación en GitHub

Desde la raíz del proyecto, con un repositorio remoto vacío ya creado, sustituye la URL de ejemplo por la tuya:

```powershell
git add .
git commit -m "Añade la presentación interactiva sobre la física de la fotografía"
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

El repositorio guarda el código fuente, la fotografía de demostración y el archivo de bloqueo de dependencias. Las carpetas generadas `node_modules/` y `dist/` están excluidas mediante `.gitignore`.

