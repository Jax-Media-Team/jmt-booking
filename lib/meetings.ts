import type { MeetingType, FormField } from './types';

const DEFAULTS = {
  bufferAfterMinutes: 15,
  slotIncrementMinutes: 15,
  minNoticeHours: 12,
  maxHorizonDays: 30,
  workingDays: [1, 2, 3, 4, 5],
  workingHourStart: 8,
  workingMinuteStart: 30,
  workingHourEnd: 17,
  workingMinuteEnd: 0,
  timezone: 'America/New_York',
  location: 'Web conferencing details provided upon confirmation.',
};

const NAME_FIELD: FormField = {
  name: 'name',
  label: 'Full name',
  type: 'text',
  required: true,
  autocomplete: 'name',
  maxLength: 200,
};
const EMAIL_FIELD: FormField = {
  name: 'email',
  label: 'Email',
  type: 'email',
  required: true,
  autocomplete: 'email',
  maxLength: 320,
};
const COMPANY_FIELD: FormField = {
  name: 'company',
  label: 'Company name',
  type: 'text',
  required: true,
  autocomplete: 'organization',
  maxLength: 200,
};
const PHONE_FIELD: FormField = {
  name: 'phone',
  label: 'Phone',
  type: 'tel',
  required: true,
  autocomplete: 'tel',
  maxLength: 32,
  placeholder: '(555) 123-4567',
};
const NOTES_FIELD_RECAP: FormField = {
  name: 'notes',
  label: "Anything you'd like us to know?",
  type: 'textarea',
  required: false,
  maxLength: 2000,
  placeholder: 'Updates, goals, questions, context — anything that helps us prep.',
};
const NOTES_FIELD_DISCOVERY: FormField = {
  name: 'notes',
  label: 'Anything else?',
  type: 'textarea',
  required: false,
  maxLength: 2000,
  placeholder: 'Anything else we should know before the call.',
};

export const MEETINGS: Record<string, MeetingType> = {
  'monthly-recap': {
    ...DEFAULTS,
    slug: 'monthly-recap',
    name: 'JMT Monthly Recap',
    description:
      'Your monthly check-in to review performance and align on what is next.',
    longDescription:
      'This monthly session is designed to review your campaign performance, walk through key results from the previous month, and align on priorities for the month ahead.',
    agenda: [
      "What worked (and what didn't)",
      'Upcoming promotions, offers, or launches',
      'New strategies or testing opportunities',
    ],
    prepNote:
      'Please come prepared with any updates from your side (e.g. business goals, seasonal changes, promotions, or product/service news), so we can make the most of our time together.',
    durationMinutes: 45,
    eventTitle: 'Monthly Recap Call w/ {company}',
    additionalFreebusyCalendars: ['michael@jaxmediateam.com'],
    additionalAttendees: ['michael@jaxmediateam.com'],
    notificationRecipients: ['pcruz@jaxmediateam.com', 'michael@jaxmediateam.com'],
    formFields: [NAME_FIELD, EMAIL_FIELD, COMPANY_FIELD, NOTES_FIELD_RECAP],
  },

  'connect': {
    ...DEFAULTS,
    slug: 'connect',
    name: 'Connect w/ Jax Media Team',
    description:
      'A 45-minute call with the JMT leadership team — Patrick, Mike (paid), Alan (SEO), plus John (development) as needed.',
    longDescription:
      'A 45-minute working session with Patrick and both JMT directors: Mike (Director of Paid Media) and Alan (Director of SEO). John (development) can join if the topic calls for it. Bring any question — strategy, campaigns, SEO, dev, or big-picture growth.',
    agenda: [
      'A quick intro on both sides',
      'What you are working on and where you want to go',
      'Where Jax Media Team fits and what would come next',
    ],
    durationMinutes: 45,
    // Alan flagged 8:30 as too early for him; /connect and /seo-team open at 9:00.
    workingHourStart: 9,
    workingMinuteStart: 0,
    eventTitle: 'Connect w/ {company} – JMT',
    additionalFreebusyCalendars: ['michael@jaxmediateam.com', 'alan.smodic@jaxmediateam.com'],
    additionalAttendees: ['michael@jaxmediateam.com', 'alan.smodic@jaxmediateam.com', 'john.darabos@jaxmediateam.com'],
    notificationRecipients: ['pcruz@jaxmediateam.com', 'michael@jaxmediateam.com', 'alan.smodic@jaxmediateam.com', 'john.darabos@jaxmediateam.com'],
    formFields: [NAME_FIELD, EMAIL_FIELD, COMPANY_FIELD, NOTES_FIELD_DISCOVERY],
  },

  'ads-team': {
    ...DEFAULTS,
    slug: 'ads-team',
    name: 'Connect w/ the Ads Team',
    description:
      'A 30-minute call with Patrick and Mike, our Director of Paid Media, to talk campaigns, spend, and creative.',
    longDescription:
      'A 30-minute working session with Patrick and Mike, our Director of Paid Media. Bring a campaign question, spend or scaling problem, or a creative brief.',
    agenda: [
      'Where you are today and what is not working',
      'What the ads team sees + would prioritize',
      'Concrete next steps',
    ],
    durationMinutes: 30,
    eventTitle: 'Ads team call w/ {company}',
    additionalFreebusyCalendars: ['michael@jaxmediateam.com'],
    additionalAttendees: ['michael@jaxmediateam.com'],
    notificationRecipients: ['pcruz@jaxmediateam.com', 'michael@jaxmediateam.com'],
    formFields: [NAME_FIELD, EMAIL_FIELD, COMPANY_FIELD, NOTES_FIELD_DISCOVERY],
  },

  'seo-team': {
    ...DEFAULTS,
    slug: 'seo-team',
    name: 'Connect w/ the SEO Team',
    description:
      'A 30-minute call with Patrick and Alan, our Director of SEO, to talk strategy, audits, or where you are stuck.',
    longDescription:
      'A 30-minute working session with Patrick and Alan, our Director of SEO. Bring an audit question, a ranking issue, or a strategy problem — we will work through it live.',
    agenda: [
      'Where you are today and what is not working',
      'What the SEO team sees + would prioritize',
      'Concrete next steps',
    ],
    durationMinutes: 30,
    // Alan flagged 8:30 as too early; /seo-team and /connect open at 9:00.
    workingHourStart: 9,
    workingMinuteStart: 0,
    eventTitle: 'SEO team call w/ {company}',
    additionalFreebusyCalendars: ['alan.smodic@jaxmediateam.com'],
    additionalAttendees: ['alan.smodic@jaxmediateam.com'],
    notificationRecipients: ['pcruz@jaxmediateam.com', 'alan.smodic@jaxmediateam.com'],
    formFields: [NAME_FIELD, EMAIL_FIELD, COMPANY_FIELD, NOTES_FIELD_DISCOVERY],
  },

  'discovery': {
    ...DEFAULTS,
    slug: 'discovery',
    name: 'JMT Discovery Call',
    description:
      'A quick intro to learn about your business, your goals, and whether we are the right fit.',
    longDescription:
      'A short, no-pressure intro to learn about your business, your marketing goals, and the challenges you are running into. If we are a fit, we will outline a few next steps.',
    agenda: [
      'Getting to know you and your business',
      'Understanding your goals and where we can help',
      'Whether Jax Media Team is the right fit',
    ],
    durationMinutes: 15,
    eventTitle: 'Discovery Call w/ {company}',
    additionalFreebusyCalendars: ['michael@jaxmediateam.com'],
    additionalAttendees: ['michael@jaxmediateam.com'],
    notificationRecipients: ['pcruz@jaxmediateam.com', 'michael@jaxmediateam.com'],
    formFields: [
      NAME_FIELD,
      EMAIL_FIELD,
      PHONE_FIELD,
      COMPANY_FIELD,
      {
        name: 'services',
        label: 'How can we help you?',
        summaryLabel: 'Services',
        type: 'checkbox',
        required: true,
        options: ['SEO', 'PPC', 'Website', 'Social Media', 'Other'],
        helperText: 'Pick anything you might be interested in — you can choose more than one.',
      },
      {
        name: 'services_other',
        label: 'What else?',
        summaryLabel: 'Services detail',
        type: 'text',
        required: true,
        maxLength: 200,
        placeholder: 'Email marketing, content, branding, etc.',
        showIf: { field: 'services', valueIncludes: ['Other'] },
      },
      {
        name: 'business_url',
        label: 'Business URL',
        summaryLabel: 'Business URL',
        type: 'url',
        required: false,
        autocomplete: 'url',
        maxLength: 500,
        placeholder: 'https://yourbusiness.com',
      },
      {
        name: 'source',
        label: 'How did you hear about us?',
        summaryLabel: 'Source',
        type: 'radio',
        required: false,
        options: ['Google', 'Referral', 'Social media', 'Other'],
      },
      {
        name: 'source_other',
        label: 'Where?',
        summaryLabel: 'Source detail',
        type: 'text',
        required: true,
        maxLength: 200,
        helperText: 'This helps us understand the return on our own marketing efforts.',
        showIf: { field: 'source', valueIncludes: ['Other'] },
      },
      NOTES_FIELD_DISCOVERY,
    ],
  },

  'patrick': {
    ...DEFAULTS,
    slug: 'patrick',
    name: 'Quick Chat w/ Patrick',
    description:
      'A quick 15-minute call directly with Patrick for anything that does not need the broader team.',
    longDescription:
      'A 15-minute 1:1 with Patrick. Good for quick questions, a check-in, or anything that does not need Mike, Alan, or John on the call.',
    durationMinutes: 15,
    eventTitle: 'Quick chat w/ {company}',
    // No additionalFreebusyCalendars, additionalAttendees, or team members on
    // notifications — intentionally Patrick-only. The baseline freebusy already
    // covers pcruz@jaxmediateam.com and patrick@cruzline.com via the env var.
    notificationRecipients: ['pcruz@jaxmediateam.com'],
    formFields: [NAME_FIELD, EMAIL_FIELD, COMPANY_FIELD, NOTES_FIELD_DISCOVERY],
  },
};

export function getMeeting(slug: string): MeetingType | null {
  return MEETINGS[slug] ?? null;
}

export function listMeetings(): MeetingType[] {
  return Object.values(MEETINGS);
}
