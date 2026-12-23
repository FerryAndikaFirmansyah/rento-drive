import { InteractiveCard } from "@/components/motion/interactive-card";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SERVICE_BENEFITS } from "@/constants/landing-data";
import { SITE_CONFIG } from "@/constants/site-config";

export function BenefitsSection() {
  return (
    <section
      id="layanan"
      className="benefits-section"
      aria-label={`Keunggulan ${SITE_CONFIG.name}`}
    >
      <div className="site-container benefits-grid">
        {SERVICE_BENEFITS.map(({ id, title, description, Icon }, index) => (
          <ScrollReveal key={id} variant="fade-up" delayMs={index * 80}>
            <InteractiveCard
              as="article"
              className="benefit-item benefit-card-motion"
              maxTiltDeg={6}
            >
              <span className="benefit-icon">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </InteractiveCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
