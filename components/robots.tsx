import { useId } from 'react';
import type { ProductId } from '@/data/products';

const stroke = { strokeWidth: 2, vectorEffect: 'non-scaling-stroke' as const };

export function RobotIllustration({ product, className = '' }: { product: ProductId; className?: string }) {
  const titleId = useId();
  const descriptionId = useId();
  const labels = {
    h1: ['Robot humanoïde fictif H1', 'Silhouette humanoïde géométrique transportant un colis, dessin technique sur fond nocturne.'],
    r1: ['Robot roulant fictif R1', 'Châssis roulant bas à deux roues tractant un chariot ouvert, dessin technique nocturne.'],
    air: ['Drone fictif Robostral Air', 'Drone vu de dessus avec quatre rotors et une trajectoire d’inspection jaune.']
  }[product];

  return (
    <svg viewBox="0 0 320 180" className={className} role="img" aria-labelledby={titleId + ' ' + descriptionId} fill="none">
      <title id={titleId}>{labels[0]}</title>
      <desc id={descriptionId}>{labels[1]}</desc>
      <path d="M12 156H308" stroke="#343832" {...stroke} />
      <path d="M24 146H296M40 136V156M280 136V156" stroke="#242720" {...stroke} />
      {product === 'h1' && (
        <g strokeLinecap="square" strokeLinejoin="miter">
          <ellipse cx="163" cy="155" rx="70" ry="7" fill="#242720" />
          <path d="M143 108L132 145M180 108L192 145" stroke="#B9BBB2" strokeWidth="8" {...stroke} />
          <path d="M112 148H141M184 148H214" stroke="#F2EFE6" strokeWidth="6" {...stroke} />
          <path d="M125 55L188 50L204 108H116L125 55Z" fill="#1D201C" stroke="#F2EFE6" {...stroke} />
          <path d="M137 20H183L197 33V52H126V33L137 20Z" fill="#151714" stroke="#F2EFE6" {...stroke} />
          <path d="M140 34H181" stroke="#FFD21F" strokeWidth="5" {...stroke} />
          <path d="M121 65L91 91L77 119M193 63L221 88L239 108" stroke="#B9BBB2" strokeWidth="7" {...stroke} />
          <circle cx="92" cy="91" r="7" fill="#0C0D0C" stroke="#F2EFE6" {...stroke} />
          <circle cx="220" cy="88" r="7" fill="#0C0D0C" stroke="#F2EFE6" {...stroke} />
          <path d="M143 69H179M143 80H169" stroke="#666B62" {...stroke} />
          <rect x="211" y="102" width="54" height="38" fill="#151714" stroke="#B9BBB2" {...stroke} />
          <path d="M211 102L238 118L265 102M238 118V140" stroke="#666B62" {...stroke} />
          <circle cx="160" cy="96" r="4" fill="#FFD21F" />
        </g>
      )}
      {product === 'r1' && (
        <g strokeLinejoin="miter">
          <ellipse cx="160" cy="155" rx="120" ry="7" fill="#242720" />
          <path d="M62 116H190L206 137H48L62 116Z" fill="#1D201C" stroke="#F2EFE6" {...stroke} />
          <rect x="77" y="91" width="93" height="30" fill="#151714" stroke="#B9BBB2" {...stroke} />
          <path d="M91 103H151" stroke="#FFD21F" strokeWidth="4" {...stroke} />
          <circle cx="79" cy="139" r="17" fill="#0C0D0C" stroke="#F2EFE6" {...stroke} />
          <circle cx="177" cy="139" r="17" fill="#0C0D0C" stroke="#F2EFE6" {...stroke} />
          <circle cx="79" cy="139" r="5" fill="#B9BBB2" />
          <circle cx="177" cy="139" r="5" fill="#B9BBB2" />
          <path d="M202 124H229M218 71V140M218 78H290V139H218M218 105H290" stroke="#B9BBB2" {...stroke} />
          <path d="M230 88H278V97H230zM230 113H278V122H230z" fill="#1D201C" stroke="#666B62" {...stroke} />
          <circle cx="229" cy="142" r="7" fill="#0C0D0C" stroke="#F2EFE6" {...stroke} />
          <circle cx="282" cy="142" r="7" fill="#0C0D0C" stroke="#F2EFE6" {...stroke} />
        </g>
      )}
      {product === 'air' && (
        <g>
          <path d="M42 143H278" stroke="#343832" {...stroke} />
          <path d="M64 126L256 42" stroke="#FFD21F" strokeDasharray="5 7" {...stroke} />
          <path d="M160 35V139M72 88H248" stroke="#B9BBB2" strokeWidth="9" {...stroke} />
          <path d="M139 61L160 45L181 61V111L160 130L139 111V61Z" fill="#1D201C" stroke="#F2EFE6" {...stroke} />
          <rect x="149" y="72" width="22" height="31" fill="#151714" stroke="#FFD21F" {...stroke} />
          {[ [78,54], [242,54], [78,122], [242,122] ].map(([x, y]) => (
            <g key={x + '-' + y}>
              <circle cx={x} cy={y} r="29" stroke="#666B62" {...stroke} />
              <circle cx={x} cy={y} r="18" stroke="#343832" {...stroke} />
              <path d={x < 160 ? 'M' + (x - 17) + ' ' + y + 'H' + (x + 17) : 'M' + (x - 17) + ' ' + y + 'H' + (x + 17)} stroke="#F2EFE6" {...stroke} />
              <circle cx={x} cy={y} r="4" fill="#B9BBB2" />
            </g>
          ))}
          <path d="M160 130V148M150 148H170" stroke="#F2EFE6" {...stroke} />
        </g>
      )}
    </svg>
  );
}

export function RobotMarker({ product, x, y }: { product: ProductId; x: number; y: number }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'} aria-hidden="true">
      <circle r="18" fill="#0C0D0C" stroke="#F2EFE6" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {product === 'h1' && <path d="M-5-9H5V-3H9V8H4V13H-4V8H-9V-3H-5V-9Z" fill="#F2EFE6" />}
      {product === 'r1' && <g fill="#F2EFE6"><rect x="-10" y="-6" width="20" height="11" /><circle cx="-7" cy="8" r="3" /><circle cx="7" cy="8" r="3" /></g>}
      {product === 'air' && <g stroke="#FFD21F" strokeWidth="2"><path d="M-12 0H12M0-12V12" /><circle r="5" fill="#0C0D0C" /><circle cx="-11" cy="-8" r="4" /><circle cx="11" cy="-8" r="4" /><circle cx="-11" cy="8" r="4" /><circle cx="11" cy="8" r="4" /></g>}
      <text x="0" y="-25" textAnchor="middle" fill="#F2EFE6" fontSize="11" fontFamily="monospace" fontWeight="700">{product.toUpperCase()}</text>
    </g>
  );
}
