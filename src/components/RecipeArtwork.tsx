import React from 'react';
import { IllustrationVariant } from '../core/types';

interface RecipeArtworkProps {
  variant: IllustrationVariant;
  size?: number;
}

/**
 * Ilustraciones vectoriales editoriales limpias que se adaptan dinámicamente
 * a los 6 temas y 8 colores de acento del sistema Apariencia.
 */
export const RecipeArtwork: React.FC<RecipeArtworkProps> = ({ variant, size = 112 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="48"
        fill="var(--bg-surface)"
        stroke="var(--accent-sony-border)"
        strokeWidth="2"
      />
      <circle
        cx="60"
        cy="60"
        r="39"
        stroke="var(--border-subtle)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {variant === 'avocado-toast' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="33"
            y="40"
            width="54"
            height="44"
            rx="10"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <path
            d="M41 58 C47 50, 73 50, 79 58 C75 70, 45 70, 41 58 Z"
            fill="var(--accent-success-soft)"
            stroke="var(--accent-success)"
            strokeWidth="2.2"
          />
          <circle cx="53" cy="60" r="2" fill="var(--accent-success)" />
          <circle cx="67" cy="59" r="2" fill="var(--accent-success)" />
          <path d="M58 30 C58 34, 62 34, 62 37" stroke="var(--text-muted)" strokeWidth="2" />
        </g>
      )}

      {variant === 'breakfast-bowl' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M28 58 H92 C90 78, 76 88, 60 88 C44 88, 30 78, 28 58 Z"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <ellipse
            cx="60"
            cy="58"
            rx="32"
            ry="8"
            fill="var(--bg-elevated)"
            stroke="var(--accent-sony)"
            strokeWidth="2.2"
          />
          <rect x="48" y="53" width="8" height="7" rx="2" fill="var(--accent-warning)" />
          <rect x="60" y="54" width="8" height="7" rx="2" fill="var(--accent-warning)" />
          <path d="M50 38 C50 43, 53 44, 51 48" stroke="var(--text-muted)" strokeWidth="2" />
          <path d="M68 36 C68 41, 71 42, 69 46" stroke="var(--text-muted)" strokeWidth="2" />
        </g>
      )}

      {variant === 'rice-pancakes' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse
            cx="60"
            cy="74"
            rx="28"
            ry="8"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.2"
          />
          <ellipse
            cx="60"
            cy="65"
            rx="27"
            ry="8"
            fill="var(--bg-elevated)"
            stroke="var(--accent-sony)"
            strokeWidth="2.2"
          />
          <ellipse
            cx="60"
            cy="56"
            rx="25"
            ry="8"
            fill="var(--accent-warning-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <circle cx="60" cy="48" r="6" fill="var(--accent-sony)" />
        </g>
      )}

      {variant === 'grilled-poultry' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M34 64 C34 48, 55 42, 75 48 C87 52, 88 68, 74 75 C56 82, 34 77, 34 64 Z"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <line x1="47" y1="53" x2="55" y2="71" stroke="var(--accent-sony)" strokeWidth="2" />
          <line x1="59" y1="51" x2="67" y2="70" stroke="var(--accent-sony)" strokeWidth="2" />
          <circle cx="80" cy="42" r="5" fill="var(--accent-success)" />
          <circle cx="42" cy="42" r="4" fill="var(--accent-warning)" />
        </g>
      )}

      {variant === 'baked-fish' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M28 60 C42 44, 68 44, 82 60 C68 76, 42 76, 28 60 Z"
            fill="var(--accent-tech-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <path
            d="M82 60 L93 50 V70 Z"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.2"
          />
          <circle cx="43" cy="57" r="2.3" fill="var(--text-primary)" />
          <path d="M56 54 C60 58, 60 62, 56 66" stroke="var(--accent-success)" strokeWidth="2" />
        </g>
      )}

      {variant === 'gf-pasta' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M30 64 H90 C87 80, 74 87, 60 87 C46 87, 33 80, 30 64 Z"
            fill="var(--bg-elevated)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <path
            d="M36 62 C44 48, 76 48, 84 62"
            fill="var(--accent-warning-soft)"
            stroke="var(--accent-warning)"
            strokeWidth="2.4"
          />
          <circle cx="60" cy="54" r="9" fill="var(--accent-sony)" />
          <path d="M55 45 C58 41, 63 41, 66 45" stroke="var(--accent-success)" strokeWidth="2.4" />
        </g>
      )}

      {variant === 'lean-beef' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="32"
            y="48"
            width="36"
            height="26"
            rx="11"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <circle
            cx="80"
            cy="55"
            r="9"
            fill="var(--accent-danger-soft)"
            stroke="var(--accent-danger)"
            strokeWidth="2"
          />
          <circle
            cx="77"
            cy="73"
            r="7"
            fill="var(--accent-success-soft)"
            stroke="var(--accent-success)"
            strokeWidth="2"
          />
        </g>
      )}

      {variant === 'red-lentils' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M29 58 H91 C89 79, 75 88, 60 88 C45 88, 31 79, 29 58 Z"
            fill="var(--accent-warning-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <circle cx="48" cy="56" r="3" fill="var(--accent-sony)" />
          <circle cx="60" cy="54" r="3" fill="var(--accent-sony)" />
          <circle cx="72" cy="56" r="3" fill="var(--accent-sony)" />
          <circle cx="54" cy="60" r="2.5" fill="var(--accent-success)" />
          <circle cx="66" cy="60" r="2.5" fill="var(--accent-success)" />
        </g>
      )}

      {variant === 'herb-roast' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M34 72 C34 50, 48 42, 66 44 C78 46, 86 58, 86 72 Z"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <line x1="28" y1="73" x2="92" y2="73" stroke="var(--text-secondary)" strokeWidth="2.4" />
          <path d="M52 36 L60 44 L68 36" stroke="var(--accent-success)" strokeWidth="2.2" />
        </g>
      )}

      {variant === 'pumpkin-soup' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M30 58 H90 C88 78, 75 87, 60 87 C45 87, 32 78, 30 58 Z"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <path
            d="M46 60 C54 55, 66 65, 74 60"
            stroke="var(--accent-warning)"
            strokeWidth="2.4"
          />
          <path d="M52 36 C52 41, 55 43, 53 48" stroke="var(--text-muted)" strokeWidth="2" />
          <path d="M66 34 C66 39, 69 41, 67 46" stroke="var(--text-muted)" strokeWidth="2" />
        </g>
      )}

      {variant === 'spinach-omelette' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M34 68 C34 48, 54 38, 78 48 C86 56, 76 78, 56 78 C42 78, 34 74, 34 68 Z"
            fill="var(--accent-warning-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <circle cx="54" cy="58" r="4.5" fill="var(--accent-success)" />
          <circle cx="67" cy="55" r="4" fill="var(--accent-success)" />
          <circle cx="61" cy="66" r="3.5" fill="var(--accent-success)" />
        </g>
      )}

      {variant === 'quinoa-broth' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect
            x="33"
            y="48"
            width="54"
            height="34"
            rx="10"
            fill="var(--accent-tech-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <line x1="27" y1="56" x2="33" y2="56" stroke="var(--accent-sony)" strokeWidth="2.4" />
          <line x1="87" y1="56" x2="93" y2="56" stroke="var(--accent-sony)" strokeWidth="2.4" />
          <path d="M44 64 C52 59, 68 69, 76 64" stroke="var(--accent-warning)" strokeWidth="2.2" />
        </g>
      )}

      {variant === 'baked-fruit' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M60 36 C68 36, 76 50, 76 66 C76 78, 69 85, 60 85 C51 85, 44 78, 44 66 C44 50, 52 36, 60 36 Z"
            fill="var(--accent-sony-soft)"
            stroke="var(--accent-sony)"
            strokeWidth="2.4"
          />
          <path d="M60 28 V36" stroke="var(--text-secondary)" strokeWidth="2.4" />
          <path
            d="M60 32 C66 28, 72 30, 70 35"
            fill="var(--accent-success-soft)"
            stroke="var(--accent-success)"
            strokeWidth="2"
          />
        </g>
      )}

      {variant === 'herbal-infusion' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M38 46 H74 V70 C74 80, 66 86, 56 86 C46 86, 38 80, 38 70 Z"
            fill="var(--accent-success-soft)"
            stroke="var(--accent-success)"
            strokeWidth="2.4"
          />
          <path
            d="M74 52 H81 C85 52, 87 56, 87 60 C87 64, 85 68, 81 68 H74"
            stroke="var(--accent-success)"
            strokeWidth="2.2"
          />
          <path d="M50 33 C50 37, 53 39, 51 42" stroke="var(--accent-sony)" strokeWidth="2" />
          <path d="M62 31 C62 35, 65 37, 63 40" stroke="var(--accent-sony)" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
