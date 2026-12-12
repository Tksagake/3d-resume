export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const sections: WorkSection[] = [
  {
    id: 'music',
    no: '01',
    title: 'Music & Education',
    tagline: 'The foundation',
    items: [
      { name: 'Vivace School of Music', meta: 'Music education', link: 'https://vivaceke.co.ke' },
      { name: 'Music consultancy', meta: 'Artist and musician support' },
      { name: 'Trinity Centre No. 74255', meta: 'Examinations' },
      { name: 'MTB UK', meta: 'Music examinations' },
    ],
    footer: 'Teaching · Learning · Performance · Creative development',
  },
  {
    id: 'products',
    no: '02',
    title: 'Products & Platforms',
    tagline: 'Tools for creative work',
    items: [
      { name: 'Nzumari', meta: 'African composer workspace', link: 'https://nzumari.vivaceke.co.ke' },
      { name: 'Nzumari Studio', meta: 'Notation and composition software' },
      { name: 'Nzumari Africa Sounds', meta: 'African instrument sound library' },
    ],
    footer: 'A product ecosystem being developed under Vivace Music Consultancy',
  },
  {
    id: 'software',
    no: '03',
    title: 'Software & Systems',
    tagline: 'Building useful digital infrastructure',
    items: [
      { name: 'SemaDesk', meta: 'CRM and communications SaaS' },
      { name: 'Vivace Portal', meta: 'Music school operations', link: 'https://portal.vivaceke.co.ke' },
      { name: 'Mitihani House', meta: 'Examinations platform', link: 'https://mitihani.vivaceke.co.ke' },
    ],
    footer: 'Product thinking · Web applications · Workflows · Digital services',
  },
  {
    id: 'direction',
    no: '04',
    title: 'Ideas in Progress',
    tagline: 'Where the disciplines meet',
    items: [
      { name: 'Digital tools for Kenyan composers', meta: 'Creative infrastructure' },
      { name: 'African music preservation and distribution', meta: 'Culture and technology' },
      { name: 'Better systems for music education', meta: 'Education technology' },
    ],
    footer: 'The work is ongoing. This portfolio will grow with it.',
  },
]

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  en: {
    title: 'Selected Work & Ongoing Builds',
    closeLabel: 'Close',
    openLabel: 'Explore',
    hint: 'KEEP SCROLLING',
    awardsLabel: 'Focus',
    visitLabel: 'Visit project',
    detailPlaceholder: 'This is part of an ongoing body of work. Project notes, process and outcomes will be added as each case study is prepared.',
    phImageLabel: 'Project imagery',
    phButtonLabel: 'Project link',
    countLabel: (n) => `${n} items`,
    sections,
  },
  zh: {
    title: 'Selected Work & Ongoing Builds',
    closeLabel: 'Close',
    openLabel: 'Explore',
    hint: 'KEEP SCROLLING',
    awardsLabel: 'Focus',
    visitLabel: 'Visit project',
    detailPlaceholder: 'This is part of an ongoing body of work. Project notes, process and outcomes will be added as each case study is prepared.',
    phImageLabel: 'Project imagery',
    phButtonLabel: 'Project link',
    countLabel: (n) => `${n} items`,
    sections,
  },
}

export const SECTION_COVERS: Record<string, string> = {}
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, group) => n + group.items.length, 0)
  return 0
}
