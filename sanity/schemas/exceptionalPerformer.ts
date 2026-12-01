import { defineField, defineType } from 'sanity'

const partsLabel = (parts?: string[]) => {
  const sorted = [...new Set(parts ?? [])].sort()
  if (sorted.length === 0) return '? parts'
  if (['1', '2', '3'].every((n) => sorted.includes(n))) return 'All Parts'
  return `${sorted.length > 1 ? 'Parts' : 'Part'} ${sorted.join(' & ')}`
}

/**
 * "Some exceptional performances by our candidates".
 *
 * Candidates who cleared every part of a certification unusually fast
 * (e.g. all three CIA parts in 3-8 months). Shown on /success.
 */
export default defineType({
  name: 'exceptionalPerformer',
  title: 'Exceptional Performance',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      description: 'Shown as a circular avatar. A placeholder icon is used if left empty.',
    }),
    defineField({
      name: 'certification',
      title: 'Certification',
      type: 'string',
      initialValue: 'CIA',
      validation: (Rule) => Rule.required(),
      description: 'e.g. CIA, CISA',
    }),
    defineField({
      name: 'partsCleared',
      title: 'Parts Cleared',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Part 1', value: '1' },
          { title: 'Part 2', value: '2' },
          { title: 'Part 3', value: '3' },
        ],
        layout: 'grid',
      },
      initialValue: ['1', '2', '3'],
      validation: (Rule) => Rule.required().min(1).unique(),
      description: 'Tick every part cleared. All three ticked shows "All Parts"; otherwise the card names the parts, e.g. "Parts 1 & 3".',
    }),
    defineField({
      name: 'monthsToClear',
      title: 'Months Taken to Clear All Parts',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).max(36),
      description: 'Shown as the big "Time to clear" number on the card. Decimals like 3.5 are allowed.',
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      description: 'e.g. India, UAE, Saudi Arabia, Nigeria',
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
    }),
    defineField({
      name: 'designation',
      title: 'Designation',
      type: 'string',
    }),
    defineField({
      name: 'quote',
      title: 'Short Quote',
      type: 'text',
      rows: 3,
      description: 'Optional. One or two sentences from the candidate.',
      validation: (Rule) => Rule.max(300),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
      description: 'Lower number appears first',
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Fastest First', name: 'fastest', by: [{ field: 'monthsToClear', direction: 'asc' }] },
  ],
  preview: {
    select: {
      title: 'name',
      certification: 'certification',
      parts: 'partsCleared',
      months: 'monthsToClear',
      country: 'country',
      media: 'photo',
    },
    prepare({ title, certification, parts, months, country, media }) {
      return {
        title: title || 'Unnamed',
        subtitle: `${certification || ''} · ${partsLabel(parts)} in ${months ?? '?'} months${country ? ` · ${country}` : ''}`,
        media,
      }
    },
  },
})
