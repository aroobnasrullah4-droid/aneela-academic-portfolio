/**
 * Reference fidelity: fixed pale masthead, illustrated banner, overlapping profile rail,
 * and a spare academic text field. Avoid decorative patterns outside the reference system.
 */
import { Download, FileText, GraduationCap, Linkedin, Mail, Menu, Search, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { type ReactNode, useState } from "react";
import { cvDownloadUrl, profile } from "@/data/portfolio";
import { managedAsset } from "@/lib/managedAssets";

type NavItem = { label: string; href: string };

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Publications", href: "/publications" },
  { label: "Projects", href: "/projects" },
  { label: "Teaching", href: "/teaching" },
  { label: "Researchers", href: "/researchers" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];

function isActive(location: string, href: string) {
  return href === "/" ? location === "/" : location.startsWith(href);
}

export function AcademicLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <div className="academic-site">
      <header className="masthead">
        <div className="masthead-inner">
          <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
            <img src={managedAsset("/manus-storage/academic-overlap-mark_cd8d6fec.png")} alt="" className="wordmark-mark" />
            <span>Aneela Zameer Jaafery</span>
          </Link>
          <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={24} /> : <Menu size={25} />}
          </button>
          <nav className={`primary-nav ${open ? "is-open" : ""}`} aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={isActive(location, item.href) ? "active" : ""}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="banner" aria-label="Abstract illustration of overlapping human perspectives">
          <img src={profile.banner} alt="" />
        </section>
        <div className="content-frame">
          <aside className="profile-rail" aria-label="Academic profile">
            <div className="portrait-frame">
              <img src={profile.portrait} alt="Professional women profile icon" />
            </div>
            <h2>{profile.shortName}</h2>
            <p className="role">{profile.role}</p>
            <Link className="rail-contact" href="/contact">Contact via enquiry form</Link>
            <p className="rail-location">{profile.department}<br />{profile.institution}<br />{profile.location}</p>
            <div className="rail-links" aria-label="Professional links">
              <a href="https://scholar.google.com/scholar?q=Aneela+Zameer+Jaafery" target="_blank" rel="noreferrer"><Search aria-hidden="true" />Google Scholar</a>
              <a href="https://www.pieas.edu.pk" target="_blank" rel="noreferrer"><GraduationCap aria-hidden="true" />PIEAS</a>
              <Link href="/publications"><FileText aria-hidden="true" />Publications</Link>
              <Link href="/contact"><Mail aria-hidden="true" />Contact</Link>
              <a href="https://pk.linkedin.com/in/aneela-zameer-47105b25" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" />LinkedIn</a>
            </div>
            <a className="download-cv" href={cvDownloadUrl} download><Download size={16} />Download CV</a>
          </aside>
          <div className="page-column">{children}</div>
        </div>
      </main>

      <footer className="site-footer">
        <p>© 2026 Aneela Zameer Jaafery <span aria-hidden="true">·</span> <Link href="/contact">Privacy Policy</Link> <span aria-hidden="true">·</span> Designed by Abdul Basit</p>
      </footer>
    </div>
  );
}
