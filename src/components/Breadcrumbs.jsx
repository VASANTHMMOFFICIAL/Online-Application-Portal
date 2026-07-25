import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-sm text-slate-500">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1.5">
          {item.to && i !== items.length - 1 ? (
            <Link to={item.to} className="hover:text-primary">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-ink dark:text-white">{item.label}</span>
          )}
          {i !== items.length - 1 && <FiChevronRight size={14} />}
        </span>
      ))}
    </nav>
  );
}
