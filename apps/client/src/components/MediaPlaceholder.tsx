import { Image as ImageIcon, Plus } from "lucide-react";

type MediaPlaceholderProps = {
  label: string;
  sublabel?: string;
  variant?: "portrait" | "landscape" | "certificate";
  index?: string;
};

export function MediaPlaceholder({
  label,
  sublabel = "Replace this placeholder when the final asset is ready",
  variant = "landscape",
  index,
}: MediaPlaceholderProps) {
  return (
    <div className={`media-placeholder media-placeholder--${variant}`} role="img" aria-label={`${label} placeholder`}>
      <div className="media-placeholder__grid" aria-hidden="true" />
      {index ? <span className="media-placeholder__index">{index}</span> : null}
      <div className="media-placeholder__content">
        <span className="media-placeholder__icon" aria-hidden="true"><ImageIcon size={20} /></span>
        <div>
          <strong>{label}</strong>
          <span>{sublabel}</span>
        </div>
      </div>
      <span className="media-placeholder__replace"><Plus size={14} /> Easy replace</span>
    </div>
  );
}
