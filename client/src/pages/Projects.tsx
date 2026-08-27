/**
 * Reference fidelity: projects remain simple editorial rows; restrained image blocks support
 * the research topics without overtaking the content column.
 */
import { ArrowUpRight } from "lucide-react";
import { AcademicLayout } from "@/components/AcademicLayout";
import { projects } from "@/data/portfolio";
import { Link } from "wouter";
import { managedAsset } from "@/lib/managedAssets";

export default function Projects() {
  return (
    <AcademicLayout>
      <section className="page-heading">
        <p className="eyebrow">Research programme</p>
        <h1>Projects</h1>
        <p className="lead">Current and continuing lines of enquiry connecting computational intelligence to physics, engineered systems, health, and security.</p>
      </section>
      <section className="research-spotlight" aria-labelledby="spotlight-title">
        <img src={managedAsset("/manus-storage/user-abstract-science-spotlight_97ba6ef1.png")} alt="Abstract science artwork representing intelligent systems research" />
        <div className="research-spotlight-overlay">
          <p className="eyebrow">Research spotlight</p>
          <h2 id="spotlight-title">Intelligent systems for high-impact challenges.</h2>
          <p>Bringing computational intelligence, mathematical modelling, and engineered sensing together to address complex problems in health, energy, security, and industry.</p>
          <a href="#project-list" className="spotlight-action">View current research <ArrowUpRight size={17} /></a>
        </div>
      </section>
      <div className="project-list" id="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img src={project.image} alt="" />
            <div>
              <h2>{project.title}</h2>
              <p>{project.body}</p>
              <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-actions"><Link href={`/projects/${project.slug}`} className="text-action">View project details <ArrowUpRight size={16} /></Link><Link href="/contact" className="project-contact-link">Discuss this research</Link></div>
            </div>
          </article>
        ))}
      </div>
    </AcademicLayout>
  );
}
