import React from 'react';
import {
  AWARENESS_PILLARS,
  GMFH_REFERENCES,
  WELLNESS_MANIFESTO,
} from '../data/wellnessAwareness';
import {
  IconArrowRight,
  IconBook2,
  IconChefHat,
  IconExternalLink,
  IconHeart,
  IconLeaf,
  IconSparkles,
} from '../icons';

interface WellnessAwarenessPageProps {
  onExploreRecipes: () => void;
  onExploreDietaryPlan: () => void;
}

export const WellnessAwarenessPage: React.FC<WellnessAwarenessPageProps> = ({
  onExploreRecipes,
  onExploreDietaryPlan,
}) => {
  return (
    <div>
      <section className="editorial-hero" id="manifiesto-alimentacion">
        <span className="editorial-kicker">
          <IconLeaf size={14} stroke={2} aria-hidden="true" />
          <span>{WELLNESS_MANIFESTO.kicker}</span>
        </span>
        <h1 className="editorial-title">{WELLNESS_MANIFESTO.title}</h1>
        <p className="editorial-lead">{WELLNESS_MANIFESTO.lead}</p>

        <div className="family-callout" style={{ marginTop: '1.25rem' }}>
          <h3>
            <IconHeart size={18} stroke={2} aria-hidden="true" />
            <span>Nuestra invitación a cada visitante</span>
          </h3>
          <p style={{ margin: 0 }}>{WELLNESS_MANIFESTO.closingMessage}</p>
        </div>
      </section>

      {/* 5 Pilares de Alimentación Consciente y Microbiota */}
      <section id="pilares-microbiota">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <IconSparkles size={21} stroke={2} aria-hidden="true" />
          <span>Cinco claves científicas para comer sano y vivir bien</span>
        </h2>

        <div className="pillars-grid">
          {AWARENESS_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <span className="meal-moment-tag">Ciencia &amp; Hábito Familiar</span>
              <h3>{pillar.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93em' }}>
                {pillar.summary}
              </p>
              <div
                style={{
                  marginTop: '0.75rem',
                  padding: '0.65rem 0.8rem',
                  borderRadius: '8px',
                  background: 'var(--accent-success-soft)',
                  fontSize: '0.86em',
                }}
              >
                <strong>Aplicación práctica:</strong> {pillar.practicalHabit}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Hábitos cotidianos alrededor de la mesa */}
      <section className="guide-section-block" id="habitos-vida-sana">
        <h2>
          <IconHeart size={21} stroke={2} aria-hidden="true" />
          <span>Pequeños gestos diarios que transforman la digestión familiar</span>
        </h2>
        <div className="objectives-grid">
          <div className="objective-card">
            <strong>Comer sin prisa y masticar con atención</strong>
            <p style={{ margin: '0.4rem 0 0', color: 'var(--text-secondary)' }}>
              La digestión comienza en la boca: compartir la mesa sin pantallas reduce el
              cortisol y activa la secreción enzimática natural.
            </p>
          </div>
          <div className="objective-card">
            <strong>Priorizar el calor suave sobre la fritura</strong>
            <p style={{ margin: '0.4rem 0 0', color: 'var(--text-secondary)' }}>
              El vapor, el horno y el hervor lento conservan antioxidantes, evitan lípidos
              oxidados y hacen que cada verdura o fruta resulte reconfortante.
            </p>
          </div>
          <div className="objective-card">
            <strong>Hidratación limpia entre comidas</strong>
            <p style={{ margin: '0.4rem 0 0', color: 'var(--text-secondary)' }}>
              El agua natural y las infusiones de hierbas suaves mantienen el moco protector
              intestinal sin sobrecargar de azúcares ni gas.
            </p>
          </div>
          <div className="objective-card">
            <strong>Movimiento diario y buen descanso</strong>
            <p style={{ margin: '0.4rem 0 0', color: 'var(--text-secondary)' }}>
              Caminar después de comer y respetar las horas de sueño favorece la motilidad
              intestinal y la diversidad de bacterias beneficiosas.
            </p>
          </div>
        </div>
      </section>

      {/* Referencias científicas a Gut Microbiota for Health en Español */}
      <section className="guide-section-block" id="referencias-gmfh">
        <h2>
          <IconBook2 size={22} stroke={2} aria-hidden="true" />
          <span>Referencias Científicas: Gut Microbiota for Health (en Español)</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Para profundizar con respaldo médico e investigaciones internacionales de la{' '}
          <strong>Sociedad Europea de Neurogastroenterología y Motilidad (ESNM)</strong>,
          te invitamos a explorar el portal divulgativo oficial{' '}
          <a
            href="https://www.gutmicrobiotaforhealth.com/es/"
            target="_blank"
            rel="noopener noreferrer"
          >
            gutmicrobiotaforhealth.com/es/
          </a>{' '}
          y sus secciones especializadas:
        </p>

        <div className="gmfh-references-grid">
          {GMFH_REFERENCES.map((refItem) => (
            <a
              key={refItem.url}
              href={refItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gmfh-link-card"
            >
              <div>
                <span className="meal-moment-tag">{refItem.category}</span>
                <div className="gmfh-link-card-title" style={{ marginTop: '0.3rem' }}>
                  <span>{refItem.title}</span>
                  <IconExternalLink size={16} stroke={2} aria-hidden="true" />
                </div>
                <p
                  style={{
                    margin: '0.45rem 0 0',
                    fontSize: '0.88em',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {refItem.description}
                </p>
              </div>
              <span className="gmfh-link-url">{refItem.url}</span>
            </a>
          ))}
        </div>

        <div
          style={{
            marginTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <button type="button" className="icon-btn" onClick={onExploreRecipes}>
            <IconChefHat size={16} stroke={2} aria-hidden="true" />
            <span>Llevar estas ideas a la cocina (Ver Recetas)</span>
            <IconArrowRight size={15} stroke={2} aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn" onClick={onExploreDietaryPlan}>
            <span>Revisar Tabla de Reemplazos y Plan Alimentario</span>
            <IconArrowRight size={15} stroke={2} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
