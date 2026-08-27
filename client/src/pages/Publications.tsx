/**
 * Reference fidelity: publication entries use small left thumbnails, brick-red linked titles,
 * and a generous scholarly reading measure in the central text column.
 */
import { ExternalLink, FileText } from "lucide-react";
import { AcademicLayout } from "@/components/AcademicLayout";
import { publications } from "@/data/portfolio";

export default function Publications() {
  return (
    <AcademicLayout>
      <section className="page-heading">
        <p className="eyebrow">Research archive</p>
        <h1>Publications</h1>
        <p className="lead">Selected peer-reviewed research publications in computational intelligence, secure AI, engineering optimisation, and applied machine learning.</p>
      </section>
      <div className="publication-list">
        {publications.map((publication, index) => (
          <article className="publication-card" key={publication.title}>
            <img src={publication.image} alt="" className="publication-image" />
            <div className="publication-detail">
              <p className="year-pill">{publication.year}</p>
              <h2>{publication.title}</h2>
              <p className="authors">{publication.authors}</p>
              <p className="venue">{publication.venue}</p>
              <div className="entry-actions">
                {publication.doi ? (
                  <a href={publication.doi} target="_blank" rel="noreferrer"><ExternalLink size={15} />View publication</a>
                ) : (
                  <a href={`https://scholar.google.com/scholar?q=${encodeURIComponent(publication.title)}`} target="_blank" rel="noreferrer"><ExternalLink size={15} />Find record</a>
                )}
                <a href={`https://scholar.google.com/scholar?q=${encodeURIComponent(publication.title)}`} target="_blank" rel="noreferrer"><FileText size={15} />Citations</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="closing-note">For a fuller publication list, please consult the downloadable curriculum vitae or contact the author for a current bibliography.</p>
    </AcademicLayout>
  );
}
