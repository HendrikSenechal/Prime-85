export default function AccordionItem({
  idPrefix, index, question, answer, defaultOpen, isFirst,
}) {
  const headerId = `${idPrefix}-h-${index}`;
  const collapseId = `${idPrefix}-c-${index}`;
  const open = defaultOpen ?? false;

  return (
    <div className={`accordion-item border-0 ${isFirst ? '' : 'border-top'}`}>
      <h2 className="accordion-header" id={headerId}>
        <button
          className={`accordion-button rounded-0 ${open ? '' : 'collapsed'}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${collapseId}`}
          aria-expanded={open}
          aria-controls={collapseId}
        >
          {question}
        </button>
      </h2>
      <div
        id={collapseId}
        className={`accordion-collapse collapse ${open ? 'show' : ''}`}
        aria-labelledby={headerId}
        data-bs-parent={`#${idPrefix}`}
      >
        <div className="accordion-body text-muted">{answer}</div>
      </div>
    </div>
  );
}
