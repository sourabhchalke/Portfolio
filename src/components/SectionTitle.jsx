
function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="relative mx-auto mb-14 max-w-3xl text-center">

      {/* Eyebrow */}
      <p>
        {eyebrow}
      </p>

      {/* Main Heading */}
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* Gradient Underline */}
      <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

      {/* Description */}
      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
        {description}
      </p>

    </div>
  );
}

export default SectionTitle;
