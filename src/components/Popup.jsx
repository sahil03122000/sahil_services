import React, {useCallback, useEffect, useState} from "react";
import {X} from "lucide-react";

const current = () => (typeof window === "undefined" ? "" : window.location.hash.slice(1));

/* A full-screen sheet that opens whenever the URL hash is `#${id}`, so any
   existing link to "#pricing" or "#demo" opens it. Closing clears the hash
   without moving the page. The content mounts only while it is open. */
export default function Popup({id, label, children}) {
  const [open, setOpen] = useState(() => current() === id);

  useEffect(() => {
    const onHash = () => {
      const hash = current();
      setOpen(hash === id);
      // A link inside the popup to a page section (e.g. "#contact"): the page
      // was scroll-locked when the browser tried to jump, so jump once unlocked.
      if (hash && hash !== id && document.body.classList.contains("popup-open")) {
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({behavior: "smooth"}), 60);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [id]);

  const close = useCallback(() => {
    if (current() === id) history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpen(false);
  }, [id]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add("popup-open");
    const onKey = e => {
      // The demo window opens on top of this sheet and handles its own Escape.
      if (e.key === "Escape" && !document.querySelector(".demo-overlay")) close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("popup-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="popup" role="dialog" aria-modal="true" aria-label={label} onClick={e => e.target === e.currentTarget && close()}>
      <div className="popup__panel">
        <button type="button" className="popup__close" onClick={close} aria-label={`Close ${label}`}>
          <X size={22} />
        </button>
        {children}
      </div>
    </div>
  );
}
