/**
 * Reference fidelity: teaching content follows a clear vertical scholarly list, using red
 * linked-style headings and muted institutional metadata.
 */
import { AcademicLayout } from "@/components/AcademicLayout";
import { teaching } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function Teaching() {
  return (
    <AcademicLayout>
      <section className="page-heading">
        <p className="eyebrow">Teaching & supervision</p>
        <h1>Teaching</h1>
        <p className="lead">Teaching, doctoral supervision, and academic evaluation are grounded in a commitment to rigorous computational research and supportive scholarly mentorship.</p>
      </section>
      <section className="teaching-philosophy" aria-labelledby="teaching-philosophy-heading">
        <div className="philosophy-title"><p>Guiding principle</p><h2 id="teaching-philosophy-heading">Teaching &amp; supervision philosophy</h2></div>
        <div className="philosophy-content">
          <p>I see postgraduate teaching and laboratory supervision as a shared process of disciplined inquiry. Students should be supported to ask meaningful questions, test ideas carefully, communicate their reasoning, and develop the confidence to work independently.</p>
          <div className="philosophy-principles">
            <div><strong>Inquiry</strong><span>Start with clear research questions and intellectual curiosity.</span></div>
            <div><strong>Rigour</strong><span>Use careful methods, reproducible practice, and constructive feedback.</span></div>
            <div><strong>Mentorship</strong><span>Offer inclusive guidance that responds to each student’s stage of development.</span></div>
          </div>
        </div>
      </section>
      <div className="teaching-list">
        {teaching.map((entry) => (
          <article className="teaching-card" key={entry.heading}>
            <h2>{entry.heading}</h2>
            <p className="institution">{entry.institution}</p>
            <p>{entry.body}</p>
          </article>
        ))}
      </div>
      <Link href="/researchers" className="teaching-researchers-link">View PhD Researchers &amp; Alumni <ArrowUpRight size={16} /></Link>
    </AcademicLayout>
  );
}
