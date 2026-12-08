import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicPage } from "@/components/topics/TopicPage";
import { topicHref } from "@/content/topicIndex";
import { getTopic, topics } from "@/content/topics";
import { absoluteUrl } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

// Statik export: yalnızca tanımlı konular üretilir.
export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getTopic((await params).slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: absoluteUrl(topicHref(topic.slug)) },
  };
}

export default async function TopicRoute({ params }: Props) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();
  return <TopicPage topic={topic} />;
}
