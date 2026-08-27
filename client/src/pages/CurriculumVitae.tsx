/**
 * Reference fidelity: this CV route foregrounds an embedded-like academic record alongside
 * a clear document download action rather than a decorative résumé dashboard.
 */
import { Download, FileText } from "lucide-react";
import { AcademicLayout } from "@/components/AcademicLayout";
import { academicPositions, cvDownloadUrl, degrees } from "@/data/portfolio";

export default function CurriculumVitae() {
  return (
    <AcademicLayout>
      <section className="page-heading cv-heading">
        <p className="eyebrow">Professional record</p>
        <h1>Curriculum Vitae</h1>
        <p className="lead">A concise overview of positions, degrees, editorships, grants, and selected scholarly contributions. The complete CV is available as a Word document.</p>
        <a href={cvDownloadUrl} download className="primary-download"><Download size={17} />Download full CV</a>
      </section>
      <div className="cv-sheet">
        <div className="cv-sheet-header">
          <FileText size={22} />
          <div><p>Curriculum Vitae</p><span>Academic appointment summary</span></div>
        </div>
        <section>
          <h2>Academic positions</h2>
          <div className="timeline">
            {academicPositions.map(([period, position]) => <div className="timeline-row" key={period}><span>{period}</span><p>{position}</p></div>)}
          </div>
        </section>
        <section>
          <h2>Degrees</h2>
          <ul className="degree-list">{degrees.map((degree) => <li key={degree}>{degree}</li>)}</ul>
        </section>
        <section className="cv-facts">
          <div><p className="fact-label">Editorial work</p><p>Associate Editor, <em>International Journal of Computer Mathematics</em>; Editor, <em>Neural Computing and Applications</em>; Guest Editor for <em>Micromachines</em> and <em>Frontiers in Energy Research</em>.</p></div>
          <div><p className="fact-label">Recognition</p><p>Named among the world's top 2% researchers in 2022 by Stanford University; recipient of the HEC Best Research Paper Award (2017).</p></div>
          <div><p className="fact-label">Research grants</p><p>Completed an HEC National Research Program for Universities grant on computational mechanisms for piezoelectric transducers, actuators, and sensors.</p></div>
        </section>
      </div>
    </AcademicLayout>
  );
}
