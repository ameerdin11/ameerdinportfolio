export default function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-mist">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[14rem_1fr] md:py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
