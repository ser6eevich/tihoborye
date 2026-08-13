import { browserPath } from "../utils/paths.js";

export function AppLink({ href, navigate, onNavigate, children, ...props }) {
  const handleClick = (event) => {
    if (
      event.defaultPrevented
      || event.button !== 0
      || event.metaKey
      || event.ctrlKey
      || event.shiftKey
      || event.altKey
    ) return;

    event.preventDefault();
    navigate(href);
    onNavigate?.();
  };

  return <a href={browserPath(href)} onClick={handleClick} {...props}>{children}</a>;
}
