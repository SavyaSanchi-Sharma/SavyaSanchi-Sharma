import { readFile, writeFile } from 'node:fs/promises'

const towerFile = 'profile-3d-contrib/profile-slate.svg'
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
  const gradient = '<defs><linearGradient id="graphite-background" x2="1" y2="1"><stop stop-color="#050505"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient></defs>'
  const background = /(<rect\b[^>]*\bclass=")fill-bg("[^>]*>)/

  if (!background.test(svg) || !svg.includes('</style>')) {
    throw new Error('The contribution tower SVG layout has changed')
  }

  return svg.replace('</style>', `\n${swatches}${motion}</style>${gradient}`)
    .replace(background, '$1fill-bg" style="fill: url(#graphite-background)$2')
}

const tower = await readFile(towerFile, 'utf8')
await writeFile(towerFile, styleTower(tower))
