export const Button = ({ className, size, children }) => {
  const baseClasses =
    "relative overflow-hidden rounded-full px-5 py-2 font-medium bg-primary text-primary-foreground hover:bg-[#0F9E8E] shadow-lg shadow-primary/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

  return (
    <button className={baseClasses}>
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};