import { useRef, useState } from 'react';
import { FiUploadCloud, FiFile, FiX } from 'react-icons/fi';

export default function DocumentUpload({ label, hint, onFilesChange }) {
  const [files, setFiles] = useState([]);
  const inputRef = useRef();

  const addFiles = (fileList) => {
    const next = [...files, ...Array.from(fileList)];
    setFiles(next);
    onFilesChange?.(next);
  };

  const removeFile = (idx) => {
    const next = files.filter((_, i) => i !== idx);
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div>
      {label && <label className="label">{label}</label>}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current.click()}
        className="cursor-pointer rounded-xl2 border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 text-center transition-colors hover:border-primary hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-800/30"
      >
        <FiUploadCloud className="mx-auto mb-2 text-2xl text-primary" />
        <p className="text-sm font-medium">Drag & drop or click to upload</p>
        {hint && <p className="mt-0.5 text-xs text-slate-400">{hint}</p>}
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
          accept=".pdf,.jpg,.jpeg,.png"
        />
      </div>
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li key={i} className="flex items-center justify-between rounded-xl2 border border-slate-100 px-3 py-2 text-sm dark:border-slate-800">
              <span className="flex items-center gap-2 truncate">
                <FiFile className="shrink-0 text-primary" /> <span className="truncate">{f.name}</span>
                <span className="shrink-0 text-xs text-slate-400">{(f.size / 1024).toFixed(0)} KB</span>
              </span>
              <button type="button" onClick={() => removeFile(i)} aria-label={`Remove ${f.name}`} className="text-slate-400 hover:text-danger">
                <FiX />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
