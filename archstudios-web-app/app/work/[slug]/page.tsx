import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, media, studio } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ProjectCard, ShortlistButton } from "@/components/project-card";
import { ProjectMedia } from "@/components/project-media";
import { CompareSlider } from "@/components/home-interactions";
import { DrawingViewer } from "@/components/drawing-viewer";
import { ProjectShare } from "@/components/project-share";
import { Picture } from "@/components/picture";
import { Icon } from "@/components/icon";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(project.title, project.description, `/work/${project.slug}`, media[project.cover].src);
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = [...projects.filter(item => item.slug !== project.slug && item.type === project.type), ...projects.filter(item => item.slug !== project.slug && item.type !== project.type)].slice(0, 3);
  const enquiry = `/contact?project=${project.slug}&type=${encodeURIComponent(project.type)}`;
  return <div className="project-page content-section page-gutter">
    <div className="breadcrumb eyebrow"><Link href="/work">All work</Link><span>/</span><span>{project.title}</span></div>
    <ProjectMedia project={project} />
    <div className="project-introduction">
      <div><p className="eyebrow muted">{project.type} / {project.location}</p><h1>{project.title}</h1><div className="project-actions"><Link className="button project-enquire" href={enquiry}>Ask about this project <Icon name="arrow-up" size={15} /></Link><ShortlistButton slug={project.slug} title={project.title} withLabel /><ProjectShare title={project.title} /></div></div>
      <dl className="project-facts"><div><dt>Discipline</dt><dd>{project.type}</dd></div><div><dt>Location</dt><dd>{project.location}</dd></div><div><dt>Client</dt><dd>{project.client}</dd></div><div><dt>Published / Stage</dt><dd>{project.year} · {project.status}</dd></div></dl>
    </div>
    <section className="project-overview"><div><p className="eyebrow">01 / Overview</p><h2>The idea behind the space.</h2></div><div><p>{project.description}</p><Link href={enquiry} className="text-link">Imagine a project like this <Icon name="arrow-up" size={16} /></Link></div></section>
    <section className="project-visual-story"><div className="section-heading"><div><p className="eyebrow">02 / A closer look</p><h2>Through the project.</h2></div><p className="section-description">Explore the details. Select an image for the full view.</p></div><ProjectMedia project={project} gallery /></section>
    {project.slug === "rudrani-apartments" && <section className="project-comparison"><p className="eyebrow">Light & atmosphere</p><h2>From day into night.</h2><CompareSlider before="small-kitchen-design-ideas-0" after="small-kitchen-design-ideas-2" beforeLabel="Day render" afterLabel="Night render" /></section>}
    {project.slug === "villa-verve" && <section className="project-comparison"><p className="eyebrow">An evolving idea</p><h2>Two studies. One home.</h2><CompareSlider /></section>}
    {(project.type === "Residential" || project.type === "Visualisation") && <DrawingViewer title={project.title} floors={project.slug.includes('villa') ? 2 : 4} />}
    <div className="project-credits"><span className="eyebrow">Design & visualisation / Arch Studios</span><a className="text-link" href={project.source} target="_blank" rel="noreferrer">Original project archive <Icon name="arrow-up" size={14} /></a></div>
    <section className="project-conversation"><div><p className="eyebrow">Something in mind?</p><h2>Tell us about your site.</h2></div><div><a className="button" href={`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(`Hello Arch Studios, I would like to discuss a project inspired by ${project.title}.`)}`} target="_blank" rel="noreferrer">WhatsApp <Icon name="arrow-up" size={15} /></a><Link className="button secondary" href={enquiry}>Send a brief <Icon name="arrow-up" size={15} /></Link></div></section>
    <nav className="project-navigation" aria-label="More projects">{[{item: previous,label:'← Previous project'},{item: next,label:'Next project →'}].map(({item,label})=><Link href={`/work/${item.slug}`} key={label}><Picture id={item.cover} alt="" /><span><span className="eyebrow">{label}</span><span>{item.title}</span></span></Link>)}</nav>
    <section className="related-work"><div className="section-heading"><div><p className="eyebrow">Continue exploring</p><h2>More from the studio.</h2></div><Link className="text-link" href="/work">All projects <Icon name="arrow-up" size={16} /></Link></div><div className="work-grid">{related.map(item=><ProjectCard key={item.slug} project={item} />)}</div></section>
  </div>;
}
