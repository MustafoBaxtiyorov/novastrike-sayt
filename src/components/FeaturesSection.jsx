import { features } from '../data/features.js'
import FeatureCard from './FeatureCard.jsx'

function FeaturesSection() {
  return (
    <section id="imkoniyatlar">
      <h2>Imkoniyatlar</h2>
      <p className="lead">Do'stlar bilan o'ynash uchun kerakli hamma narsa.</p>
      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            text={feature.text}
          />
        ))}
      </div>
    </section>
  )
}

export default FeaturesSection
