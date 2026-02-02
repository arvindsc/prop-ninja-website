import type { CollectionConfig } from 'payload'

export const Suburbs: CollectionConfig = {
  slug: 'suburbs',
  admin: {
    useAsTitle: 'suburbName',
    defaultColumns: ['suburbName', 'state', 'postcode', 'scorecard.boomScore'],
  },
  fields: [
    {
      name: 'suburbName',
      type: 'text',
      required: true,
    },
    {
      name: 'state',
      type: 'select',
      required: true,
      options: [
        { label: 'New South Wales', value: 'NSW' },
        { label: 'Victoria', value: 'VIC' },
        { label: 'Queensland', value: 'QLD' },
        { label: 'South Australia', value: 'SA' },
        { label: 'Western Australia', value: 'WA' },
        { label: 'Tasmania', value: 'TAS' },
        { label: 'Australian Capital Territory', value: 'ACT' },
        { label: 'Northern Territory', value: 'NT' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'postcode',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'e.g., parramatta-nsw-2150',
      },
    },
    {
      name: 'shortSummary',
      type: 'textarea',
      maxLength: 300,
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'keyMetrics',
      type: 'group',
      fields: [
        { name: 'medianPrice', type: 'number', label: 'Median Price ($)' },
        { name: 'medianRent', type: 'number', label: 'Median Rent ($/week)' },
        { name: 'yield', type: 'number', label: 'Yield (%)' },
        { name: 'growth12m', type: 'number', label: '12-Month Growth (%)' },
        { name: 'vacancyRate', type: 'number', label: 'Vacancy Rate (%)' },
        { name: 'daysOnMarket', type: 'number', label: 'Days on Market' },
        { name: 'supplyIndex', type: 'number', label: 'Supply Index (0-100)' },
        { name: 'demandIndex', type: 'number', label: 'Demand Index (0-100)' },
        { name: 'affordabilityIndex', type: 'number', label: 'Affordability Index (0-100)' },
      ],
    },
    {
      name: 'scorecard',
      type: 'group',
      fields: [
        {
          name: 'boomScore',
          type: 'number',
          min: 0,
          max: 100,
          label: 'Boom Score (0-100)',
        },
        {
          name: 'riskScore',
          type: 'number',
          min: 0,
          max: 100,
          label: 'Risk Score (0-100)',
        },
        {
          name: 'stabilityScore',
          type: 'number',
          min: 0,
          max: 100,
          label: 'Stability Score (0-100)',
        },
        {
          name: 'rationale',
          type: 'richText',
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text', maxLength: 60 },
        { name: 'metaDescription', type: 'textarea', maxLength: 160 },
      ],
    },
  ],
}
