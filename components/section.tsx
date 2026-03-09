type SectionProps = {
  id: string;
  title: string;
  children?: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <h2 className="text-4xl font-semibold tracking-tight justify-self-center">
          {title}
        </h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
