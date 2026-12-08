export function Logo({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeCls = { sm: "text-sm", md: "text-base", lg: "text-xl" }[size];
  return (
    <span className={`inline-block whitespace-nowrap font-semibold ${sizeCls} ${className}`}>
      connectioncode.xyz
    </span>
  );
}
