import { useState } from 'react'
import { maps } from '../data/maps.js'
import MapCard from './MapCard.jsx'

function MapsSection() {
  const [selectedId, setSelectedId] = useState(1)
  const selected = maps.find((map) => map.id === selectedId)

  return (
    <section id="xaritalar">
      <h2>Xaritalar</h2>
      <p className="lead">
        Tanlangan xarita: <strong>{selected.name}</strong>
      </p>
      <div className="maps-grid">
        {maps.map((map) => (
          <MapCard
            key={map.id}
            name={map.name}
            place={map.place}
            text={map.text}
            color={map.color}
            isSelected={map.id === selectedId}
            onSelect={() => setSelectedId(map.id)}
          />
        ))}
      </div>
    </section>
  )
}

export default MapsSection
