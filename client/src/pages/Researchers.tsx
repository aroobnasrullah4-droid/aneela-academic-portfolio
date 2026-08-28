/**
 * Reference fidelity: a clear editorial academic directory with restrained cards,
 * brick-red link accents, and no invented facts beyond records supplied in the CV.
 */
import { ArrowUpRight, GraduationCap, MapPin, Microscope, UserRoundCheck } from "lucide-react";
import { Link } from "wouter";
import { AcademicLayout } from "@/components/AcademicLayout";
import { doctoralResearchers } from "@/data/portfolio";

export default function Researchers() {
  const primaryResearchers = doctoralResearchers.filter((researcher) => researcher.supervision === "PhD researcher");
  const coSupervisedResearchers = doctoralResearchers.filter((researcher) => researcher.supervision === "Co-supervised PhD researcher");

  return (
    <AcademicLayout>
      <section className="page-heading researchers-heading">
        <p className="eyebrow">Research mentorship</p>
        <h1>PhD Researchers &amp; Alumni</h1>
        <p className="lead">A record of doctoral researchers named in the supplied CV, including their current academic or professional affiliation where that information was provided.</p>
      </section>

      <section className="researcher-impact-strip" aria-label="Doctoral supervision summary">
        <div><strong>8</strong><span>doctoral researchers listed</span></div>
        <div><strong>1</strong><span>co-supervised PhD researcher</span></div>
        <div><strong>3</strong><span>current PhD researchers at PIEAS</span></div>
      </section>

      <section className="researcher-note">
        <UserRoundCheck size={21} aria-hidden="true" />
        <p>Current roles and affiliations below are reproduced from the supplied CV. Where the CV does not specify a current position or thesis title, the page marks that information clearly so it can be added later.</p>
      </section>

      <section aria-labelledby="doctoral-alumni-heading">
        <div className="researcher-section-heading"><div><p className="eyebrow">Doctoral researchers</p><h2 id="doctoral-alumni-heading">PhD alumni and research directions</h2></div><span>{primaryResearchers.length} named researchers</span></div>
        <div className="researcher-grid">
          {primaryResearchers.map((researcher) => <ResearcherCard key={researcher.name} researcher={researcher} />)}
        </div>
      </section>

      <section className="co-supervised-section" aria-labelledby="co-supervised-heading">
        <div className="researcher-section-heading"><div><p className="eyebrow">Collaborative supervision</p><h2 id="co-supervised-heading">Co-supervised doctoral researcher</h2></div></div>
        <div className="researcher-grid">{coSupervisedResearchers.map((researcher) => <ResearcherCard key={researcher.name} researcher={researcher} />)}</div>
      </section>

      <section className="researcher-update-panel">
        <div><p className="eyebrow">Complete the research record</p><h2>Current doctoral researchers</h2><p>Three PhD researchers are currently under supervision at PIEAS. Their names, thesis titles, and project descriptions can be added when available.</p></div>
        <div className="researcher-update-list"><span>Thesis title and year</span><span>Current appointment or institution</span><span>Research summary and publications</span><span>Portrait, project image, or talk video</span></div>
      </section>

      <Link href="/teaching" className="researchers-return-link">Explore teaching and supervision <ArrowUpRight size={16} /></Link>
    </AcademicLayout>
  );
}

function ResearcherCard({ researcher }: { researcher: (typeof doctoralResearchers)[number] }) {
  return <article className="researcher-card"><div className="researcher-card-top"><span>{researcher.supervision}</span><GraduationCap size={20} aria-hidden="true" /></div><h3>{researcher.name}</h3><p className="researcher-role">{researcher.role}</p><p className="researcher-institution"><MapPin size={15} aria-hidden="true" />{researcher.institution}</p><div className="researcher-areas"><p><Microscope size={15} aria-hidden="true" />Research areas represented in publications</p><div>{researcher.researchAreas.map((area) => <span key={area}>{area}</span>)}</div></div></article>;
}
