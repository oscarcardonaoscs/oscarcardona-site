import { useEffect } from "react";

export default function useSeo({ title, description, lang, canonicalPath }) {
  useEffect(() => {
    if (title) document.title = title;
    if (lang) document.documentElement.lang = lang;

    // meta description
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }

    // canonical
    if (canonicalPath) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      const origin = window.location.origin;
      link.setAttribute("href", `${origin}${canonicalPath}`);
    }
  }, [title, description, lang, canonicalPath]);
}
