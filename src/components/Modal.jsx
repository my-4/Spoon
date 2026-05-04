export function Modal({ open, title, children, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-slate-900/25 px-4 pb-4 pt-20" onClick={onClose}>
      <div
        className="w-full max-w-[430px] rounded-[22px] bg-white p-4 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[0.63rem] font-semibold text-ink">{title}</h3>
          <button type="button" className="text-[0.5rem] text-slate-400" onClick={onClose}>
            关闭
          </button>
        </div>
        <div className="space-y-3 text-[0.5rem] leading-[1rem] text-slate-600">{children}</div>
      </div>
    </div>
  );
}
