import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { useAdminMode } from "@/lib/adminMode";
import { useSiteContent } from "@/lib/siteContent";

type Props = {
  id: string;
  children: ReactNode;
  as?: ElementType;
  className?: string;
  multiline?: boolean;
};

export function EditableText({ id, children, as, className = "", multiline = false }: Props) {
  const Tag = (as || "span") as ElementType;
  const admin = useAdminMode();
  const { get, set } = useSiteContent();
  const ref = useRef<HTMLElement | null>(null);

  const fallback =
    typeof children === "string"
      ? children
      : Array.isArray(children)
        ? children.filter((c) => typeof c === "string").join("")
        : "";
  const value = get(id, fallback);

  // Keep DOM in sync when not editing
  useEffect(() => {
    if (!ref.current) return;
    if (document.activeElement === ref.current) return;
    ref.current.textContent = value;
  }, [value]);

  const handleBlur = () => {
    if (!ref.current) return;
    const text = ref.current.innerText;
    if (text !== value) set(id, text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      (e.currentTarget as HTMLElement).blur();
    }
  };

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      contentEditable={admin}
      suppressContentEditableWarning
      onBlur={admin ? handleBlur : undefined}
      onKeyDown={admin ? handleKeyDown : undefined}
      data-edit-id={id}
      className={
        className +
        (admin
          ? " outline-none ring-1 ring-accent/30 ring-offset-2 ring-offset-background rounded-sm transition focus:ring-2 focus:ring-accent cursor-text"
          : "")
      }
      title={admin ? "Click to edit" : undefined}
    >
      {value || (typeof children === "string" ? children : null)}
    </Tag>
  );
}
