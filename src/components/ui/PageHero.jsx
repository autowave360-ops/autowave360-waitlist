import Eyebrow from './Eyebrow'
import './PageHero.css'

/** Dark opening band for inner pages. The transparent header floats over it. */
export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="container page-hero__content">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="page-hero__title">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
      </div>
    </section>
  )
}
