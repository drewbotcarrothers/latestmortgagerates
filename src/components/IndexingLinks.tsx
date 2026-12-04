import { INDEXING_LINKS_DEC_2026, type DiscoveryLink } from "@/lib/discoveryLinks";

const linkClass = "text-teal-700 font-medium hover:underline";

function List({ links, currentPath }: { links: DiscoveryLink[]; currentPath?: string }) {
  const shown = links.filter((link) => link.href !== currentPath);
  return (
    <>
      {shown.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? (index === shown.length - 1 ? (shown.length > 2 ? ", and " : " and ") : ", ") : ""}
          <a href={link.href} className={linkClass}>{link.label}</a>
        </span>
      ))}
    </>
  );
}

/**
 * Prose links to the pages Google had not indexed on December 4, 2026.
 * Pass currentPath so a page does not link to itself.
 */
export default function IndexingLinks({ className = "", currentPath }: { className?: string; currentPath?: string }) {
  const { history, banks, calculators, cities } = INDEXING_LINKS_DEC_2026;
  return (
    <p className={`text-slate-600 leading-relaxed ${className}`.trim()}>
      See how rates moved on the <List links={history} currentPath={currentPath} />. The weekly history has a CSV download.
      Big-bank pages: <List links={banks} currentPath={currentPath} />.
      Run the numbers with the <List links={calculators} currentPath={currentPath} />.
      City pages: <List links={cities} currentPath={currentPath} />.
    </p>
  );
}
