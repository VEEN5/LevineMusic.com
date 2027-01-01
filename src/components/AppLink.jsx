import { navigate } from "../lib/router";

export default function AppLink({ href, onNavigate, className, children, ...props }) {
  function handleClick(event) {
    if (
      event.defaultPrevented
      || event.button !== 0
      || event.metaKey
      || event.altKey
      || event.ctrlKey
      || event.shiftKey
    ) {
      return;
    }

    event.preventDefault();
    if (onNavigate) {
      onNavigate(event, href);
      return;
    }
    navigate(href);
  }

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
