import cvPdf from "../../../../assets/portfolio-home/Jonathan_Aldair_Zapata_Ponciano_CV_Web.pdf";

export function MonolithCTA() {
  return (
    <section className="monolith-section monolith-reveal">
      <a
        className="monolith-cta"
        href={cvPdf}
        download="Jonathan_Aldair_Zapata_Ponciano_CV_Web.pdf"
      >
        <h3>Download CV</h3>

        <span>
          <strong aria-hidden="true"> ↓ </strong>
          Jonathan Zapata
          <strong aria-hidden="true"> ↓ </strong>
        </span>
      </a>
    </section>
  );
}
