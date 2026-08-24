interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionTitle({ eyebrow, title, subtitle, center, light }: SectionTitleProps) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl mb-12`}>
      {eyebrow && (
        <p className={`text-sm font-semibold uppercase tracking-wider mb-2 ${light ? "text-[#FFB627]" : "text-[#E85D04]"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#0D3B3B]"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base ${light ? "text-white/70" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
