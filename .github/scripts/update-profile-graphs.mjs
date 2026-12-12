import { readFile, writeFile } from 'node:fs/promises'

const towerFile = 'profile-3d-contrib/profile-slate.svg'
const reviewFile = 'profile-3d-contrib/profile-reviews.svg'
const palette = ['#a6c4eb', '#86a7d1', '#688cb8', '#52749e', '#3d5a7e', '#304866']
const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const dateFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function styleTower(svg) {
  // The pinned generator marks language swatches and slices with stroke-bg.
  const swatches = palette.map((color, index) => {
    const nth = index + 1
    return `rect.stroke-bg:nth-of-type(${nth}), path.stroke-bg:nth-of-type(${nth}) { fill: ${color} !important; }`
  }).join('\n')
  const gradient = '<defs><linearGradient id="slate-background" x2="1" y2="1"><stop stop-color="#0a111d"/><stop offset="1" stop-color="#1a2c43"/></linearGradient></defs>'
  const background = /(<rect\b[^>]*\bclass=")fill-bg("[^>]*>)/

  if (!background.test(svg) || !svg.includes('</style>')) {
    throw new Error('The contribution tower SVG layout has changed')
  }

  return svg.replace('</style>', `\n${swatches}\n</style>${gradient}`)
    .replace(background, '$1fill-bg" style="fill: url(#slate-background)$2')
}

function latestMonths(now) {
  return Array.from({ length: 12 }, (_, index) => {
    const month = now.getUTCMonth() - 11 + index
    const from = new Date(Date.UTC(now.getUTCFullYear(), month, 1))
    const next = Date.UTC(now.getUTCFullYear(), month + 1, 1)
    const to = new Date(Math.min(next - 1, now.getTime()))
    return { from, to }
  })
}

async function countReviews(months) {
  const { GITHUB_TOKEN, GITHUB_REPOSITORY_OWNER, GITHUB_GRAPHQL_URL } = process.env
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY_OWNER) {
    throw new Error('The workflow requires a GitHub token and repository owner')
  }

  // Request only the monthly totals. No PR titles, URLs, or review bodies are fetched.
  const fields = months.map(({ from, to }, index) =>
    `m${index}: contributionsCollection(from: "${from.toISOString()}", to: "${to.toISOString()}") { totalPullRequestReviewContributions }`,
  ).join('\n')

  const response = await fetch(GITHUB_GRAPHQL_URL ?? 'https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `query($login: String!) { user(login: $login) { ${fields} } }`,
      variables: { login: GITHUB_REPOSITORY_OWNER },
    }),
    signal: AbortSignal.timeout(30_000),
  })

  if (!response.ok) throw new Error(`GitHub GraphQL returned HTTP ${response.status}`)
  const result = await response.json()
  if (result.errors?.length) throw new Error(result.errors[0].message)

  return months.map(({ from }, index) => {
    const count = result.data?.user?.[`m${index}`]?.totalPullRequestReviewContributions
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error(`Missing review count for ${dateFormatter.format(from)}`)
    }
    return { from, count }
  })
}

function renderReviews(reviews) {
  const max = Math.max(1, ...reviews.map(({ count }) => count))
  const description = reviews.map(({ from, count }) => `${dateFormatter.format(from)}: ${count}`).join(', ')
  const baseline = 242
  const bars = reviews.map(({ from, count }, index) => {
    const x = 73 + index * 74
    const height = count === 0 ? 0 : Math.max(3, Math.round(count * 130 / max))
    const y = baseline - height
    const fill = index === reviews.length - 1 ? '#9dbde7' : 'url(#review-bar)'

    return `<g>
      <rect x="${x - 18}" y="${y}" width="36" height="${height}" rx="4" fill="${fill}"/>
      <text x="${x}" y="${y - 8}" fill="#e6eefb" font-size="16">${count}</text>
      <text x="${x}" y="271" fill="#aec2de" font-size="16">${monthFormatter.format(from)}</text>
    </g>`
  }).join('\n    ')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 296" role="img" aria-labelledby="title desc">
  <title id="title">Pull request reviews</title>
  <desc id="desc">Monthly review counts, current month to date. ${description}.</desc>
  <defs>
    <linearGradient id="review-background" x2="1" y2="1">
      <stop stop-color="#0a111d"/>
      <stop offset="1" stop-color="#1a2c43"/>
    </linearGradient>
    <linearGradient id="review-bar" x2="0" y2="1">
      <stop stop-color="#89a9d1"/>
      <stop offset="1" stop-color="#3c587c"/>
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="959" height="295" rx="16" fill="url(#review-background)" stroke="#2c415e"/>
  <g font-family="system-ui, -apple-system, Segoe UI, sans-serif">
    <text x="38" y="44" fill="#e6eefb" font-size="27" font-weight="700">Pull request reviews</text>
    <text x="38" y="73" fill="#aec2de" font-size="17">Last 12 calendar months · current month to date</text>
  </g>
  <path d="M38 ${baseline}H922" stroke="#526b8b"/>
  <g font-family="system-ui, -apple-system, Segoe UI, sans-serif" text-anchor="middle">
    ${bars}
  </g>
</svg>
`
}

const tower = await readFile(towerFile, 'utf8')
const reviews = await countReviews(latestMonths(new Date()))
await writeFile(towerFile, styleTower(tower))
await writeFile(reviewFile, renderReviews(reviews))
