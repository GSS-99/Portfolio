export default function Nav({ sections, active, onSelect }) {
  return (
    <nav className="nav" aria-label="Sections">
      <div className="nav__list" role="tablist">
        {sections.map(({ id, label }) => {
          const isActive = id === active
          return (
            <button
              key={id}
              id={`tab-${id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${id}`}
              className={`nav__button${isActive ? ' nav__button--active' : ''}`}
              onClick={() => onSelect(id)}
            >
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
