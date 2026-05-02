import { PreneedForm } from "@/components/PreneedForm";

interface EmbedPageProps {
  searchParams: Promise<{ home?: string; email?: string; demo?: string }>;
}

export default async function EmbedPage({ searchParams }: EmbedPageProps) {
  const params = await searchParams;
  const homeName = params.home ?? "Our Funeral Home";
  const directorEmail = params.email ?? "";
  const isDemo = params.demo === "true";

  return (
    <PreneedForm
      homeName={homeName}
      directorEmail={directorEmail}
      isDemo={isDemo}
    />
  );
}
