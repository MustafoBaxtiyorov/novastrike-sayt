function MapCard({ name, place, text, color, isSelected, onSelect }) {
  return (
    <article className={isSelected ? 'map-card selected' : 'map-card'}>
      <div className="map-cover" style={{ background: color }}>
        {name}
      </div>
      <div className="map-body">
        <span className="map-place">{place}</span>
        <p>{text}</p>
        <button type="button" onClick={onSelect} aria-pressed={isSelected}>
          {isSelected ? 'Tanlandi' : 'Tanlash'}
        </button>
      </div>
    </article>
  )
}

export default MapCard
