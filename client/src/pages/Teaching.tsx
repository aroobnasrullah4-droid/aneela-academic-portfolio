/**
 * Reference fidelity: teaching content follows a clear vertical scholarly list, using red
 * linked-style headings and muted institutional metadata.
 */
import { AcademicLayout } from "@/components/AcademicLayout";
import { teaching } from "@/data/portfolio";

export default function Teaching() {
  return (
    <AcademicLayout>
      <section className="page-heading">
        <p className="eyebrow">Teaching & supervision</p>
        <h1>Teaching</h1>
        <p className="lead">Teaching, doctoral supervision, and academic evaluation are grounded in a commitment to rigorous computational research and supportive scholarly mentorship.</p>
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
    </AcademicLayout>
  );
}
