import fast from './15-11-25-2.jpg'
import slow from './15-11-25-1.jpg'

export function ExperimentPhotos(){
 return <section className="experimentPhotos" aria-label="FotografÃ­as aportadas para el experimento">
  <div className="plan"><div>Serie propuesta</div><strong>f/4 › 1/1000 s</strong><strong>f/11 › 1/30 s</strong></div>
  <div className="photoSpecs">Tomas disponibles · Canon EOS R6 Mark II · 75 mm · ISO 6400</div>
  <div className="photoPair">{[[fast,'f/4 · 1/100 s'],[slow,'f/16 · 1/15 s']].map(([src,label])=><figure key={label}><img src={src} alt={'Cartel de Aristóteles, '+label}/><span>{label}</span></figure>)}</div>
 </section>
}
