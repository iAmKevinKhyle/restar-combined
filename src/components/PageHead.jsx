import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const formatRouteToTitle = (path) => {
  if (!path || path === "/") return "Home";

  return path
    .replace("/", "")             // remove leading slash
    .split("/")                   // split /manage/users
    .map((word) =>
      word.charAt(0).toUpperCase() + word.slice(1).replace(/-/g, " ")
    )                             // capitalize + fix hyphens
    .join(" • ");                 // join sections
};

const PageHead = ({
  title,
  favicon = "/assets/restar-logo.png",
  description = "Restar Inventory Management System",
  keywords = "inventory, restar, stock management, pos, products",
}) => {
  const location = useLocation();

  // If no title provided, auto-generate from path
  const autoTitle = title || formatRouteToTitle(location.pathname);

  useEffect(() => {
    // --- Set page title ---
    document.title = autoTitle;

    // --- Favicon ---
    let link =
      document.querySelector("link[rel='icon']") ||
      document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.href = favicon;
    document.head.appendChild(link);

    // --- Description ---
    let descTag =
      document.querySelector("meta[name='description']") ||
      document.createElement("meta");
    descTag.name = "description";
    descTag.content = description;
    document.head.appendChild(descTag);

    // --- Keywords ---
    let keywordsTag =
      document.querySelector("meta[name='keywords']") ||
      document.createElement("meta");
    keywordsTag.name = "keywords";
    keywordsTag.content = keywords;
    document.head.appendChild(keywordsTag);

  }, [autoTitle, favicon, description, keywords]);

  return null;
};

export default PageHead;
