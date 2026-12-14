
export default function Container({
  children,
  as: Component = "div",
  className = "",
  ...props
}) {
  return (
    <Component
      className={`
        mx-auto w-full max-w-[1200px]
        px-[clamp(1rem,4vw,2rem)]
        ${className}
      `}
      {...props}
    >
      {children}
    </Component>
  );
}
