import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (project)
    return {
      title: project.name + " — zchencha",
      description: project.description,
      openGraph: { title: project.name, images: [project.image] },
    };
}
export default async function Work({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="case wrap">
      <Link href="/#projects">← Selected work</Link>
      <p>Sample project · 0{index + 1} / 04</p>
      <h1>{project.name}</h1>
      <Image
        src={project.image}
        width={1440}
        height={800}
        priority
        sizes="90vw"
        alt={project.name + " study"}
      />
      <h2>Behind the frame</h2>
      <p>{project.description}</p>
      <p>{project.study}</p>
      <p>{site.credits}</p>
      <Link className="button button-orange" href={next.href}>
        Next project · {next.name} →
      </Link>
    </main>
  );
}
