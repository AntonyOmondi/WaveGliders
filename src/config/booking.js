import { EMAIL, WEB3FORMS_KEY } from './site';
import { PROGRAMMES } from './programmes';
import { PACKAGES } from './packages';
import { HOUSE_CALL, VENUES, venueLabel } from './venues';

export const AUDIENCES = [
  { value: 'adult', label: 'Myself (Adult)' },
  { value: 'child', label: 'My Child / Junior Swimmer' },
  { value: 'group', label: 'Family / Multiple Swimmers' },
];

export const LEVELS = ['Complete Beginner', 'Developing Swimmer', 'Intermediate', 'Competitive / Masters'];

export const VENUE_OPTIONS = [...VENUES.map(venueLabel), HOUSE_CALL];

// Keys identify one entry of the "Programme / Package" dropdown.
export const programmeKey = (id) => `programme-${id}`;
export const packageKey = (id, option = 'any') => `package-${id}-${option}`;

const ADULT_FOUR_PACK = packageKey(1, 1);

export const SELECTION_GROUPS = [
  {
    label: 'Swim Programmes',
    options: PROGRAMMES.map((p) => ({
      key: programmeKey(p.id),
      label: p.title,
      price: p.price ? `Ksh. ${p.price} ${p.duration.toLowerCase()}` : `Price on request (${p.duration.toLowerCase()})`,
    })),
  },
  ...PACKAGES.map((pkg) => ({
    label: pkg.title,
    options: [
      ...pkg.options.map((o, i) => ({
        key: packageKey(pkg.id, i),
        label: o.label,
        price: `Ksh. ${o.price}${o.unit ? ` per ${o.unit}` : ''}`,
        juniorOnly: o.juniorOnly,
      })),
      { key: packageKey(pkg.id, 'monthly'), label: 'Monthly Unlimited', price: `Ksh. ${pkg.monthly.price} per ${pkg.monthly.unit}` },
      { key: packageKey(pkg.id), label: 'Help me choose a pack', price: `From Ksh. ${pkg.options[0].price}${pkg.options[0].unit ? ` per ${pkg.options[0].unit}` : ''}` },
    ].map((o) => ({ ...o, group: pkg.title })),
  })),
];

export const findSelection = (key) => SELECTION_GROUPS.flatMap((g) => g.options).find((o) => o.key === key);

// Junior-only rates are not offered to adults; move them to the adult 4-session pack.
export const selectionFor = (audience, key) =>
  audience === 'adult' && findSelection(key)?.juniorOnly ? ADULT_FOUR_PACK : key;

export const QUIZ_STEPS = [
  {
    id: 'audience',
    question: 'Who is this swimming journey for?',
    options: [
      { value: 'adult', label: 'Myself', hint: 'Adult beginner or fitness / lap swimmer' },
      { value: 'child', label: 'My child / Junior swimmer' },
      { value: 'group', label: 'A group', hint: 'Siblings or teammates wanting to train together' },
    ],
  },
  {
    id: 'goal',
    question: 'What is your main goal in the water?',
    options: [
      { value: 'learn', label: 'Overcome fear / learn how to float and swim safely from scratch' },
      { value: 'compete', label: 'Refine my strokes, build speed, and train for competitive galas' },
      { value: 'private', label: 'Flexible 1-on-1 attention to improve rapidly at my own pace' },
      { value: 'fitness', label: 'Consistent weekly fitness and technique improvement with others' },
    ],
  },
  {
    id: 'frequency',
    question: 'How often do you want to train?',
    options: [
      { value: 'single', label: 'Just trying it out', hint: 'Single session' },
      { value: 'few', label: 'A few times a month', hint: '4-session or 9-session package' },
      { value: 'serious', label: 'Serious progress', hint: '12-session package' },
      { value: 'unlimited', label: 'Unlimited access for maximum results', hint: 'Monthly Unlimited — Ksh. 15,000' },
    ],
  },
];

// Step 1 + step 3 -> dropdown entries. The first is recommended, any others are alternatives.
// The 9-session pack only exists for groups, and adults use the 12-session pack
// from Individual Swimmer Packages.
const PACKAGE_MATRIX = {
  adult: { single: [packageKey(1, 0)], few: [ADULT_FOUR_PACK], serious: [packageKey(2, 2)], unlimited: [packageKey(1, 'monthly')] },
  child: { single: [packageKey(2, 0)], few: [packageKey(2, 1)], serious: [packageKey(2, 2)], unlimited: [packageKey(2, 'monthly')] },
  group: { single: [packageKey(3, 0)], few: [packageKey(3, 1), packageKey(3, 2)], serious: [packageKey(3, 3)], unlimited: [packageKey(3, 'monthly')] },
};

const programmeTitle = (id) => PROGRAMMES.find((p) => p.id === id).title;

function recommendProgramme(audience, goal) {
  if (goal === 'compete') return programmeTitle(1);
  if (goal === 'private') return programmeTitle(4);
  if (audience === 'child') return programmeTitle(2);
  if (audience === 'adult') return programmeTitle(3);
  return `${programmeTitle(2)} or ${programmeTitle(3)}`; // groups can be juniors or adults
}

const quizLabel = (stepId, value) =>
  QUIZ_STEPS.find((s) => s.id === stepId).options.find((o) => o.value === value).label;

export function recommend({ audience, goal, frequency }) {
  return {
    programme: recommendProgramme(audience, goal),
    packages: PACKAGE_MATRIX[audience][frequency].map(findSelection),
    goal: quizLabel('goal', goal),
    frequency: quizLabel('frequency', frequency),
  };
}

export function bookingMessage(form, quiz) {
  const choice = findSelection(form.selection);
  const rows = [
    ['Booking for', AUDIENCES.find((a) => a.value === form.audience)?.label],
    ['Swimmer', form.swimmer],
    ['Parent / Guardian', form.audience === 'adult' ? '' : form.guardian],
    ['Phone / WhatsApp', form.phone],
    ['Email', form.email],
    ['Programme / Package', [choice.group, choice.label].filter(Boolean).join(' - ')],
    ['Price', choice.price],
    ['Quiz: suggested programme', quiz?.programme],
    ['Quiz: main goal', quiz?.goal],
    ['Quiz: how often', quiz?.frequency],
    ['Current level', form.level],
    ['Preferred venue', form.venue],
    ['Days, times and notes', form.notes],
  ];
  const lines = rows.filter(([, v]) => v?.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  return ["Hi Wave Gliders, I'd like to make a booking.", '', ...lines].join('\n');
}

export const bookingSubject = (form) => `Booking request: ${form.swimmer.trim()}`;

export const bookingMailto = (form, message) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(bookingSubject(form))}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`;

// Emails the booking to the club. Throws if it could not be delivered to the form service.
export async function emailBooking(form, message) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    keepalive: true, // finish sending even if WhatsApp takes over the page
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: bookingSubject(form),
      from_name: 'Wave Gliders website',
      ...(form.email.trim() ? { replyto: form.email.trim() } : {}),
      message,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.message || 'Email failed');
}
