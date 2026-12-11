import fast from './15-11-25-2.jpg'
import slow from './15-11-25-1.jpg'

export function ExperimentPhotos(){
 return <section className="experimentPhotos" aria-label="Fotografías aportadas para el experimento">
  <div className="photoSpecs"><span>Canon EOS R6 Mark II</span><span>EF 24–105 mm f/4L IS USM</span><span>ISO 100 · 24 mm · f/8 en ambas · aperturas distintas pendientes</span></div>
  <div className="photoPair">
   <figure aria-label="Fotografía del cartel de Aristóteles tomada a 1/1000 s"><img src={fast} alt="Detalle fotográfico del cartel de Aristóteles"/><span>1/1000 s</span></figure>
   <figure aria-label="Fotografía del cartel de Aristóteles tomada a 1/30 s"><img src={slow} alt="Detalle fotográfico del cartel de Aristóteles"/><span>1/30 s</span></figure>
  </div>
 </section>
}
