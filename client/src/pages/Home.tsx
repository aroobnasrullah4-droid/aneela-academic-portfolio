/**
 * Reference fidelity: this home page keeps the source's candid research biography with a wide
 * title block and light editorial spacing. The surrounding AcademicLayout handles the hero rail.
 */
import { ArrowUpRight, BookOpen, Check, GraduationCap, Play, Video } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Link } from "wouter";
import { AcademicLayout } from "@/components/AcademicLayout";
import { managedAsset } from "@/lib/managedAssets";

export default function Home() {
  const [videoUrl, setVideoUrl] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [videoError, setVideoError] = useState("");

  function getYouTubeEmbedUrl(url: string) {
    try {
      const parsed = new URL(url.trim());
      const host = parsed.hostname.replace("www.", "");
      let videoId = "";
      if (host === "youtu.be") videoId = parsed.pathname.slice(1).split("/")[0];
      if (host === "youtube.com" || host === "m.youtube.com") {
        videoId = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).at(-1) || "";
      }
      return /^[A-Za-z0-9_-]{6,}$/.test(videoId) ? `https://www.youtube-nocookie.com/embed/${videoId}` : "";
    } catch { return ""; }
  }

  function handleVideoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextEmbedUrl = getYouTubeEmbedUrl(videoUrl);
    if (!nextEmbedUrl) {
      setVideoError("Please paste a valid YouTube share, watch, short, or embed link.");
      return;
    }
    setEmbedUrl(nextEmbedUrl);
    setVideoError("");
  }

  return (
    <AcademicLayout>
      <section className="home-intro">
        <p className="eyebrow">Research · teaching · leadership</p>
        <h1>About me</h1>
        <p className="intro-statement">Physicist, computational scientist, and academic leader advancing intelligent methods for complex engineering, health, energy, and security systems.</p>
      </section>

      <div className="bio-copy">
        <p>I am a <strong>Dean (Research) and Full Professor</strong> at the Pakistan Institute of Engineering and Applied Sciences (PIEAS), Islamabad. My work brings together artificial intelligence, computational intelligence, mathematical modelling, and optimisation to address challenging real-world problems.</p>
        <p>My academic career has included appointments at PIEAS and the University of Glasgow, with research spanning piezoelectric transducers, nonlinear systems, renewable-energy forecasting, medical image analysis, secure computing, and intelligent decision support.</p>
        <p>Alongside research and teaching, I contribute to scholarly service as an editor and evaluator, and I have supervised doctoral researchers pursuing academic and professional careers around the world.</p>
      </div>

      <section className="story-section" aria-label="Research story">
        <div className="story-kicker"><span />Research journey</div>
        <div className="story-grid">
          <div>
            <h2>From scientific systems to intelligent solutions.</h2>
            <p>My work starts with complex physical and computational problems, then develops rigorous methods that can help researchers and practitioners make better, more dependable decisions.</p>
          </div>
          <ul className="research-principles">
            <li><Check size={17} />Mathematical models with practical relevance</li>
            <li><Check size={17} />Trustworthy and explainable computation</li>
            <li><Check size={17} />Research mentorship through collaboration</li>
          </ul>
        </div>
      </section>

      <section className="featured-video" id="featured-video" aria-labelledby="featured-video-heading">
        <div className="video-heading">
          <p className="eyebrow">In conversation</p>
          <h2 id="featured-video-heading">Featured video</h2>
          <p>Add a YouTube interview, lecture, research talk, or award feature directly from your own link.</p>
        </div>
        <div className="video-player">
          {embedUrl ? (
            <iframe src={embedUrl} title="Featured YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          ) : (
            <div className="video-placeholder">
              <span className="play-orb"><Play fill="currentColor" size={22} /></span>
              <p>Your YouTube video will appear here</p>
              <span>Paste a link below to preview it</span>
            </div>
          )}
        </div>
        <form className="video-link-form" onSubmit={handleVideoSubmit}>
          <label htmlFor="youtube-url"><Video size={17} />YouTube video link</label>
          <div><input id="youtube-url" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} placeholder="https://www.youtube.com/watch?v=..." inputMode="url" /><button type="submit">Add video</button></div>
          {videoError && <p className="video-error" role="alert">{videoError}</p>}
        </form>
      </section>

      <section className="research-briefings" aria-labelledby="briefings-heading">
        <div className="briefings-topline"><span>Latest insight</span><div /></div>
        <div className="research-briefings-grid">
          <article className="featured-briefing">
            <img src={managedAsset("/manus-storage/abstract-research-threads_f7cef748.png")} alt="Abstract artwork representing computational research threads" />
            <div className="featured-briefing-copy">
              <p className="eyebrow">Research briefing</p>
              <h2 id="briefings-heading">Building dependable intelligence for complex systems</h2>
              <p>Explore the research questions that connect computational intelligence, advanced modelling, and high-impact engineering applications.</p>
              <Link href="/projects" className="briefing-link">Explore research projects <ArrowUpRight size={16} /></Link>
            </div>
          </article>
          <aside className="popular-briefings" aria-label="Popular portfolio content">
            <p className="eyebrow">Explore more</p>
            <h3>Popular content</h3>
            <div className="popular-list">
              <Link href="/publications">Selected peer-reviewed publications <ArrowUpRight size={15} /></Link>
              <Link href="/projects">Computational systems and intelligent design <ArrowUpRight size={15} /></Link>
              <Link href="/teaching">Doctoral supervision and teaching <ArrowUpRight size={15} /></Link>
              <Link href="/cv">Curriculum vitae and academic record <ArrowUpRight size={15} /></Link>
              <a href="#featured-video">Featured video and research talks <ArrowUpRight size={15} /></a>
            </div>
          </aside>
        </div>
        <article className="seminar-briefing">
          <img src={managedAsset("/manus-storage/abstract-collaboration-study_f5f34582.png")} alt="Abstract artwork representing scholarly collaboration" />
          <div><p className="eyebrow">Research culture</p><h3>Inquiry, mentorship, and collaboration</h3><p>Research grows through thoughtful questions, careful methods, and the exchange of ideas across disciplines.</p></div>
        </article>
      </section>

      <section className="tamgha-feature" aria-label="Tamgha-e-Imtiaz recognition">
        <div className="tamgha-copy">
          <p className="eyebrow">National recognition</p>
          <h2>Tamgha-e-Imtiaz recipient</h2>
          <p>Honoured with the <em>Tamgha-e-Imtiaz</em> in recognition of distinguished service and contribution.</p>
        </div>
        <div className="medal-display"><img src={managedAsset("/manus-storage/tamgha-e-imtiaz-medal_3f0d9d5b.png")} alt="Tamgha-e-Imtiaz medal" /></div>
      </section>

      <section className="home-feature-grid" aria-label="Portfolio shortcuts">
        <Link href="/publications" className="home-feature">
          <BookOpen size={21} /><div><p>Selected research</p><h2>Publications</h2><span>Explore peer-reviewed work <ArrowUpRight size={15} /></span></div>
        </Link>
        <Link href="/teaching" className="home-feature">
          <GraduationCap size={22} /><div><p>Academic mentorship</p><h2>Teaching</h2><span>View supervision and teaching <ArrowUpRight size={15} /></span></div>
        </Link>
      </section>

      <section className="impact-panel" aria-label="Academic impact snapshot">
        <p className="eyebrow">Academic impact</p>
        <div className="impact-grid">
          <div><strong>25+</strong><span>years in academia</span></div>
          <div><strong>7</strong><span>PhD graduates supervised</span></div>
          <div><strong>3</strong><span>doctoral researchers in supervision</span></div>
          <div><strong>3</strong><span>editorial appointments</span></div>
        </div>
      </section>

      <div className="recognition-note">
        <span aria-hidden="true">◆</span>
        <p><strong>Research distinction:</strong> Recognised among the world's top 2% researchers in 2022 by Stanford University, alongside academic editorial and research-grant leadership.</p>
      </div>
    </AcademicLayout>
  );
}
