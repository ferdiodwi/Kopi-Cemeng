import { eveningSteps } from "../content/site";

export function Crafted() {
  return (
    <div className="band ritual-band">
      <section className="section ritual" id="evening" aria-labelledby="evening-heading">
        <div className="section-heading-row">
          <div className="section-heading-copy"><p className="eyebrow">Malam di Kopi Cemeng</p><h2 id="evening-heading">Dari petang, sampai larut.</h2></div>
          <a className="text-link" href="#visit">Temukan angkringannya</a>
        </div>
        <div className="brew-steps" data-reveal>
          {eveningSteps.map((step) => <article className="brew-step" key={step.number}><span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}
        </div>
      </section>
    </div>
  );
}
