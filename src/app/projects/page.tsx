import { ProjectGallery } from "@/components/sections/projects";

export default function Page() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-28">
      <h1 className="mb-10 text-center text-4xl font-bold md:text-7xl">Projects</h1>
      <ProjectGallery />
    </main>
  );
}
