"use client";
import { useRef, useEffect } from "react";

// A small, dependency-free rich text editor. Uses contentEditable + the
// browser's built-in editing commands rather than pulling in a heavy
// third-party library (Quill/TipTap etc.) for a handful of basic formatting
// needs (bold, italic, headings, lists, links).
//
// NOTE: this is intentionally "uncontrolled" — it sets its starting HTML
// once on mount from `initialValue`, then reports changes via onChange.
// When editing a *different* record (e.g. switching products in the admin
// list), pass a changing `key` prop from the parent so React remounts this
// component fresh instead of trying to diff content under the user's cursor.
export default function RichTextEditor({ initialValue = "", onChange, placeholder }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = initialValue || "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function exec(cmd, val) {
    document.execCommand(cmd, false, val);
    ref.current?.focus();
    onChange(ref.current.innerHTML);
  }

  function handleLink() {
    const url = window.prompt("Link URL:");
    if (url) exec("createLink", url);
  }

  return (
    <div className="rte">
      <div className="rte-toolbar">
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("bold")}><strong>B</strong></button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("italic")}><em>I</em></button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("formatBlock", "H2")}>H2</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("formatBlock", "H3")}>H3</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("formatBlock", "P")}>¶</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("insertUnorderedList")}>• List</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("insertOrderedList")}>1. List</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={handleLink}>Link</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec("removeFormat")}>Clear</button>
      </div>
      <div
        ref={ref}
        className="rte-content"
        contentEditable
        suppressContentEditableWarning
        onInput={() => onChange(ref.current.innerHTML)}
        data-placeholder={placeholder}
      />
    </div>
  );
}
