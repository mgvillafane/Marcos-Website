import React from 'react'
import berkeley from './src/public/logos/berkeley.svg'
import uba from './src/public/logos/uba.svg'
import kit from './src/public/logos/kit.svg'
import tuBerlin from './src/public/logos/tu-berlin.svg'
import tenaris from './src/public/logos/tenaris.webp'
import fzi from './src/public/logos/fzi.webp'
import dataEvo from './src/public/logos/dataevo.webp'
import p4d from './src/public/logos/p4d.webp'

// Width and height in em, balanced by eye; `text` is set beside a symbol that has no name in it.
const logos = {
  berkeley: { src: berkeley, size: [7.4, 2.5] },
  uba: { src: uba, size: [2.9, 2.9], text: ['Universidad de', 'Buenos Aires'] },
  kit: { src: kit, size: [5.4, 2.7] },
  tuBerlin: { src: tuBerlin, size: [6.6, 2.3] },
  tenaris: { src: tenaris, size: [6.6, 1.7] },
  fzi: { src: fzi, size: [1.7, 2.75] },
  dataEvo: { src: dataEvo, size: [2.1, 2.5] },
  p4d: { src: p4d, size: [4, 1.9] },
}

// A logo in one soft color that suits both themes: its shape is a mask over a flat fill.
export default function Logo({ name, label = '' }){
  const { src, size: [width, height], text } = logos[name]
  return (
    <span className="logo" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <i style={{ width: `${width}em`, height: `${height}em`, maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }} />
      {text && <b>{text[0]}<br />{text[1]}</b>}
    </span>
  )
}
