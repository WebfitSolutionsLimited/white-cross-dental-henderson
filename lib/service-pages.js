// Content for the individual service landing pages (SEO phase 2).
// Everything here restates what the clinic already publishes on /dental-services,
// /acc-dental-injuries and /contact-us. Do not add claims the clinic hasn't confirmed.

export const SERVICE_PAGES = [
  {
    slug: 'dental-check-ups',
    anchor: 'consultation-examination',
    title: 'Dental Check-ups Henderson',
    h1: 'Dental check-ups and cleans in Henderson',
    description: 'Dental check-up with 2 x-rays from $80 at White Cross Dental Henderson on Lincoln Road. Check-up and clean from $150. Open 7 days, book online.',
    image: '/images/consultation-user.png',
    intro: 'A regular check-up is the best way to keep on top of your oral health and catch problems early, when treatment is simpler and costs less.',
    sections: [
      ['What a check-up includes', 'Your dentist examines your teeth and gums, takes x-rays where needed and explains anything they find. If you need further treatment, we can give you a written cost estimate to take away, listing everything you may need.'],
      ['Consultations for a specific problem', 'If something is bothering you, a consultation is a good place to start. Our dentists listen to your concerns and advise on any treatment that may be appropriate.'],
      ['How often should I have a check-up?', 'A full check-up every 6 to 12 months is the best preventative measure and helps you keep on top of your oral hygiene.']
    ],
    prices: [
      ['Check-up, including 2 x-rays', '$80'],
      ['Check-up and basic clean, including 2 x-rays', 'from $150'],
      ['Clean', '$120–$200']
    ],
    priceNote: 'Clean prices vary depending on staining and tartar. We see patients aged 18 and under for accidents only.',
    faqs: [
      ['How much is a dental check-up in Henderson?', 'A check-up including 2 x-rays is $80. A check-up and basic clean including 2 x-rays starts from $150.'],
      ['Do you see children for check-ups?', 'We see patients aged 18 and under for accidents only. Children can usually get free basic dental care through the Community Oral Health Service until they turn 18.'],
      ['Can I book a check-up on the weekend?', 'Yes. We are open Saturday 8 am to 5 pm and Sunday 8 am to 4 pm, as well as weekday evenings (until 7 pm Monday to Thursday, 6:30 pm Friday).']
    ],
    related: ['fillings-and-crowns', 'weekend-dentist', 'winz-dental-quotes']
  },
  {
    slug: 'root-canal-treatment',
    anchor: 'endodontic-root-therapy',
    title: 'Root Canal Treatment Henderson',
    h1: 'Root canal treatment in Henderson',
    description: 'Root canal treatment at White Cross Dental Henderson to save an infected or damaged tooth and avoid extraction. Lincoln Road, open 7 days.',
    image: '/images/root-canal-user.png',
    intro: 'If decay has reached the nerve of a tooth, root canal treatment may save the tooth and avoid the need for an extraction.',
    sections: [
      ['What is root canal treatment?', 'Endodontics is the area of dentistry concerned with the inside of the tooth: the nerve, or pulp. Root canal treatment removes the damaged or infected nerve so the tooth can be kept.'],
      ['Will it hurt?', 'Our dentists are experienced in root canal treatment and use techniques that minimise pain and discomfort.'],
      ['How much does it cost?', 'Root canal treatment varies in price depending on which tooth needs treatment. Your dentist will examine the tooth and give you a cost estimate before treatment starts.']
    ],
    faqs: [
      ['How do I know if I need a root canal?', 'Ongoing toothache, sensitivity that lingers, or swelling around a tooth can be signs the nerve is affected. Your dentist will examine the tooth and take x-rays to confirm.'],
      ['Is root canal treatment better than an extraction?', 'Where possible, keeping your natural tooth is usually the better long-term option. Your dentist will explain both options and their costs.'],
      ['Can ACC help with a root canal?', 'If the tooth was damaged in an accident, ACC may contribute. Root canal treatment needs ACC approval before it starts; we can talk you through this.']
    ],
    related: ['emergency-dentist', 'fillings-and-crowns', 'tooth-extraction']
  },
  {
    slug: 'tooth-extraction',
    anchor: 'surgical',
    title: 'Tooth Extraction Henderson',
    h1: 'Tooth extractions and wisdom teeth removal in Henderson',
    description: 'Gentle tooth extractions and wisdom teeth removal at White Cross Dental Henderson, with sedation available. Lincoln Road, West Auckland. Open 7 days.',
    image: '/images/surgical-user.png',
    intro: 'Sometimes a tooth needs to come out because it is heavily decayed or broken. We can cater for extractions safely and gently, from loose teeth to impacted wisdom teeth.',
    sections: [
      ['Wisdom teeth', 'We can remove impacted wisdom teeth and can organise sedation where required, including intravenous (IV) sedation for more difficult surgical cases.'],
      ['Aftercare', 'Our experienced nurses give you all the information you need for looking after the area after your extraction.'],
      ['Filling the gap', 'After an extraction you may want to replace the tooth. Your dentist can recommend an appropriate option, which may be a plastic partial denture, a metal denture, an implant or a bridge.']
    ],
    faqs: [
      ['Do you offer sedation for extractions?', 'Yes. We can organise sedation where required, including IV sedation for nervous patients and difficult wisdom tooth removal.'],
      ['Can I get a tooth out urgently?', 'If you are in pain, call us on (09) 837-2915 and we will find you the next available appointment.'],
      ['Can I get a WINZ quote for an extraction?', 'Yes. We work with Work and Income New Zealand and can provide quotes for eligible patients.']
    ],
    related: ['iv-sedation', 'dentures', 'winz-dental-quotes']
  },
  {
    slug: 'dentures',
    anchor: 'dentures',
    title: 'Dentures Henderson',
    h1: 'Dentures in Henderson',
    description: 'Natural-looking full and partial dentures at White Cross Dental Henderson on Lincoln Road. Talk to our dentists about replacing missing teeth. Open 7 days.',
    image: '/images/dentures-user.png',
    intro: 'Dentures are removable appliances that replace missing teeth and help restore both how your smile looks and how well you can eat and speak.',
    sections: [
      ['Modern dentures', 'Today’s dentures look more natural than ever, supporting your smile and facial structure and giving you a boost in confidence.'],
      ['Partial and full dentures', 'Depending on how many teeth you are missing, your dentist may recommend a plastic partial denture, a metal denture or a full denture.'],
      ['Other ways to replace teeth', 'A bridge or an implant may also be an option. We work with a periodontist to organise implants where suitable.']
    ],
    faqs: [
      ['How much do dentures cost?', 'The cost depends on the type of denture you need. Your dentist will give you a cost estimate after an examination.'],
      ['Can I get a WINZ quote for dentures?', 'Yes. We work with Work and Income New Zealand and can provide quotes for eligible patients.'],
      ['Can you fix or adjust my dentures?', 'Call us on (09) 837-2915 to talk about your dentures and we will advise on the next step.']
    ],
    related: ['tooth-extraction', 'winz-dental-quotes', 'cosmetic-dentistry']
  },
  {
    slug: 'fillings-and-crowns',
    anchor: 'restorative',
    title: 'Fillings & Crowns Henderson',
    h1: 'Fillings and crowns in Henderson',
    description: 'White (composite) and silver fillings, and ceramic, porcelain and gold crowns at White Cross Dental Henderson on Lincoln Road. Open 7 days.',
    image: '/images/restorative-user.png',
    intro: 'Restorative dentistry rebuilds broken or worn teeth and repairs teeth affected by decay, using fillings or crowns.',
    sections: [
      ['Fillings', 'We provide composite (white) and amalgam (silver) fillings. Fillings found at an early stage can significantly reduce cost and may avoid the need for root canal treatment.'],
      ['Crowns', 'A crown may be needed where a tooth has been heavily restored before, or is cracked or broken. We provide ceramic, porcelain and gold crowns.'],
      ['Cost', 'The cost of a filling depends on the tooth, the size of the filling and the type recommended. Crown costs depend on the tooth and the material. Your dentist will explain the options and costs first.']
    ],
    faqs: [
      ['Do you do white fillings?', 'Yes. We provide composite (white) fillings as well as amalgam (silver) fillings.'],
      ['When do I need a crown instead of a filling?', 'A crown is often recommended when a tooth is cracked, broken or already heavily filled. Your dentist will advise which is right for you.'],
      ['I lost a filling. Can you see me soon?', 'Call us on (09) 837-2915. We are open seven days and will find you the next available appointment.']
    ],
    related: ['dental-check-ups', 'root-canal-treatment', 'emergency-dentist']
  },
  {
    slug: 'cosmetic-dentistry',
    anchor: 'cosmetic',
    title: 'Cosmetic Dentistry Henderson',
    h1: 'Cosmetic dentistry in Henderson',
    description: 'Teeth whitening, veneers, crowns and dentures at White Cross Dental Henderson. Book a cosmetic consultation on Lincoln Road, West Auckland.',
    image: '/images/cosmetic-user.png',
    intro: 'We provide a full range of cosmetic dentistry, from tooth whitening to veneers, crowns and dentures.',
    sections: [
      ['Start with a consultation', 'The best first step is a consultation with one of our dentists. Prices vary considerably depending on which treatment suits you, so we will talk through the options and costs.'],
      ['Treatments we offer', 'Tooth whitening, veneers, crowns and dentures, planned around your goals and the health of your teeth.']
    ],
    faqs: [
      ['How much does teeth whitening cost?', 'Cosmetic treatment costs vary depending on what is right for you. Your dentist will give you a quote at your consultation.'],
      ['Do you do veneers?', 'Yes. Book a consultation and your dentist will tell you whether veneers are a good option for you.']
    ],
    related: ['fillings-and-crowns', 'dentures', 'dental-check-ups']
  },
  {
    slug: 'iv-sedation',
    anchor: 'special-services-interests',
    title: 'IV Sedation Dentist Henderson',
    h1: 'IV sedation for nervous patients in Henderson',
    description: 'Nervous about the dentist? White Cross Dental Henderson offers intravenous (IV) sedation for anxious patients and difficult wisdom tooth removal.',
    image: '/images/special-user.png',
    intro: 'If dental visits make you anxious, you are not alone. We offer intravenous (IV) sedation for nervous patients.',
    sections: [
      ['When IV sedation is used', 'IV sedation can help nervous patients get the treatment they need, and may also be required for difficult surgical wisdom tooth removal.'],
      ['Talk to us first', 'Call us on (09) 837-2915 or book a consultation, and your dentist will explain whether sedation is suitable for you and what it involves.']
    ],
    faqs: [
      ['Is IV sedation available for wisdom teeth?', 'Yes. IV sedation may be used for difficult surgical wisdom tooth removal.'],
      ['How do I find out if sedation is right for me?', 'Book a consultation. Your dentist will discuss your health, the treatment you need and whether sedation is suitable.']
    ],
    related: ['tooth-extraction', 'dental-check-ups', 'root-canal-treatment']
  },
  {
    slug: 'weekend-dentist',
    anchor: null,
    title: 'Weekend Dentist West Auckland',
    h1: 'Weekend dentist in Henderson, West Auckland',
    description: 'Dentist open Saturday 8am–5pm and Sunday 8am–4pm on Lincoln Road, Henderson. Weekdays until 7pm (Fri 6:30pm). Book online or call (09) 837-2915.',
    image: '/images/hero-user.png',
    intro: 'Can’t get to the dentist during the working week? White Cross Dental Henderson is open seven days, including Saturday and Sunday.',
    sections: [
      ['Our weekend hours', 'Saturday 8 am to 5 pm and Sunday 8 am to 4 pm. On weekdays we are open 8 am to 7 pm (Friday until 6:30 pm), and we are open on public holidays, though times may vary.'],
      ['Weekend dental emergencies', 'Toothache, a broken tooth or a dental injury at the weekend? Call us and we will find you the next available appointment. We are ACC registered for accident-related injuries.'],
      ['Easy to reach', 'We are at 131 Lincoln Road, Henderson, behind McDonald’s and next to Westcare Whitecross Accident and Medical, with easy access from Te Atatu, New Lynn, Glen Eden and Massey.']
    ],
    faqs: [
      ['Are you open on Sundays?', 'Yes, Sunday 8 am to 4 pm.'],
      ['Are you open on public holidays?', 'Yes, we are open on public holidays, though times may vary. Call (09) 837-2915 to check.'],
      ['Can I book a weekend appointment online?', 'Yes. Online booking is available 24/7.']
    ],
    related: ['emergency-dentist', 'dental-check-ups', 'acc-dental-injuries']
  },
  {
    slug: 'winz-dental-quotes',
    anchor: 'general',
    title: 'WINZ Dental Quotes Henderson',
    h1: 'WINZ dental quotes in Henderson',
    description: 'White Cross Dental Henderson works with Work and Income New Zealand and provides WINZ dental quotes for eligible patients. Lincoln Road, open 7 days.',
    image: '/images/general-user.png',
    intro: 'We work with Work and Income New Zealand (WINZ) and can provide dental treatment quotes for beneficiaries and other eligible patients.',
    sections: [
      ['How it works', 'Book an appointment and let us know you need a WINZ quote. Your dentist examines your teeth, explains the treatment you need and we prepare a written quote you can take to Work and Income.'],
      ['Treatments we can quote for', 'Check-ups, fillings, extractions, root canal treatment, dentures and other general dental treatment.']
    ],
    faqs: [
      ['Do you provide WINZ quotes?', 'Yes. We work with Work and Income New Zealand and can provide quotes to eligible patients.'],
      ['How do I get a WINZ dental quote?', 'Book online or call (09) 837-2915 and tell us you need a WINZ quote. We will examine your teeth and prepare the quote.']
    ],
    related: ['dental-check-ups', 'tooth-extraction', 'dentures']
  }
];

SERVICE_PAGES.push({
  slug: 'dentist-west-auckland',
  anchor: null,
  title: 'Dentist West Auckland',
  h1: 'Your dentist in West Auckland',
  description: 'White Cross Dental Henderson on Lincoln Road is a 7-day dentist for West Auckland, close to Te Atatu, New Lynn, Glen Eden and Massey. Book online 24/7.',
  image: '/images/about-user.png',
  intro: 'White Cross Dental Henderson on Lincoln Road looks after patients from right across West Auckland, seven days a week.',
  sections: [
    ['Where we are', 'We are at 131 Lincoln Road, Henderson, Auckland 0610, behind McDonald\u2019s and next to Westcare Whitecross Accident and Medical. Patients come to us from Te Atatu, New Lynn, Glen Eden, Massey and across West Auckland.'],
    ['Open seven days', 'Monday to Thursday 8 am to 7 pm, Friday 8 am to 6:30 pm, Saturday 8 am to 5 pm and Sunday 8 am to 4 pm. We are open on public holidays, though times may vary.'],
    ['What we offer', 'Check-ups and cleans, emergency dental care, ACC dental injuries, root canal treatment, fillings and crowns, extractions and wisdom teeth, dentures, cosmetic dentistry and IV sedation. We also provide WINZ quotes.']
  ],
  faqs: [
    ['Which suburbs do you serve?', 'Patients visit us from Henderson, Te Atatu, New Lynn, Glen Eden, Massey and across West Auckland.'],
    ['Do you take emergency patients from West Auckland?', 'Yes. Call (09) 837-2915 and we will find you the next available appointment.'],
    ['Are you open at the weekend?', 'Yes, Saturday 8 am to 5 pm and Sunday 8 am to 4 pm.']
  ],
  related: ['emergency-dentist', 'weekend-dentist', 'dental-check-ups']
});

export const getServicePage = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);

// Labels for related links that point at existing standalone pages.
export const EXTRA_LINKS = {
  'emergency-dentist': ['/emergency-dentist', 'Emergency dentist'],
  'acc-dental-injuries': ['/acc-dental-injuries', 'ACC dental injuries']
};
