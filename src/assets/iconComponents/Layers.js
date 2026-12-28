/**
 * Draw the decorative React illustration on the home page.
 *
 * @param {object} props - Illustration properties.
 * @param {string} [props.className] - CSS class for sizing and positioning the illustration.
 * @returns {React.JSX.Element} An inline SVG hidden from assistive technology.
 */
export default function Layers({ className }) {
  return (
    <svg className={className} viewBox="0 0 480 320" aria-hidden="true">
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="currentColor" opacity=".25" />
        </pattern>
        <linearGradient id="surface" x2=".85" y2="1">
          <stop stopColor="#ff885c" />
          <stop offset=".55" stopColor="#ff532d" />
          <stop offset="1" stopColor="#ff3614" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#ff6a39" />
          <stop offset=".48" stopColor="#f23b12" />
          <stop offset=".52" stopColor="#cd290c" />
          <stop offset="1" stopColor="#fa4923" />
        </linearGradient>
        <linearGradient id="silver">
          <stop stopColor="#fff" />
          <stop offset=".49" stopColor="#e7e6e5" />
          <stop offset=".52" stopColor="#c6c5c3" />
          <stop offset="1" stopColor="#f4f3f2" />
        </linearGradient>
        <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <path id="face" d="M-126 -7 -15 -63Q0 -70 15 -63L126 -7Q140 0 126 7L15 63Q0 70 -15 63L-126 7Q-140 0 -126 -7Z" />
        <path id="side" d="M-133 0V14Q-133 18 -126 21L-15 77Q0 84 15 77L126 21Q133 18 133 14V0Z" />
      </defs>
      <rect width="480" height="320" fill="url(#dots)" />
      <g transform="translate(240 108)">
        <path
          d="M-226 -54 197 158M226 -54 -197 158M-220 104 80 -46M220 104 -80 -46"
          fill="none"
          stroke="currentColor"
          strokeDasharray="4 5"
          opacity=".3"
        />
        {[-180, 180].map((x) => (
          <path key={x} d={`M${x} 9v12m-6 -6h12`} stroke="#ff5024" strokeWidth="2" />
        ))}
        <use href="#face" y="124" filter="url(#blur)" opacity=".16" />
        {[96, 48, 0].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <use href="#side" fill={y ? 'url(#silver)' : 'url(#edge)'} stroke={y ? '#bab8b5' : '#ed461c'} />
            <use href="#face" fill={y ? '#fafaf9' : 'url(#surface)'} stroke={y ? '#cbc9c6' : '#ff9571'} />
            {y > 0 && (
              <use
                href="#face"
                transform="translate(0 -15) scale(.88)"
                fill={y === 48 ? '#ff642e' : '#525150'}
                filter="url(#blur)"
                opacity=".28"
              />
            )}
          </g>
        ))}
        <g transform="scale(1 .62)" stroke="white" strokeWidth="5" fill="none">
          {[0, 60, 120].map((angle) => (
            <ellipse key={angle} rx="69" ry="26" transform={`rotate(${angle})`} />
          ))}
          <circle r="8" fill="white" />
        </g>
      </g>
    </svg>
  );
}
