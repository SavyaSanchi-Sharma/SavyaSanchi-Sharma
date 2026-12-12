import { readFile, writeFile } from 'node:fs/promises'

const towerFile = 'profile-3d-contrib/profile-arch-terminal.svg'
const palette = ['#d6d6d6', '#b6b6b6', '#9b9b9b', '#7d7d7d', '#616161', '#474747']

function styleTower(svg) {
  // The pinned generator marks language swatches and slices with stroke-bg.
  const swatches = palette.map((color, index) => {
    const nth = index + 1
    return `rect.stroke-bg:nth-of-type(${nth}), path.stroke-bg:nth-of-type(${nth}) { fill: ${color} !important; }`
  }).join('\n')
  const motion = `
@media (prefers-reduced-motion: no-preference) {
  g > rect:is(.cont-top-1, .cont-top-2, .cont-top-3, .cont-top-4) {
    animation: tower-shimmer 6s ease-in-out infinite;
  }
  g:nth-child(4n + 2) > [class^="cont-top-"] { animation-delay: -1.5s; }
  g:nth-child(4n + 3) > [class^="cont-top-"] { animation-delay: -3s; }
  g:nth-child(4n + 4) > [class^="cont-top-"] { animation-delay: -4.5s; }

  @keyframes tower-shimmer {
    22%, 28% { fill: #d4d4d4; }
  }
}
`
  const gradient = '<defs><linearGradient id="graphite-background" x2="1" y2="1"><stop stop-color="#080a0d"/><stop offset="1" stop-color="#17191d"/></linearGradient></defs>'
  const background = /(<rect\b[^>]*\bclass=")fill-bg("[^>]*>)/

  if (!background.test(svg) || !svg.includes('</style>')) {
    throw new Error('The contribution tower SVG layout has changed')
  }

  return svg.replace('</style>', `\n${swatches}${motion}</style>${gradient}`)
    .replace(background, '$1fill-bg" style="fill: url(#graphite-background)$2')
}

function frameTower(svg) {
  const body = svg.match(/^<svg\b[^>]*\bviewBox="0 0 1280 850"[^>]*>([\s\S]*)<\/svg>\s*$/)
  if (!body) throw new Error('The contribution tower SVG dimensions have changed')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="998" viewBox="0 0 1280 998" role="img" aria-labelledby="tower-title">
  <title id="tower-title">GitHub contribution calendar and activity radar in an Arch Linux terminal</title>
  <defs>
    <clipPath id="tower-window"><rect x="1" y="1" width="1278" height="996" rx="18"/></clipPath>
    <clipPath id="tower-command"><rect class="tower-type" x="0" y="-27" width="500" height="36"/></clipPath>
  </defs>
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .tower-type {
        transform-box: fill-box;
        transform-origin: left center;
        animation: tower-type 950ms steps(33, end) both;
      }
      .tower-caret { animation: tower-cursor 950ms steps(33, end) both, tower-caret 800ms step-end 950ms infinite; }
      .tower-output { animation: tower-output 550ms ease-out 950ms both; }
      @keyframes tower-type { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      @keyframes tower-cursor { from { transform: translateX(-500px); } to { transform: translateX(0); } }
      @keyframes tower-caret { 50% { opacity: 0; } }
      @keyframes tower-output {
        from { opacity: 0; translate: 0 14px; }
        to { opacity: 1; translate: 0 0; }
      }
    }
  </style>
  <rect x="0.5" y="0.5" width="1279" height="997" rx="19" fill="#080a0d" stroke="#363940"/>
  <g clip-path="url(#tower-window)">
    <g class="tower-output" transform="translate(0 148)">${body[1]}</g>
    <rect width="1280" height="48" fill="#14161a"/>
    <path d="M0 48.5h1280" stroke="#303339"/>
    <circle cx="26" cy="24" r="5" fill="#454545"/>
    <circle cx="44" cy="24" r="5" fill="#6b6b6b"/>
    <circle cx="62" cy="24" r="5" fill="#a6a6a6"/>
    <g style="font-family: ui-monospace, Consolas, monospace" fill="#d7d7d7">
      <text x="640" y="30" text-anchor="middle" font-size="20" fill="#b7b7b7" style="font-family: inherit">archlinux</text>
      <path d="M73 80H34V114H61" fill="none" stroke="#949da9" stroke-width="1.5"/>
      <text x="75" y="88" font-size="25" fill="#949da9" textLength="990" lengthAdjust="spacingAndGlyphs" style="font-family: inherit">(<tspan fill="#a8beb0">guy_who_likes_to_code@archlinux</tspan>)-[<tspan fill="#aebcd2">~/github/SavyaSanchi-Sharma (main)</tspan>]</text>
      <text x="63" y="123" font-size="25" fill="#a8beb0" style="font-family: inherit">$</text>
      <g transform="translate(86 123)">
        <text font-size="25" textLength="500" lengthAdjust="spacingAndGlyphs" clip-path="url(#tower-command)" style="font-family: inherit">gh api graphql --input query.json</text>
        <rect class="tower-caret" x="503" y="-19" width="11" height="22" rx="1" fill="#bdbdbd"/>
      </g>
    </g>
  </g>
</svg>
`
}

const tower = await readFile(towerFile, 'utf8')
await writeFile(towerFile, frameTower(styleTower(tower)))
