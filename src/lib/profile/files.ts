import { profile } from './profile'

const { name, role, intro, url, links } = profile

const linkList = links
    .map(({ label, href }) => `- [${label}](${href})`)
    .join('\n')

export const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    url,
    sameAs: links.map(({ href }) => href),
}

export const indexMd = {
    name: 'index.md',
    type: 'text/markdown; charset=utf-8',
    body: `# ${name}

${role}

${intro}

${linkList}
`,
}

export const schemaJson = {
    name: 'schema.json',
    type: 'application/ld+json',
    body: `${JSON.stringify(schema, null, 2)}\n`,
}

export const llmsTxt = {
    name: 'llms.txt',
    type: 'text/plain; charset=utf-8',
    body: `# ${name}

> ${role}. ${intro}

## Profiles

${linkList}

## Files

- [${indexMd.name}](${url}${indexMd.name}): The home page as Markdown
- [${schemaJson.name}](${url}${schemaJson.name}): The same details as structured data
`,
}

export const humansTxt = {
    name: 'humans.txt',
    type: 'text/plain; charset=utf-8',
    body: `/* HUMAN */

${name}
${role}
${links.map(({ label, href }) => `${label}: ${href}`).join('\n')}

/* SITE */

Built with: Next.js and vinext, on Cloudflare Workers
Typeface: Schibsted Grotesk
Source: https://github.com/jackkemmish/jackkemmish-site
Orange dots: 1. Throw it.
`,
}

export const files = [indexMd, llmsTxt, schemaJson]

export const serve = ({ type, body }: (typeof files)[number]) =>
    new Response(body, { headers: { 'Content-Type': type } })
