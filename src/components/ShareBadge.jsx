export default function ShareBadge({ slug }) {
if (!slug) return null;
const link = `${window.location.origin}/share/${slug}`;
return <div className="share-badge">Share: <a href={link} target="_blank" rel="noreferrer">{link}</a></div>;
}