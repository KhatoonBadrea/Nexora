import { Link } from "react-router-dom";
import "./Button.css";

export default function Button({
  to,
  children,
  className = "",
  type = "button",
  ...props
}) {
  const classes = `nx-button ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}