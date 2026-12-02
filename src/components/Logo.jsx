import { LinkIcon } from "./icons";

function Logo({ tone = "dark", className = "" }) {
  return (
    <span className={`logo logo--${tone} ${className}`.trim()}>
      <span className="logo-mark">
        <LinkIcon size={16} strokeWidth={2} />
      </span>
      <span className="logo-word">
        Tiny<span>URL</span>
      </span>
    </span>
  );
}

export default Logo;
