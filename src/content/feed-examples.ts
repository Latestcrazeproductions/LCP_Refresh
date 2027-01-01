import type { FeedRegistryEntry } from '@/lib/feed-registry';

export interface FeedSection {
  title: string;
  body: string;
  bullets?: string[];
  imageLabel?: string;
}

export interface FeedPageContent {
  h1: string;
  lead: string;
  eyebrow: string;
  primaryCta: { label: string; href: string };
  sections: FeedSection[];
  capabilitiesTitle: string;
  capabilities: string[];
  faq: { question: string; answer: string }[];
  relatedLinks: { href: string; label: string }[];
}

const BRAND = 'Latest Craze Productions';

const SAMPLE_CONTENT: Record<string, FeedPageContent> = {
  '/feeds/event-production': {
    h1: 'Corporate Event Production',
    eyebrow: 'National · Full service',
    lead: `${BRAND} provides corporate event production nationwide — LED video, intelligent lighting, precision audio, staging, and show management for keynotes, conferences, galas, and brand activations.`,
    primaryCta: { label: 'Request a production consult', href: '/contact' },
    sections: [
      {
        title: 'What corporate event production includes',
        body: 'We own the technical stack from design through show call — not just gear rental. That means unified creative, reliable cueing, and one accountable partner when the general session has to land.',
        bullets: [
          'Run-of-show planning and rehearsal management',
          'LED walls, lighting, audio, and staging integration',
          'Experienced show callers and technical directors',
          'Nationwide crews with Phoenix headquarters',
        ],
        imageLabel: 'Corporate general session — LED and staging',
      },
      {
        title: 'Built for high-stakes programs',
        body: 'Planners come to us when brand moments cannot fail — executive keynotes, product reveals, awards flows, and multi-day conferences where AV quality is part of the message.',
        imageLabel: 'Keynote stage — lighting and IMAG',
      },
    ],
    capabilitiesTitle: 'Core production capabilities',
    capabilities: [
      'LED video walls & IMAG',
      'Intelligent lighting design',
      'Line-array audio & RF',
      'Stage design & scenic',
      'Projection mapping',
      'Show operation & cueing',
    ],
    faq: [
      {
        question: 'Do you produce events outside Arizona?',
        answer: 'Yes. We produce corporate events nationwide while maintaining a Phoenix headquarters and warehouse for prep and quality control.',
      },
      {
        question: 'How far in advance should we book?',
        answer: 'For major general sessions and galas, 8–12 weeks is ideal. Tighter timelines are possible depending on scope and venue.',
      },
      {
        question: 'How is this different from nationwide event production?',
        answer:
          'This page is corporate event production as a service — what we put on stage. Nationwide event production is the touring model: one technical standard across markets. Phoenix-local programs start at corporate event production in Phoenix.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/av-production', label: 'AV production company' },
      { href: '/feeds/led-walls', label: 'LED walls for events' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/phoenix-av-production', label: 'Corporate event production in Phoenix' },
      { href: '/services', label: 'All services' },
    ],
  },

  '/feeds/av-production': {
    h1: 'AV Production Company',
    eyebrow: 'National · Technical production',
    lead: `${BRAND} is an AV production company for corporate programs — LED walls, lighting, audio, staging, and show operation under one technical director, not a rental list with a different crew in every room.`,
    primaryCta: { label: 'Request an AV production consult', href: '/contact' },
    sections: [
      {
        title: 'What an AV production partner owns',
        body: 'AV production is the signal path, the cue, and the person who calls the show. We spec the wall, light the presenter for camera, mix the room and the stream, and run rehearsal against a hard out — then we stay on headset through strike. Gear without that ownership is a quote, not a show.',
        bullets: [
          'LED, lighting, audio, and staging as one plot — not four vendors',
          'Show caller and TD who own the file from rehearsal through encore',
          'Processor, RF, and backup paths written into the rider',
          'Same technical standard in Phoenix and on the road',
        ],
        imageLabel: 'Corporate AV production — LED, lighting, and audio',
      },
      {
        title: 'When you need a production company, not a rental house',
        body: 'Rental is the right buy when you have an in-house TD and a simple breakout. It fails when the CEO walks on, IMAG has to match the wall, and house AV is exclusive after 6 p.m. We bid the show: crew, cueing, and the failure modes — monsoon internet, soffit height, union dock windows — not just panel count.',
        imageLabel: 'General session AV — IMAG and line array',
      },
    ],
    capabilitiesTitle: 'AV production stack',
    capabilities: [
      'LED video walls & IMAG',
      'Intelligent lighting',
      'Line-array audio & RF',
      'Stage & scenic',
      'Show calling & TD',
      'Hybrid / streaming paths',
    ],
    faq: [
      {
        question: 'What is the difference between AV rental and AV production?',
        answer:
          'Rental delivers gear. Production delivers a show: design, crew, cue-to-cue, and someone accountable when the room or the stream breaks. We do both, but we quote production first.',
      },
      {
        question: 'Do you work outside Phoenix?',
        answer:
          'Yes. Phoenix is headquarters and warehouse. Touring crews run the same standard nationwide — see nationwide event production when the program hits multiple markets.',
      },
      {
        question: 'Can you work with in-house or venue AV?',
        answer:
          'Yes. We write who patches the clicker, who owns the switcher, and who talks to the union steward before load-in. Unwritten splits are how shows miss the first cue.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/event-production', label: 'Corporate event production' },
      { href: '/feeds/led-walls', label: 'LED walls for events' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/phoenix-av-production', label: 'Corporate event production in Phoenix' },
      { href: '/services', label: 'All services' },
    ],
  },

  '/feeds/av-production-galas-awards': {
    h1: 'AV Production for Galas & Awards',
    eyebrow: 'Galas & awards · National',
    lead: 'Premium AV production for corporate galas and awards programs — dramatic lighting, LED content, precision audio, and cue-to-cue show flow that keeps guests engaged from reception through final applause.',
    primaryCta: { label: 'Plan your gala production', href: '/contact' },
    sections: [
      {
        title: 'Guest experience starts at the door',
        body: 'Gala production is more than a stage wash. We design arrival moments, dinner transitions, video packages, and awards segments as one continuous experience — with lighting and video that reinforce the evening’s tone.',
        bullets: [
          'Awards segment timing and teleprompter support',
          'Entertainment cues and band integration',
          'LED content for honorees and sponsor moments',
          'Dedicated rehearsal for show caller and stage management',
        ],
        imageLabel: 'Gala awards stage — lighting and LED',
      },
      {
        title: 'Show flow without surprises',
        body: 'Our team runs cue-to-cue rehearsals with your emcee, honorees, and video playback so segment transitions feel effortless on show night.',
        imageLabel: 'Awards ceremony — IMAG and stage',
      },
    ],
    capabilitiesTitle: 'Gala production toolkit',
    capabilities: [
      'Awards show calling',
      'LED & video playback',
      'Scenic & stage design',
      'Wireless audio & RF planning',
      'Intelligent lighting looks',
      'VIP and talent green room support',
    ],
    faq: [
      {
        question: 'Can you support both dinner and awards in one room?',
        answer: 'Yes. We plan lighting and audio transitions between dinner service and the awards program so the room transform feels intentional, not rushed.',
      },
      {
        question: 'Do you work with outside entertainment?',
        answer: 'We integrate bands, DJs, and talent with our show caller and technical director so all cues stay synchronized.',
      },
    ],
    relatedLinks: [
      { href: '/events/galas-awards', label: 'Gala events overview' },
      { href: '/feeds/event-production', label: 'Corporate event production' },
      { href: '/blog/corporate-gala-production-guide', label: 'Gala planning guide' },
      { href: '/work', label: 'Case studies' },
    ],
  },

  '/feeds/led-walls': {
    h1: 'LED Walls for Events',
    eyebrow: 'LED video · Technical capability',
    lead: 'LED walls for events — ultra-wide video, IMAG, and stage-backdrop displays for corporate keynotes, product launches, and general sessions, engineered for sight lines, processor redundancy, and clean content delivery.',
    primaryCta: { label: 'Discuss LED for your event', href: '/contact' },
    sections: [
      {
        title: 'LED that reads on camera and in the room',
        body: 'We specify panel pitch, processor paths, and mounting for your venue footprint — whether you need a 40-foot keynote wall or a multi-screen breakout experience.',
        bullets: [
          'Pixel pitch matched to room depth and camera needs',
          'Processor redundancy for critical general sessions',
          'Ground-supported and flown configurations',
          'Content specs and onsite playback support',
        ],
        imageLabel: 'LED video wall — corporate keynote',
      },
      {
        title: 'Integrated with the full production stack',
        body: 'LED is rarely standalone. We pair walls with lighting, audio, and staging so the entire stage picture supports your content — not competes with it.',
        imageLabel: 'Wide-format LED with stage lighting',
      },
    ],
    capabilitiesTitle: 'LED specifications we plan for',
    capabilities: [
      '1.9mm – 3.9mm indoor panels',
      '4K processor paths',
      'IMAG & presentation switching',
      'Ground stack & flown rigging',
      'Fast-turn content testing',
      'Onsite LED technician',
    ],
    faq: [
      {
        question: 'How do you determine the right pixel pitch?',
        answer: 'We factor viewing distance, room depth, IMAG usage, and budget. Tighter pitch for camera-heavy keynotes; optimized pitch for larger ballroom sight lines.',
      },
      {
        question: 'Is this LED wall rental or production?',
        answer:
          'We provide the wall as part of a production: spec, processor path, content, and an onsite technician. Pure rental without show operation is a different quote — see the LED walls service page for capability detail.',
      },
    ],
    relatedLinks: [
      { href: '/services/led-walls', label: 'LED walls service page' },
      { href: '/feeds/event-production', label: 'Corporate event production' },
      { href: '/feeds/av-production', label: 'AV production company' },
      { href: '/blog/led-wall-sizing-for-events', label: 'LED wall sizing guide' },
    ],
  },

  '/feeds/av-production/phoenix-az': {
    h1: 'AV Production in Phoenix, AZ',
    eyebrow: 'Phoenix · Local + nationwide',
    lead: `Phoenix AV production from ${BRAND} — LED walls, lighting, audio, and staging for Valley venues, resorts, and convention spaces, with nationwide deployment when your program travels.`,
    primaryCta: { label: 'Talk to our Phoenix team', href: '/contact' },
    sections: [
      {
        title: 'Phoenix headquarters, production-grade warehouse',
        body: 'We prep and QC gear at 4035 E Magnolia St before load-in — so Phoenix events get the same technical standard as our road shows. Scottsdale, Tempe, and Chandler programs are in our regular rotation.',
        bullets: [
          'Local load-in crews who know Valley venues',
          'Warehouse prep and spares before every show',
          'Resort ballroom and convention center experience',
          'Same team for Phoenix anchor + national tour dates',
        ],
        imageLabel: 'Phoenix corporate event — AV production',
      },
      {
        title: 'Searchers say Phoenix — events are often Scottsdale',
        body: 'Many corporate programs list Phoenix while the venue sits in Scottsdale or Tempe. We plan logistics for the actual load-in address, not just the metro name on the RFP.',
        imageLabel: 'Scottsdale resort ballroom production',
      },
    ],
    capabilitiesTitle: 'Phoenix AV services',
    capabilities: [
      'LED walls & video',
      'Event lighting',
      'Line-array audio',
      'Stage & scenic',
      'Show management',
      'Nationwide touring crews',
    ],
    faq: [
      {
        question: 'Are you based in Phoenix?',
        answer: 'Yes. Our headquarters and warehouse are at 4035 E Magnolia St, Phoenix, AZ 85034. We serve the Valley and travel nationwide.',
      },
      {
        question: 'Do you work Scottsdale resort ballrooms?',
        answer: 'Regularly. We coordinate with resort AV liaisons, rigging policies, and load-in windows across Scottsdale, Phoenix, and Tempe properties.',
      },
    ],
    relatedLinks: [
      { href: '/phoenix-av-production', label: 'Corporate event production in Phoenix' },
      { href: '/feeds/av-production', label: 'AV production company' },
      { href: '/services', label: 'All services' },
      { href: '/featured-venues', label: 'Featured venues' },
    ],
  },

  '/feeds/event-production/scottsdale-az': {
    h1: 'Event Production in Scottsdale, AZ',
    eyebrow: 'Scottsdale · Resort & corporate',
    lead: `${BRAND} produces corporate events in Scottsdale — from Gainey Ranch ballrooms to WestWorld-scale builds — with every truck leaving our Phoenix warehouse on Magnolia St after QC, not after a guess at which dock will take a 53-foot trailer in January.`,
    primaryCta: { label: 'Request a Scottsdale production consult', href: '/contact' },
    sections: [
      {
        title: 'Resort ballrooms are the default room type',
        body: 'Scottsdale corporate work clusters at full-service resorts along Scottsdale Road and the Camelback corridor — receiving docks that fill during auction and golf weeks, golf-cart gear shuttles when the dock is a quarter-mile from the ballroom, and AV liaisons who will ask for your rigging plot before they ask for your W-9. We walk the room with house staff and build to chandelier height and soffit depth, not a stock stage drawing.',
        bullets: [
          'Dock appointments and security badging before the first cart — Q1 weeks book early',
          'Ballroom turnovers between general session and gala with separate cue files and lighting looks',
          'Courtyard and lawn segments on one show-caller sheet with indoor general session',
          'Phoenix on the contract, Scottsdale on the load-in address — we plan to the property gate',
        ],
        imageLabel: 'Scottsdale resort general session — LED and staging',
      },
      {
        title: 'Q1 on the Salt River corridor is a logistics season',
        body: 'January through April stacks Barrett-Jackson week, WM Phoenix Open hospitality, spring-training travel, and incentive season in the same resort inventory. We lock receiving windows and rehearsal holds when the venue contract signs — not when house catering publishes the final BEO. Gear still preps at 4035 E Magnolia St; the variable is dock competition, not crew standard.',
        imageLabel: 'Scottsdale corporate gala — lighting and IMAG',
      },
    ],
    capabilitiesTitle: 'Scottsdale event production scope',
    capabilities: [
      'Resort general sessions & keynotes',
      'Incentive & awards programs',
      'LED walls & IMAG',
      'Intelligent lighting design',
      'Line-array audio & RF',
      'Show calling & rehearsal',
    ],
    faq: [
      {
        question: 'Do you produce events in Scottsdale if you are based in Phoenix?',
        answer:
          'Yes. Scottsdale is a core market — we prep at our Phoenix warehouse and load into Scottsdale resorts weekly. Distance is a logistics detail, not a different crew or standard.',
      },
      {
        question: 'Can you handle Phoenix-address RFPs with a Scottsdale venue?',
        answer:
          'Often. Planners search Phoenix; the property is on Scottsdale Road or in North Scottsdale. We plan for the load-in address, resort AV rules, and dock windows — not just the metro name on the contract.',
      },
      {
        question: 'Do Scottsdale programs travel to other cities?',
        answer:
          'Regularly. See nationwide event production for the touring model — same TD, same processor paths, different dock.',
      },
      {
        question: 'Why does Q1 load-in in Scottsdale need earlier dock booking?',
        answer:
          'Auction week, golf hospitality, and spring-training travel compress receiving slots at North Scottsdale resorts. We reserve dock time when the venue is selected — the show file is easier to fix than a missed truck window.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/av-production/scottsdale-az', label: 'AV production in Scottsdale' },
      { href: '/blog/scottsdale-corporate-event-venues', label: 'Scottsdale venue production guide' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/phoenix-av-production', label: 'Corporate event production in Phoenix' },
      { href: '/featured-venues', label: 'Featured venues' },
    ],
  },

  '/feeds/av-production/scottsdale-az': {
    h1: 'AV Production in Scottsdale, AZ',
    eyebrow: 'Scottsdale · Technical production',
    lead: `Scottsdale AV production from ${BRAND} — LED, lighting, line-array audio, and show calling for resort ballrooms from Old Town boutiques to Fairmont-scale properties, with switcher paths tested at our Phoenix shop before the first cart hits a Scottsdale dock.`,
    primaryCta: { label: 'Talk to our Scottsdale AV team', href: '/contact' },
    sections: [
      {
        title: 'Resort AV is a negotiation, not a handoff',
        body: 'Scottsdale properties run house exclusives on internet, rigging, and sometimes power distro — and the rules change between the main tower and the breakout salon. We document who patches presenter video, who owns the room DSP, and which steward meets the truck at receiving — in writing before load-out from Magnolia St.',
        bullets: [
          'Liaison calls tied to site visit dates, not the pre-con on show morning',
          'Flown-point weight and trim height on the plot before the resort rigging meeting',
          'Dedicated IMAG, stream, and room-audio paths when house shares fiber or patch',
          'Processor and wireless spares from Phoenix stock — resort closets are not a plan B',
        ],
        imageLabel: 'Scottsdale resort AV production — LED and line array',
      },
      {
        title: 'Old Town to North Scottsdale — different load-in math',
        body: 'A Camelback-adjacent boutique may size gear against a single service elevator and a tight 90-degree turn. A North Scottsdale resort may require golf-cart transfer from a dock that does not accept 53-foot trailers during peak weeks. We measure the path with the largest case — then publish the dock plan the venue can actually execute.',
        imageLabel: 'Scottsdale ballroom load-in — staging and cable path',
      },
    ],
    capabilitiesTitle: 'Scottsdale AV production stack',
    capabilities: [
      'LED video walls & IMAG',
      'Resort ballroom lighting',
      'Line-array audio & RF coordination',
      'Show caller & technical director',
      'Hybrid / streaming paths',
      'Nationwide touring standard',
    ],
    faq: [
      {
        question: 'Do you work with resort in-house AV teams?',
        answer:
          'Yes. We define splits early: house patch, outside vendor scope, and who is on headset for the general session. Unwritten splits are how Scottsdale shows miss the first cue.',
      },
      {
        question: 'How far in advance should we book Scottsdale resort AV?',
        answer:
          'For peak season (January–April) general sessions, 10–12 weeks is realistic. Resort dock slots and rigging approvals move faster when the plot is in front of the liaison early.',
      },
      {
        question: 'Is this different from nationwide AV production?',
        answer:
          'This page is Scottsdale-local AV. Nationwide event production is the same technical standard when your program hits Dallas, Denver, or a second resort market on the same tour.',
      },
      {
        question: 'How do you handle concurrent galas on one Scottsdale resort during peak season?',
        answer:
          'Separate RF lists, separate dock schedules, and a shared channel with house AV before any wireless is turned on. Peak weeks are a coordination problem first — gear second.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/event-production/scottsdale-az', label: 'Event production in Scottsdale' },
      { href: '/feeds/led-walls/scottsdale-az', label: 'LED walls in Scottsdale' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/phoenix-av-production', label: 'Corporate event production in Phoenix' },
      { href: '/services', label: 'All services' },
    ],
  },

  '/feeds/conference-production/scottsdale-az': {
    h1: 'Conference Production in Scottsdale, AZ',
    eyebrow: 'Scottsdale · Multi-day programs',
    lead: `${BRAND} handles conference production in Scottsdale — general session, breakouts, and awards on single-resort campuses and at WestWorld when attendance outgrows ballroom capacity — with one technical director owning RF, turnovers, and outdoor keynote segments.`,
    primaryCta: { label: 'Plan your Scottsdale conference', href: '/contact' },
    sections: [
      {
        title: 'Multi-day resort conferences need one show brain',
        body: 'Scottsdale user conferences and incentives often occupy a main ballroom, three salons, and a pool-lawn general session inside one property. One technical director holds the master schedule, wireless plan, and handoff between rooms — so day-three breakout setup is not colliding with day-two gala strike.',
        bullets: [
          'General session and breakout AV quoted as one program, not seven mini-quotes',
          'Written turnover clocks with catering, rigging, and housekeeping on the same page',
          'Outdoor keynotes — shade plan, wind rating, and audio spill before content lock',
          'Expo-hall scale builds at WestWorld when resort square footage caps registration',
        ],
        imageLabel: 'Scottsdale conference general session',
      },
      {
        title: 'Breakouts at Scottsdale resorts are not identical rooms',
        body: 'Salon A may kill rear projection with a low soffit; Salon C may share demising wall noise with a kitchen until 6 p.m. We site-walk every breakout, publish input lists per room, and stock spares for the salon that always loses a handheld — not the room on the pretty rendering.',
        imageLabel: 'Scottsdale resort breakout — projection and audio',
      },
    ],
    capabilitiesTitle: 'Conference production capabilities',
    capabilities: [
      'General session & keynote',
      'Breakout room packages',
      'Awards & gala segments',
      'Hybrid / remote presenter paths',
      'Show calling across rooms',
      'Expo hall & large-format layouts',
    ],
    faq: [
      {
        question: 'Can you run general session and breakouts at the same Scottsdale resort?',
        answer:
          'Yes. We spec breakouts against the master RF and switching plan so general session rehearsal does not collide with breakout setup in adjacent salons.',
      },
      {
        question: 'Do you support outdoor general sessions in Scottsdale?',
        answer:
          'Yes, with caveats. Wind, sun angle, and noise curfew are production variables — not afterthoughts. We plan shade, audio spill, and a weather call window in the run of show.',
      },
      {
        question: 'When should a Scottsdale conference move from resort to expo hall?',
        answer:
          'When registration, expo footprint, or rigging height exceeds what the house ballroom chart allows — often before hotel sleeping-room blocks are finalized. We scope WestWorld-style layouts early so AV is not a last-minute escalation.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/event-production/scottsdale-az', label: 'Event production in Scottsdale' },
      { href: '/feeds/av-production/scottsdale-az', label: 'AV production in Scottsdale' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/blog/scottsdale-corporate-event-venues', label: 'Scottsdale venue guide' },
      { href: '/contact', label: 'Contact' },
    ],
  },

  '/feeds/led-walls/scottsdale-az': {
    h1: 'LED Walls in Scottsdale, AZ',
    eyebrow: 'Scottsdale · LED video',
    lead: `LED walls for Scottsdale corporate events — ballroom IMAG sized from the last row past the chandeliers, courtyard backdrops with wind-rated stacking, and processors burned in at Phoenix before they see a resort ballroom HVAC curve.`,
    primaryCta: { label: 'Discuss LED for your Scottsdale event', href: '/contact' },
    sections: [
      {
        title: 'Resort ballroom sight lines drive pixel pitch',
        body: 'Scottsdale ballrooms are wide and often shallow relative to head table — last-row distance and camera lens choice pick pitch, not a manufacturer default. We put processor redundancy and weight on the plot submitted to resort rigging, because flown approval rarely arrives the same week as content lock.',
        bullets: [
          'Pitch from last-row sight line and IMAG camera position',
          'Ground-stack vs flown decided with house riggers before the quote closes',
          'Chandelier grid mapped on the site visit — width losses show up on camera first',
          'Outdoor panels — nit output, ballast, and a named resort power circuit on the rider',
        ],
        imageLabel: 'Scottsdale resort LED wall — keynote',
      },
      {
        title: 'Content rehearsal belongs in the ballroom, not the shop',
        body: 'Resort Wi-Fi is for email. We run content from the show processor on the actual wall after the room holds show temperature — Scottsdale ballrooms shift white balance when HVAC finally catches up after a sunny afternoon load-in.',
        imageLabel: 'Wide-format LED with Scottsdale ballroom lighting',
      },
    ],
    capabilitiesTitle: 'LED specifications for Scottsdale rooms',
    capabilities: [
      '1.9mm – 3.9mm indoor panels',
      'Outdoor high-bright packages',
      'IMAG & presentation switching',
      'Processor redundancy',
      'Ground stack & flown rigging',
      'Onsite LED technician',
    ],
    faq: [
      {
        question: 'Can you fly LED in a Scottsdale resort ballroom?',
        answer:
          'When the house rigging chart allows it. Many properties cap flown weight or require their riggers. We submit plot and weight early — ground stack is a valid plan B, not a failure.',
      },
      {
        question: 'How do chandeliers affect LED sizing in Scottsdale ballrooms?',
        answer:
          'They reduce usable width and throw shadow on wide shots. We map chandelier locations on the plot and adjust wall width or add front light so IMAG does not look like a cave.',
      },
      {
        question: 'Can LED live on a Scottsdale courtyard for a general session?',
        answer:
          'Yes with outdoor-rated panels, wind plan, and brightness for afternoon sun. Courtyard power is rarely “figure it out day-of” — we tie to a named circuit in the site visit notes.',
      },
    ],
    relatedLinks: [
      { href: '/services/led-walls', label: 'LED walls service page' },
      { href: '/feeds/av-production/scottsdale-az', label: 'AV production in Scottsdale' },
      { href: '/blog/led-wall-sizing-for-events', label: 'LED wall sizing guide' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/contact', label: 'Contact' },
    ],
  },

  '/feeds/event-lighting/scottsdale-az': {
    h1: 'Event Lighting in Scottsdale, AZ',
    eyebrow: 'Scottsdale · Lighting design',
    lead: `${BRAND} designs event lighting for Scottsdale programs — keynote keys that respect permanent crystal fixtures, gala looks with separate dinner and show cues, and courtyard plots that account for string lights the venue installed as “ambiance.”`,
    primaryCta: { label: 'Plan Scottsdale event lighting', href: '/contact' },
    sections: [
      {
        title: 'Chandeliers are a lighting instrument, not decoration',
        body: 'Scottsdale resort ballrooms ship permanent warm fixtures that eat presenter skin tones on IMAG. We plot key, fill, and backlight relative to the house grid — and confirm which dimmers resort AV will release before our first focus.',
        bullets: [
          'Presenter key that complements — not fights — installed fixtures',
          'Separate cue stacks for dinner service vs awards show segments',
          'Courtyard plots: uplight, path, stage wash, and spill onto guest seating',
          'Haze and atmosphere cleared with fire panel rules per ballroom, in writing',
        ],
        imageLabel: 'Scottsdale gala lighting — stage wash and audience',
      },
      {
        title: 'Golden hour is a production deadline in Scottsdale',
        body: 'West-facing glass and open courtyard doors change exposure between afternoon rehearsal and evening doors — especially January through April when incentive programs pack the calendar. We hold a look checkpoint after sun angle shifts, not after the first speaker complains on comms.',
        imageLabel: 'Scottsdale outdoor corporate event — lighting',
      },
    ],
    capabilitiesTitle: 'Scottsdale lighting toolkit',
    capabilities: [
      'Keynote & IMAG lighting',
      'Gala & awards looks',
      'Outdoor courtyard plots',
      'Intelligent fixtures & hazer',
      'Color temperature matching',
      'Show-caller lighting cues',
    ],
    faq: [
      {
        question: 'Is haze allowed in Scottsdale resort ballrooms?',
        answer:
          'Property by property. Some detections tie to the fire panel; others allow water-based haze with advance notice. We confirm in the site visit — not from a generic resort fact sheet.',
      },
      {
        question: 'Can you light an outdoor Scottsdale dinner and an indoor awards show?',
        answer:
          'Yes, as one lighting design with separate cue files. Outdoor wind and dimmer distance get their own page in the plot.',
      },
      {
        question: 'Do Scottsdale resorts allow lighting haze in every ballroom?',
        answer:
          'No — detection ties to specific fire panels by room. We confirm during site visit which salons allow water-based haze and which are dry-only for the week.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/event-production/scottsdale-az', label: 'Event production in Scottsdale' },
      { href: '/feeds/av-production/scottsdale-az', label: 'AV production in Scottsdale' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/services', label: 'All services' },
      { href: '/contact', label: 'Contact' },
    ],
  },

  '/feeds/audio-systems/scottsdale-az': {
    h1: 'Audio Systems in Scottsdale, AZ',
    eyebrow: 'Scottsdale · Audio & RF',
    lead: `${BRAND} deploys audio systems for Scottsdale corporate events — line arrays for deep resort ballrooms, RF coordinated with house AV when three galas share one property, and courtyard programs where pool mechanical noise is on the site visit checklist.`,
    primaryCta: { label: 'Discuss Scottsdale audio', href: '/contact' },
    sections: [
      {
        title: 'Resort ballrooms need RF discipline, not more mics',
        body: 'Q1 in Scottsdale stacks concurrent incentive programs on single resorts — house AV, outside vendors, band backline, and exec lavs competing for clean spectrum. We scan where allowed, share lists with the liaison, and assign backup paths before rehearsal — not after the first drop.',
        bullets: [
          'RF inventory shared with resort AV during prep week',
          'Line-array coverage for balcony rows and deep ballroom floor plans',
          'One stage patch list for band, DJ, and presentation playback',
          'Outdoor: delay speakers, curfew, and wind noise documented on the rider',
        ],
        imageLabel: 'Scottsdale ballroom line-array audio',
      },
      {
        title: 'Breakout audio is where conferences lose clarity',
        body: 'Salon breakouts share HVAC rumble and demising-wall bleed — speech intelligibility fails when the general session speaker package is duplicated without a room walk. We spec reinforcement per salon with measured throw, not a copied quote line.',
        imageLabel: 'Scottsdale breakout — speech reinforcement',
      },
    ],
    capabilitiesTitle: 'Scottsdale audio capabilities',
    capabilities: [
      'Line-array main systems',
      'Wireless RF planning',
      'Breakout speech reinforcement',
      'Band & entertainment integration',
      'Streaming mix / mix-minus',
      'Show-comms & IFB',
    ],
    faq: [
      {
        question: 'Do you coordinate RF with Scottsdale resort house AV?',
        answer:
          'Yes. House teams often hold preferred frequency blocks. We share our RF list during prep and adjust before load-in — not after the first wireless dropout.',
      },
      {
        question: 'Can you handle outdoor keynote audio in Scottsdale?',
        answer:
          'Yes. Wind and ambient resort noise (pools, HVAC, nearby events) go on the site visit checklist. Delay speakers and sub placement are part of the quote, not a day-of surprise.',
      },
      {
        question: 'Should we RF-scan a Scottsdale resort during a busy convention week?',
        answer:
          'When house security allows access before load-in, yes — idle weeks lie about spectrum. When scan is not possible, we coordinate frequency blocks with resort AV on paper before wireless leaves the shop.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/av-production/scottsdale-az', label: 'AV production in Scottsdale' },
      { href: '/feeds/conference-production/scottsdale-az', label: 'Conference production in Scottsdale' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/services', label: 'All services' },
      { href: '/contact', label: 'Contact' },
    ],
  },

  '/feeds/staging/scottsdale-az': {
    h1: 'Staging in Scottsdale, AZ',
    eyebrow: 'Scottsdale · Staging & scenic',
    lead: `${BRAND} builds staging for Scottsdale corporate events — ballroom decks sized to sprinkler trim and chandelier drops, courtyard platforms with wind ratings, and scenic modularized in Phoenix when the service elevator will not take a single 8-foot deck.`,
    primaryCta: { label: 'Plan Scottsdale staging', href: '/contact' },
    sections: [
      {
        title: 'Resort stage height is a rigging conversation',
        body: 'Scottsdale ballrooms cap deck height, require house riggers for flown scenic, and gate truck length at receiving during auction and golf weeks. We submit weight, footprint, and cart path on the site visit — including whether gear transfers at the dock or rolls straight to ballroom.',
        bullets: [
          'Plot with point loads and trim height for resort rigging approval',
          'ADA ramps and presenter crossovers cleared with fire marshal routes',
          'Outdoor decks — ballast, wind load, and turf vs hardscape in the quote',
          'Modular scenic for overnight gala-to-general-session flips',
        ],
        imageLabel: 'Scottsdale corporate stage — deck and scenic',
      },
      {
        title: 'Load-in paths vary more than the stage plot',
        body: 'North Scottsdale properties may ban 53-foot trailers at the dock during peak weeks; Old Town hotels may require deck sections that fit a service elevator turn. We walk the path with the widest case before scenic is built in Phoenix.',
        imageLabel: 'Scottsdale resort load-in — staging cart path',
      },
    ],
    capabilitiesTitle: 'Staging & scenic scope',
    capabilities: [
      'Ballroom stage decks',
      'Outdoor platforms & risers',
      'Scenic & branding elements',
      'Rigging coordination',
      'ADA & presenter access',
      'Turnover-friendly modular builds',
    ],
    faq: [
      {
        question: 'Can you build stage in a Scottsdale ballroom with a low ceiling?',
        answer:
          'Usually with a lower deck and careful flown element planning. We confirm trim height and sprinkler clearance on the walkthrough — before scenic is built in Phoenix.',
      },
      {
        question: 'Do you stage outdoor events in Scottsdale resort courtyards?',
        answer:
          'Yes. Surface, wind, and noise curfew drive deck and ballast spec. Grass after irrigation is a load-in detail someone should plan for.',
      },
      {
        question: 'When should stage scenic be modular for a Scottsdale resort?',
        answer:
          'When the site visit shows elevator limits, tight corridor turns, or golf-cart-only paths from dock to ballroom. Modular is not cheaper — it is the version that arrives on time.',
      },
    ],
    relatedLinks: [
      { href: '/feeds/event-production/scottsdale-az', label: 'Event production in Scottsdale' },
      { href: '/feeds/led-walls/scottsdale-az', label: 'LED walls in Scottsdale' },
      { href: '/nationwide-event-production', label: 'Nationwide event production' },
      { href: '/featured-venues', label: 'Featured venues' },
      { href: '/contact', label: 'Contact' },
    ],
  },
};

function genericContent(entry: FeedRegistryEntry): FeedPageContent {
  const isGeo = entry.layer === 'geo';
  return {
    h1: entry.title,
    eyebrow: isGeo ? 'Local production' : 'Corporate events',
    lead: `${BRAND} provides ${entry.keyword} for corporate planners who need reliable AV, staging, and show management.`,
    primaryCta: { label: 'Contact our team', href: '/contact' },
    sections: [
      {
        title: 'Production scope',
        body: 'This preview page uses registry metadata. Approved layouts will receive full copy from the content library and agent workflow.',
        imageLabel: entry.title,
      },
    ],
    capabilitiesTitle: 'Capabilities',
    capabilities: ['LED & video', 'Lighting', 'Audio', 'Staging', 'Show management'],
    faq: [],
    relatedLinks: [
      { href: '/services', label: 'Services' },
      { href: '/contact', label: 'Contact' },
      { href: '/feeds', label: 'Feed previews' },
    ],
  };
}

export function getFeedPageContent(entry: FeedRegistryEntry): FeedPageContent {
  return SAMPLE_CONTENT[entry.url] ?? genericContent(entry);
}
