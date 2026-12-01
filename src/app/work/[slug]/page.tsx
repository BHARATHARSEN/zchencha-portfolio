import { TransitionLink } from "@/components/motion/transition-link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { imageAlt, projects, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (project)
    return {
      title: project.name + " — zchencha",
      description: project.description,
      alternates: { canonical: project.href },
      openGraph: {
        title: project.name,
        description: project.description,
        url: project.href,
        images: [project.image],
      },
    };
}
export default async function Work({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main" tabIndex={-1} className="case wrap">
      <TransitionLink href="/#projects">← Selected work</TransitionLink>
      <p>Sample project · 0{index + 1} / 04</p>
      <h1>{project.name}</h1>
      <Image
        src={project.image}
        width={1440}
        height={800}
        priority
        sizes="90vw"
        alt={imageAlt(project.image)}
      />
      <h2>Behind the frame</h2>
      <p>{project.description}</p>
      <p>{project.study}</p>
      <p>{site.credits}</p>
      <TransitionLink className="button button-orange" href={next.href}>
        Next project · {next.name} →
      </TransitionLink>
    </main>
  );
}
