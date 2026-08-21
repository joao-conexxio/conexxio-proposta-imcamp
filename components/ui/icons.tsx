/**
 * Ícones inline. Nenhuma biblioteca e nenhuma requisição: são cinco desenhos,
 * e um pacote de ícones custaria mais que a página inteira.
 *
 * `currentColor` em tudo — quem manda na cor é o CSS de quem usa.
 */
type P = { className?: string; size?: number }

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export function IconeZap({ className, size = 20 }: P) {
  return (
    <svg {...base(size)} className={className} fill="currentColor" stroke="none">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91S17.5 2 12.04 2Zm5.8 14.16c-.25.69-1.44 1.32-1.99 1.37-.53.05-1.02.24-3.43-.72-2.89-1.14-4.74-4.1-4.88-4.29-.14-.19-1.17-1.56-1.17-2.98s.74-2.11 1-2.4c.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.57.81 1.99.88 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.29.29-.12.57.16.29.73 1.2 1.56 1.94 1.08.96 1.98 1.26 2.27 1.4.28.14.45.12.62-.07.17-.19.71-.83.9-1.11.19-.29.38-.24.64-.14.26.09 1.66.78 1.94.93.29.14.48.21.55.33.07.12.07.69-.18 1.38Z" />
    </svg>
  )
}

export function IconeTel({ className, size = 18 }: P) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  )
}

export function IconeSeta({ className, size = 18 }: P) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconeCheque({ className, size = 17 }: P) {
  return (
    <svg {...base(size)} className={className} strokeWidth={2.6}>
      <path d="M4 12.5 9 17.5 20 6.5" />
    </svg>
  )
}

export function IconeX({ className, size = 17 }: P) {
  return (
    <svg {...base(size)} className={className} strokeWidth={2.6}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconeRelogio({ className, size = 17 }: P) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 1.9" />
    </svg>
  )
}

export function IconeMail({ className, size = 17 }: P) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 8.1 5.6a1.6 1.6 0 0 0 1.8 0L21 7" />
    </svg>
  )
}

export function IconeInsta({ className, size = 19 }: P) {
  return (
    <svg {...base(size)} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconeFace({ className, size = 19 }: P) {
  return (
    <svg {...base(size)} className={className} fill="currentColor" stroke="none">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  )
}

/**
 * O traço de eletrocardiograma que já existe dentro do logotipo da Imcamp,
 * isolado como motivo gráfico da página.
 *
 * `pathLength={1}` normaliza o comprimento do traço para 1, o que deixa o CSS
 * animar o desenho com `stroke-dasharray:1` sem precisar medir a geometria.
 */
export function Pulso({ className, anima = false }: { className?: string; anima?: boolean }) {
  return (
    <svg
      className={`pulso${anima ? ' pulso--anima' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 240 22"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path pathLength={1} d="M0 11h74l7-8 8 17 9-24 9 30 8-15h125" />
    </svg>
  )
}
