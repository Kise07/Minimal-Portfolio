export default function CaseStudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl min-w-0 px-4 py-12">
      {children}
    </main>
  );
}
