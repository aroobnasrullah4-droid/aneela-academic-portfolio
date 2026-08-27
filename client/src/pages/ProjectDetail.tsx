/**
 * Reference fidelity: a dedicated editorial research record with a strong science image,
 * restrained brick-red links, and modular fields that make future project updates obvious.
 */
import { ArrowLeft, ArrowUpRight, CheckCircle2, FolderOpen, Lightbulb, Workflow } from "lucide-react";
import { Link, useRoute } from "wouter";
import { AcademicLayout } from "@/components/AcademicLayout";
import { projects } from "@/data/portfolio";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const project = projects.find((item) => item.slug === params?.slug);

  if (!project) {
    return <AcademicLayout><section className="page-heading project-not-found"><p className="eyebrow">Research programme</p><h1>Project not found</h1><p className="lead">This project page is not available. Return to the complete research programme to select a project.</p><Link href="/projects" className="text-action"><ArrowLeft size={16} />Back to projects</Link></section></AcademicLayout>;
  }

  return (
    <AcademicLayout>
      <article className="project-detail">
        <Link href="/projects" className="detail-back"><ArrowLeft size={16} />All research projects</Link>
        <header className="project-detail-heading">
          <p className="eyebrow">Research project</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.body}</p>
        </header>

        <div className="project-detail-image"><img src={project.image} alt="" /></div>

        <section className="project-detail-intro">
          <div><p className="eyebrow">Project overview</p><h2>What this work explores</h2><p>{project.overview}</p></div>
          <aside className="project-detail-meta"><p><FolderOpen size={18} />Research record</p><span>Expand this page with a project abstract, collaborators, funding, and supporting media.</span></aside>
        </section>

        <section className="project-detail-columns">
          <div className="detail-section">
            <p className="eyebrow"><Lightbulb size={15} />Research focus</p>
            <ul className="detail-list">{project.focusAreas.map((item) => <li key={item}><CheckCircle2 size={17} />{item}</li>)}</ul>
          </div>
          <div className="detail-section">
            <p className="eyebrow"><Workflow size={15} />Approach</p>
            <ul className="detail-list">{project.methods.map((item) => <li key={item}><CheckCircle2 size={17} />{item}</li>)}</ul>
          </div>
        </section>

        <section className="project-contribution"><p className="eyebrow">Contribution</p><h2>Why it matters</h2><p>{project.contribution}</p></section>

        <section className="project-update-guide" aria-label="Project detail checklist">
          <div><p className="eyebrow">Make this page yours</p><h2>Add your project detail</h2><p>When you are ready, send these details and I can add them to this page in the same format.</p></div>
          <ul><li>Abstract and project objectives</li><li>Team members and collaborators</li><li>Funding, dates, and institutional partners</li><li>Publications, media, images, or a YouTube video</li></ul>
        </section>

        <div className="project-detail-actions"><Link href="/contact" className="primary-detail-action">Discuss this research <ArrowUpRight size={17} /></Link><Link href="/projects" className="secondary-detail-action">Explore all projects</Link></div>
      </article>
    </AcademicLayout>
  );
}
