function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="text-center mb-12">
      <p className="text-cyan-400">{eyebrow}</p>

      <h2 className="text-3xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-3 text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default SectionTitle;