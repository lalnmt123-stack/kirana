export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const heights = { sm: "h-8", md: "h-10", lg: "h-14" };

  return (
    <img
      src="/logo.jpg"
      alt="Sangam Kirana Store"
      className={`${heights[size]} w-auto object-contain`}
    />
  );
}
