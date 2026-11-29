interface Props {
  href: string;
  label: string;
  dock?: boolean;
  fullWidth?: boolean;
}

export default function KakaoLink({ href, label, dock = false, fullWidth = false }: Props) {
  const className = dock
    ? 'kakao-link kakao-link-dock'
    : `kakao-link${fullWidth ? ' full-width' : ''}`;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <svg className="kakao-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3C6.48 3 2 6.58 2 11c0 2.85 1.87 5.35 4.7 6.78L5.5 22l5.1-3.2c.46.07.93.1 1.4.1 5.52 0 10-3.58 10-8S17.52 3 12 3z" />
      </svg>
      <span className={dock ? 'floating-tooltip' : 'kakao-link-label'}>{label}</span>
      {!dock && <span className="kakao-link-arrow" aria-hidden="true">↗</span>}
    </a>
  );
}
