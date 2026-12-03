// Todo o conteúdo da clínica fica aqui. Troca aqui e o site inteiro atualiza.
// Fotos: Unsplash e Pexels (licença gratuita, uso comercial liberado), com o link direto da imagem.
// Pra usar fotos próprias, coloca em /public/images e troca pelo caminho, ex.: '/images/sala.jpg'.

const unsplash = (photo, w = 1600) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${w}&q=70`
const pexels = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const SITE = {
  // true = mostra o aviso de "conteúdo de exemplo" no rodapé. Troca pra false no site real do cliente.
  isDemo: true,

  clinic: {
    name: 'Alba Dental Studio',
    shortName: 'Alba',
    area: 'Sea Point, Cape Town',
    address: '112 Main Road, Sea Point, Cape Town, 8005',
    mapsQuery: 'Sea Point, Cape Town',
    phone: '+27 21 000 0000',
  },

  whatsapp: { number: '5519971230319' }, // só dígitos, com código do país

  email: 'hello@example.com',

  photos: {
    heroBg: unsplash('photo-1643660527071-52e37cf7c7ea', 2200), // consultório com cadeira azul (atrás do hero)
    waiting: unsplash('photo-1629909614456-6b1c5c94cecc'), // sala de espera, sofá azul
    before: unsplash('photo-1549564810-df2a9f868d1c'), // boca/dentes (antes)
    after: unsplash('photo-1663182234283-28941e7612da'), // boca/dentes (depois)
    smile: unsplash('photo-1594318223885-20dc4b889f9e'), // mulher rindo
    smile2: unsplash('photo-1586749902049-5c855d0c9d4c'), // mulher sorrindo, camisa branca
    dentist: unsplash('photo-1653508310895-62141575a3a9'), // dentista atendendo menino
    exam: unsplash('photo-1643660527071-52e37cf7c7ea'), // consultório com cadeira azul
    exam2: unsplash('photo-1684607633251-8a4a8d94ddd2'), // homem na cadeira
    room2: unsplash('photo-1643660526741-094639fbe53a'), // consultório com quadro
    kids: unsplash('photo-1653508310895-62141575a3a9'), // menino no dentista
  },


  hero: {
    kicker: 'Dentist in Sea Point',
    headline: 'Book the dentist you’ve been putting off.',
    sub: 'We run on time (mostly), we tell you the price before we pick up a tool, and nobody here will make you feel bad about the flossing.',
    next: 'Tomorrow at 09:30 is still free',
  },

  // dentista principal: aparece num card já no hero
  dentist: {
    name: 'Dr. Amara Jacobs',
    role: 'Dentist, BChD (UWC)',
    line: 'Twelve years in Sea Point. Good with nervous patients, bad at pretending flossing doesn’t matter.',
    photo: 'dentist',
  },

  // categorias e tratamentos. id do tratamento é usado no agendamento (?t=id)
  categories: [
    {
      id: 'everyday',
      name: 'Everyday care',
      blurb: 'The boring stuff that saves you from the expensive stuff.',
      items: [
        { id: 'checkup', name: 'Check-up', price: 'R 650', time: '30 min', desc: 'We look at every tooth, your gums and your bite. X-rays only if we actually need them.', photo: 'exam' },
        { id: 'clean', name: 'Clean & polish', price: 'R 750', time: '40 min', desc: 'Tartar off, stains polished, and you leave with that weird glassy feeling on your teeth.', photo: 'exam2' },
        { id: 'kids', name: 'Kids visit', price: 'R 450', time: '30 min', desc: 'Short, fun and zero lectures. First visits are mostly about sitting in the big chair.', photo: 'kids' },
      ],
    },
    {
      id: 'looks',
      name: 'Smile & looks',
      blurb: 'For when the teeth are healthy but you still hide them in photos.',
      items: [
        { id: 'whitening', name: 'Whitening', price: 'R 3 900', time: '1 h', desc: 'Done in the chair in about an hour, plus a take-home kit so it doesn’t fade by Easter.', photo: 'smile' },
        { id: 'veneers', name: 'Veneers', price: 'from R 6 500 / tooth', time: '2 visits', desc: 'Thin porcelain shells for chips, gaps or that one tooth that’s always bugged you.', photo: 'room2' },
        { id: 'bonding', name: 'Bonding', price: 'from R 1 200', time: '45 min', desc: 'Quick fix for small chips. We shape it, match the colour and you walk out the same day.', photo: 'smile2' },
      ],
    },
    {
      id: 'fix',
      name: 'Fixing things',
      blurb: 'Holes, cracks and the tooth that wakes you up at night.',
      items: [
        { id: 'filling', name: 'Fillings', price: 'from R 850', time: '45 min', desc: 'White fillings that match your teeth. Numbing first, always.', photo: 'exam' },
        { id: 'rootcanal', name: 'Root canal', price: 'from R 4 800', time: '1–2 visits', desc: 'Sounds scary, feels like a long filling. It saves the tooth and stops the throbbing.', photo: 'exam2' },
        { id: 'crown', name: 'Crowns', price: 'from R 7 200', time: '2 visits', desc: 'A cap for a tooth that’s too broken for a filling. Made to look like the ones next to it.', photo: 'room2' },
      ],
    },
    {
      id: 'bigger',
      name: 'Bigger jobs',
      blurb: 'Straightening and replacing. We plan these with you, step by step.',
      items: [
        { id: 'aligners', name: 'Clear aligners', price: 'from R 28 000', time: '6–18 months', desc: 'Invisible trays instead of metal. You see a 3D preview of the result before you commit.', photo: 'smile' },
        { id: 'implants', name: 'Implants', price: 'from R 18 500', time: '3–6 months', desc: 'A missing tooth replaced with one that’s screwed in, not glued on. Eats steak just fine.', photo: 'waiting' },
      ],
    },
    {
      id: 'urgent',
      name: 'Right now, please',
      blurb: 'We keep two slots free every morning for this.',
      items: [
        { id: 'emergency', name: 'Emergency visit', price: 'R 950', time: 'same day', desc: 'Toothache, broken tooth, swelling, knocked-out tooth. Message us and we’ll fit you in.', photo: 'exam' },
      ],
    },
  ],

  stats: [
    { value: '4.9', label: 'on Google, from 380 reviews' },
    { value: '8 min', label: 'average wait in our lounge' },
    { value: '2', label: 'emergency slots kept free every morning' },
  ],

  steps: [
    { title: 'Pick a slot', text: 'Online or on WhatsApp. We confirm within the hour on weekdays.' },
    { title: 'We look, then we talk', text: 'Scan, photos if needed, and we show you on the screen what’s going on.' },
    { title: 'Price on paper', text: 'Every option with its cost, before anything starts. Take it home and think if you want.' },
    { title: 'Done, and we remind you', text: 'A WhatsApp when your next check-up is due. That’s it, no spam.' },
  ],

  // página de sintomas
  symptoms: [
    {
      level: 'today',
      title: 'Come in today',
      text: 'Don’t wait for the weekend to see if it goes away.',
      items: [
        'Swelling in your face or jaw',
        'Pain that keeps you up at night or painkillers don’t touch',
        'A tooth got knocked out (put it in milk and come straight in)',
        'Bleeding that won’t stop after an extraction',
        'A broken tooth with a sharp edge or pain',
      ],
    },
    {
      level: 'soon',
      title: 'Book in the next week or two',
      text: 'Not an emergency, but it won’t fix itself either.',
      items: [
        'Pain when you bite down',
        'Sensitivity to hot or cold that lasts more than a few seconds',
        'Gums that bleed every time you brush',
        'A filling or crown that fell out',
        'A dark spot or hole you can see or feel with your tongue',
        'Bad breath that sticks around even after brushing',
      ],
    },
    {
      level: 'checkup',
      title: 'Mention it at your next check-up',
      text: 'Worth a chat, no rush.',
      items: [
        'Teeth looking more yellow than before',
        'Grinding or a sore jaw in the morning',
        'Small chips on the front teeth',
        'Gaps or teeth slowly moving',
        'It’s been more than a year since your last visit',
      ],
    },
  ],

  // agenda: horários por dia útil e sábado. Os "ocupados" são simbólicos (gerados), pra demo parecer real.
  schedule: {
    weekday: ['08:00', '08:30', '09:00', '09:30', '10:00', '11:00', '11:30', '13:30', '14:00', '15:00', '15:30', '16:30'],
    saturday: ['08:30', '09:00', '09:30', '10:30', '11:00', '12:00'],
    daysAhead: 28,
  },

  hours: [
    { day: 'Mon – Fri', time: '08:00 – 17:30' },
    { day: 'Saturday', time: '08:30 – 13:00' },
    { day: 'Sunday', time: 'Emergencies only' },
  ],

  faq: [
    { q: 'Do you take medical aid?', a: 'Most of them, yes. We claim for you when your scheme allows it, and if there’s a shortfall you’ll know before we start.' },
    { q: 'I’m honestly scared of dentists.', a: 'You’re not the only one. Tell us when you book and we’ll go slower, explain every step and agree on a stop signal.' },
    { q: 'Can I pay aligners monthly?', a: 'Yes. Most people split them over 12 months, no interest.' },
    { q: 'Parking?', a: 'Two bays right in front, and a public lot around the corner on Regent Road.' },
  ],
}

export const ALL_TREATMENTS = SITE.categories.flatMap((c) => c.items.map((i) => ({ ...i, category: c.id })))

export function waLink(message) {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`
}

// "Book a whitening", mas "Book fillings" (plural fica sem artigo)
export function bookLabel(name) {
  const n = name.toLowerCase()
  if (n.endsWith('s') && !n.endsWith('ss')) return `Book ${n}`
  return `Book ${/^[aeiou]/i.test(n) ? 'an' : 'a'} ${n}`
}
