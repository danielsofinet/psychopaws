import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { WebinarForm } from "../WebinarForm";

export default async function EditWebinairePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: webinar } = await supabase
    .from("webinars")
    .select("*")
    .eq("id", id)
    .single();

  if (!webinar) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Modifier le webinaire</h1>
      <WebinarForm webinar={webinar} />
    </div>
  );
}
