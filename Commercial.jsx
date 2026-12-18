import React, { useState } from 'react'
import { links } from './service'
import { Icon } from './Icons'

const campaigns = [
  ['biru', 'Iklan produk perawatan keluarga di sisi bus biru muda'],
  ['hijau', 'Desain kampanye berwarna hijau di badan bus'],
  ['putih', 'Iklan biru putih pada sisi bus di halte'],
]

export function Commercial() {
  const [active, setActive] = useState(0)
  return <section id="komersial">
    <div className="wrap showcase">
      <div>
        <span className="eyebrow" id="kerja-sama">Komersial</span>
        <h2>Bawa merek Anda berkeliling Jogja.</h2>
        <p>Pasang iklan di bus Trans Jogja yang melintasi kawasan kampus, pusat belanja, dan destinasi wisata. Ceritakan wilayah sasaran dan periode kampanye Anda kepada kami.</p>
        <a className="cta" href={links.office[2].href + '?subject=Proposal%20branding%20Trans%20Jogja'}>Minta proposal branding <Icon name="external" size={16} /></a>
      </div>
      <div>
        <div className="portfolio" aria-live="polite">
          {campaigns.map(([file, alt], i) => <img key={file} loading="lazy" src={'/media/' + file + '.webp'} alt={alt} aria-hidden={i !== active} />)}
        </div>
        <div className="samples">
          <strong>Contoh kampanye</strong>
          {campaigns.map(([file, alt], i) => <button key={file} aria-label={alt} aria-pressed={i === active} onClick={() => setActive(i)}>
            <img loading="lazy" src={'/media/' + file + '.webp'} alt="" />
          </button>)}
        </div>
      </div>
    </div>
  </section>
}
