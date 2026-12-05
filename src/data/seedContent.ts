import type {
  DestinationPageData,
  FaqRecord,
  FleetCategory,
  ServicePageData,
  SiteContentRecord,
} from '../types/platform.ts';

export const GENERATED_IMAGES = {
  heroCoach: '/src/assets/images/hero_uk_coach_1796427108700.jpg',
  executiveCoach: '/src/assets/images/fleet_executive_coach_1796427109229.jpg',
  minibusCharter: '/src/assets/images/fleet_minibus_charter_1796427109392.jpg',
  londonWestminster: '/src/assets/images/dest_london_westminster_1796427109608.jpg',
  edinburghOldTown: '/src/assets/images/dest_edinburgh_oldtown_1796427109645.jpg',
  airportCorporate: '/src/assets/images/service_airport_corporate_1796427109762.jpg',
} as const;

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'Executive Minibus (8–16 Seats)',
    name: 'Executive Minibus',
    seatRange: '8–16 passengers',
    luggageNote: 'Up to 16 medium suitcases',
    summary:
      'Compact Mercedes-class and comparable executive minibuses suited to city centre pickups, private airport runs, and small-group day tours.',
    amenities: ['Three-point seatbelts', 'Air conditioning', 'USB charging ports', 'Dedicated rear luggage bay'],
    imageUrl: GENERATED_IMAGES.minibusCharter,
  },
  {
    id: 'Midi-Coach (19–29 Seats)',
    name: 'Midi-Coach',
    seatRange: '19–29 passengers',
    luggageNote: 'Up to 29 standard suitcases',
    summary:
      'Agile touring midi-coaches bridging the gap between minibuses and full-size coaches for corporate teams, sports squads, and regional transfers.',
    amenities: ['Reclining cloth or leather seats', 'Climate control', 'PA microphone', 'Underfloor luggage storage'],
    imageUrl: GENERATED_IMAGES.minibusCharter,
  },
  {
    id: 'Standard Touring Coach (33–49 Seats)',
    name: 'Standard Touring Coach',
    seatRange: '33–49 passengers',
    luggageNote: 'Up to 49 large suitcases',
    summary:
      'Versatile UK-compliant coaches designed for school excursions, university societies, wedding guest shuttles, and intercity group travel.',
    amenities: ['High-back belted seating', 'Large underfloor hold', 'Overhead parcel racks', 'Digital climate control'],
    imageUrl: GENERATED_IMAGES.executiveCoach,
  },
  {
    id: 'Executive Touring Coach (49–57 Seats)',
    name: 'Executive Touring Coach',
    seatRange: '49–57 passengers',
    luggageNote: 'Up to 57 full-size suitcases',
    summary:
      'Long-distance executive specification built for corporate conferences, UK & European multi-day itineraries, and VIP group hospitality.',
    amenities: ['Washroom & WC', 'Hot drinks servery (on request)', 'Power sockets / USB', 'Extra legroom & privacy glazing'],
    imageUrl: GENERATED_IMAGES.airportCorporate,
  },
  {
    id: 'High-Capacity Bus / Double-Deck (70+ Seats)',
    name: 'High-Capacity Coach & Bus',
    seatRange: '70–85 passengers',
    luggageNote: 'Tailored to event shuttle specification',
    summary:
      'High-capacity single and double-deck coaches coordinated for major stadium events, festival park-and-ride circuits, and large school year groups.',
    amenities: ['High-capacity belted layout', 'Efficient multi-stop boarding', 'Route coordinator support', 'Low-emission Euro VI compliant'],
    imageUrl: GENERATED_IMAGES.heroCoach,
  },
];

export const INITIAL_SERVICES: ServicePageData[] = [
  {
    slug: 'coach-hire',
    title: 'Coach Hire',
    shortSummary:
      'Private 33 to 57 seat standard and executive coaches with professional PSV-licensed drivers across the UK and Europe.',
    capacityRange: '33–57 Passengers',
    intro:
      'Whether organising an intercity group transfer between London and Manchester or a week-long heritage tour across Scotland and Wales, private coach hire keeps your entire party together on one coordinated timetable. Every quotation request is matched to Euro VI emission-compliant vehicles suited to UK Clean Air Zones and London ULEZ standards.',
    highlights: [
      'Direct door-to-door itinerary planning around UK motorway corridors and city coach bays',
      'Standard and executive coach specifications with washrooms, climate control, and three-point seatbelts',
      'Flexible single-day, return, and multi-stop European cross-channel scheduling',
    ],
    idealFor: [
      'National club & society outings',
      'Intercity group travel',
      'Multi-day UK & European charters',
      'Corporate & hospitality delegations',
    ],
    faqs: [
      {
        question: 'How far in advance should we request a coach hire quotation?',
        answer:
          'For peak UK travel months between May and September, or weekend fixtures and bank holidays, submitting a quotation request 3 to 6 weeks ahead gives the broadest choice of executive coaches. Urgent short-notice requests are also reviewed by our operations desk.',
      },
      {
        question: 'Are driver hours and rest periods factored into our itinerary?',
        answer:
          'Yes. All UK and European coach operations strictly follow GB domestic and EU/UK Drivers’ Hours regulations. When we prepare your written quotation, our planners confirm whether a single driver or a two-driver relay is required for long-distance schedules.',
      },
    ],
    relatedSlugs: ['minibus-hire', 'corporate-transport', 'private-group-tours'],
    seoTitle: 'Coach Hire UK | Private Standard & Executive Coaches | Albion Coachways',
    seoDescription:
      'Request a bespoke quotation for private 33 to 57 seat coach hire across the UK and Europe. Professional PSV drivers, clear itineraries, and dedicated dispatch support.',
    imageUrl: GENERATED_IMAGES.executiveCoach,
    active: true,
  },
  {
    slug: 'minibus-hire',
    title: 'Minibus Hire',
    shortSummary:
      'Driver-operated 8 to 24 seat executive minibuses tailored for nimble city access, airport runs, and boutique group trips.',
    capacityRange: '8–24 Passengers',
    intro:
      'When your group is too large for multiple taxis yet does not need a 49-seat touring coach, chauffeur-driven minibus hire offers the ideal balance of agility and luggage capacity. Our minibus partners navigate tighter historic streets in Oxford, Bath, Cambridge, and York while keeping your party travelling together.',
    highlights: [
      'Chauffeur-driven only — no self-drive licensing headaches or deposit risks',
      'Easy access to boutique hotels, rural venues, and historic town centres',
      'Generous rear boot or trailer options for golf bags, instruments, or airport luggage',
    ],
    idealFor: [
      'Family celebrations & reunions',
      'Small corporate team offsites',
      'Airport & cruise terminal transfers',
      'Boutique countryside tours',
    ],
    faqs: [
      {
        question: 'Do you offer self-drive minibus hire?',
        answer:
          'No. Every minibus quotation includes a fully vetted, PSV-licensed driver so your group can relax without D1 entitlement checks, parking stress, or congestion charge administration.',
      },
      {
        question: 'Can a 16-seat minibus accommodate large suitcases for airport travel?',
        answer:
          'A standard 16-seat minibus carries up to 16 medium suitcases depending on luggage depth. Please note oversized luggage, prams, or ski/golf bags in your booking request so we allocate an extra-long-wheelbase vehicle or luggage trailer.',
      },
    ],
    relatedSlugs: ['coach-hire', 'airport-transfers', 'wedding-transport'],
    seoTitle: 'Minibus Hire with Driver UK | 8–24 Seat Executive Rental | Albion Coachways',
    seoDescription:
      'Chauffeur-driven 8 to 24 seat minibus hire across London, Manchester, Birmingham, and the UK. Request a tailored quotation for group and airport travel.',
    imageUrl: GENERATED_IMAGES.minibusCharter,
    active: true,
  },
  {
    slug: 'bus-hire',
    title: 'Bus Hire',
    shortSummary:
      'High-capacity bus and double-deck charter solutions for large group movements, shuttle loops, and rail replacement.',
    capacityRange: '30–85 Passengers',
    intro:
      'Large-scale group logistics require reliable high-capacity bus hire capable of moving dozens or hundreds of passengers safely on fixed headways. From university orientation shuttles and conference park-and-ride loops to regional sports fixtures, we coordinate single vehicles or multi-bus convoys.',
    highlights: [
      'High-capacity single and double-deck configurations up to 85 seats per vehicle',
      'Continuous loop scheduling between car parks, stations, and event gates',
      'Single point of contact for multi-vehicle convoy dispatch and route marshalling',
    ],
    idealFor: [
      'Festival & stadium park-and-ride',
      'Campus & exhibition shuttles',
      'Large community & faith group trips',
      'Emergency or planned rail support',
    ],
    faqs: [
      {
        question: 'Can we hire multiple buses for staggered arrival times?',
        answer:
          'Yes. Use the multi-stop or additional notes section in the quotation form to outline your staggered arrival windows, and our operations team will build a coordinated fleet schedule.',
      },
      {
        question: 'Are low-floor accessible buses available?',
        answer:
          'Wheelchair-accessible vehicles with step-free ramps or lifts can be requested under Special Requirements. Availability depends on lead time and local depot stock.',
      },
    ],
    relatedSlugs: ['event-transportation', 'school-trips', 'coach-hire'],
    seoTitle: 'Bus Hire UK | High-Capacity Group & Shuttle Rental | Albion Coachways',
    seoDescription:
      'Charter high-capacity buses and double-deck vehicles across the UK for shuttles, festivals, campuses, and large group transfers. Request a custom quote today.',
    imageUrl: GENERATED_IMAGES.heroCoach,
    active: true,
  },
  {
    slug: 'airport-transfers',
    title: 'Airport Transfers',
    shortSummary:
      'Synchronised group coach and minibus transfers serving Heathrow, Gatwick, Manchester, Stansted, Edinburgh, and regional terminals.',
    capacityRange: '8–57 Passengers',
    intro:
      'Coordinating arrival times for an inbound tour group, corporate delegation, or school party is effortless with a dedicated airport coach transfer. We track scheduled arrival windows, plan terminal coach park pickups, and allocate vehicles sized specifically for passenger and suitcase counts.',
    highlights: [
      'Coverage across London Heathrow (LHR), Gatwick (LGW), Stansted (STN), Luton (LTN), Manchester (MAN), Birmingham (BHX), and Edinburgh (EDI)',
      'Clear terminal meeting-point instructions issued prior to departure',
      'Ample underfloor luggage capacity for international long-haul baggage allowances',
    ],
    idealFor: [
      'Inbound tour operators & travel agencies',
      'Corporate executive & conference arrivals',
      'International student & university groups',
      'Cruise port connections (Southampton, Dover)',
    ],
    faqs: [
      {
        question: 'What happens if our flight into the UK is delayed?',
        answer:
          'Provide your flight number in the Special Requirements field when booking. Our dispatch team monitors live flight arrivals and coordinates reasonable holding windows or adjusted coach bay entry.',
      },
      {
        question: 'Are airport drop-off and coach park fees included in the quote?',
        answer:
          'Every written quotation clearly itemises whether terminal coach park charges, toll crossings, and Clean Air Zone fees are included so there are no surprises.',
      },
    ],
    relatedSlugs: ['corporate-transport', 'minibus-hire', 'private-group-tours'],
    seoTitle: 'Airport Coach & Minibus Transfers UK | Heathrow, Gatwick, Manchester',
    seoDescription:
      'Private group airport transfers across UK airports including Heathrow, Gatwick, Stansted, Manchester, and Edinburgh. Request a flight-tracked coach quote.',
    imageUrl: GENERATED_IMAGES.airportCorporate,
    active: true,
  },
  {
    slug: 'corporate-transport',
    title: 'Corporate Transport',
    shortSummary:
      'Punctual executive coaches and minibuses for conferences, roadshows, staff shuttles, and hospitality events.',
    capacityRange: '8–57 Passengers',
    intro:
      'Corporate travel planners need reliable ground logistics, uniformed drivers, and clear invoicing. Albion Coachways supports UK and international businesses attending trade exhibitions at ExCeL London, NEC Birmingham, and Manchester Central, as well as daily commuter shuttles and multi-site client roadshows.',
    highlights: [
      'Executive interiors with power sockets, tables (on select coaches), and privacy glass',
      'Dedicated account coordination for multi-day conferences and delegate shuttles',
      'VAT-itemised invoicing and clear written service confirmations',
    ],
    idealFor: [
      'Annual conferences & AGM delegations',
      'Client hospitality & sporting boxes',
      'Multi-site corporate roadshows',
      'Daily last-mile business park shuttles',
    ],
    faqs: [
      {
        question: 'Can we open a corporate account or pay by invoice?',
        answer:
          'Registered UK and international corporate clients can request formal invoice terms once a quotation is approved by our commercial team.',
      },
      {
        question: 'Do you handle confidential multi-stop executive roadshows?',
        answer:
          'Yes. Share your provisional schedule via the multi-stop booking form and our corporate desk will assign a dedicated planner to coordinate standby points and security access.',
      },
    ],
    relatedSlugs: ['airport-transfers', 'event-transportation', 'coach-hire'],
    seoTitle: 'Corporate Coach & Minibus Hire UK | Business Transport | Albion Coachways',
    seoDescription:
      'Executive corporate transport across the UK for conferences, business roadshows, exhibition centres, and staff shuttles. Request a corporate quotation.',
    imageUrl: GENERATED_IMAGES.airportCorporate,
    active: true,
  },
  {
    slug: 'school-trips',
    title: 'School Trips',
    shortSummary:
      'Safety-checked educational transport for UK primary schools, secondary academies, colleges, and international study tours.',
    capacityRange: '16–70 Passengers',
    intro:
      'Educational visits demand strict compliance, seatbelts on every seat, and calm, experienced drivers. We work with schools, colleges, and youth organisations across Britain for museum visits in London, residential outdoor centres in Wales and the Lake District, and sports fixtures.',
    highlights: [
      'Three-point seatbelts fitted across all school charter vehicles',
      'Enhanced DBS-checked drivers assigned to educational bookings',
      'Clear risk-assessment documentation and operator compliance details provided on booking confirmation',
    ],
    idealFor: [
      'Museum, theatre & gallery day excursions',
      'Residential outdoor & field-study trips',
      'Inter-school sports tournaments',
      'University open days & international study groups',
    ],
    faqs: [
      {
        question: 'Can you supply operator insurance and driver DBS confirmation for school risk assessments?',
        answer:
          'Yes. Once your quotation is confirmed, our operations desk provides the operator’s public liability insurance summary, PSV licence details, and driver DBS confirmation for your educational visits coordinator.',
      },
      {
        question: 'Are coaches equipped with seatbelts for all pupils?',
        answer:
          'Yes. Every coach and minibus allocated to school and youth travel features fitted seatbelts for every passenger seat.',
      },
    ],
    relatedSlugs: ['coach-hire', 'bus-hire', 'sightseeing-tours'],
    seoTitle: 'School Trip Coach Hire UK | Safe Educational Bus Rental | Albion Coachways',
    seoDescription:
      'Safe, seatbelt-equipped coach and minibus hire for UK schools, academies, and universities. DBS-checked drivers and clear documentation for risk assessments.',
    imageUrl: GENERATED_IMAGES.executiveCoach,
    active: true,
  },
  {
    slug: 'wedding-transport',
    title: 'Wedding Transport',
    shortSummary:
      'Coordinated guest coaches and executive minibuses connecting hotels, ceremony venues, and countryside receptions.',
    capacityRange: '16–57 Passengers',
    intro:
      'Rural country estates, historic barns, and city centre venues often have limited guest parking. Hiring dedicated wedding coaches or minibuses ensures every guest arrives comfortably on time for the ceremony and returns safely at the end of the evening reception.',
    highlights: [
      'Coordinated multi-hotel pickup loops prior to the ceremony',
      'Scheduled late-evening return shuttles after the reception',
      'Option to combine vintage-style or modern executive fleet allocations',
    ],
    idealFor: [
      'Country estate & barn weddings',
      'City church-to-reception transfers',
      'Out-of-town guest hotel shuttles',
      'Weekend-long celebration logistics',
    ],
    faqs: [
      {
        question: 'Can the coach run two return trips at the end of the night?',
        answer:
          'Yes. Let us know your preferred departure times (for example an early 22:30 shuttle and a final 00:15 departure) in the Additional Notes field so we cost the exact waiting and shuttle schedule.',
      },
      {
        question: 'What if our countryside venue has a narrow lane?',
        answer:
          'Tell us the full venue postcode on your quotation request. Our planners check approach roads and turning circles to advise whether a full coach or pair of minibuses is safest.',
      },
    ],
    relatedSlugs: ['minibus-hire', 'coach-hire', 'private-group-tours'],
    seoTitle: 'Wedding Coach & Minibus Hire UK | Guest Shuttle Rental | Albion Coachways',
    seoDescription:
      'Keep wedding guests moving smoothly between hotels, ceremonies, and receptions across the UK. Request a tailored wedding coach or minibus quote.',
    imageUrl: GENERATED_IMAGES.minibusCharter,
    active: true,
  },
  {
    slug: 'private-group-tours',
    title: 'Private Group Tours',
    shortSummary:
      'Custom multi-day touring coaches for international visitors, travel agencies, heritage societies, and extended families.',
    capacityRange: '16–57 Passengers',
    intro:
      'Designed for inbound travel agencies from the US and Europe as well as UK touring clubs, our private group tour charters turn complex multi-city itineraries into relaxed, scenic journeys. Travel from London through Oxford and the Cotswolds up to York, Edinburgh, and the Scottish Highlands on your own schedule.',
    highlights: [
      'Bespoke multi-day itineraries across England, Scotland, Wales, Ireland, and Continental Europe',
      'Experienced touring drivers familiar with heritage drop-off bays and regional scenic routes',
      'Dedicated trip coordinator assisting travel agents with realistic driving times and driver rest planning',
    ],
    idealFor: [
      'US & European inbound tour groups',
      'Golf, whisky & garden heritage tours',
      'Extended family milestone holidays',
      'Performing arts & choir tours',
    ],
    faqs: [
      {
        question: 'Can we book a UK tour starting in London and finishing in Edinburgh?',
        answer:
          'Yes. One-way and open-jaw multi-day charters across Britain are regularly arranged. Share your full city-by-city schedule in the booking form for an accurate quotation.',
      },
      {
        question: 'Who covers the driver’s accommodation on multi-day tours?',
        answer:
          'Driver overnight accommodation and meal allowances can either be arranged directly by the tour operator or included within our all-inclusive quotation—just indicate your preference when requesting a quote.',
      },
    ],
    relatedSlugs: ['sightseeing-tours', 'coach-hire', 'airport-transfers'],
    seoTitle: 'Private Group Coach Tours UK & Europe | Custom Touring | Albion Coachways',
    seoDescription:
      'Bespoke multi-day coach and minibus charters for private group tours across England, Scotland, Wales, and Europe. Built for travel agencies and private groups.',
    imageUrl: GENERATED_IMAGES.heroCoach,
    active: true,
  },
  {
    slug: 'sightseeing-tours',
    title: 'Sightseeing Tours',
    shortSummary:
      'Day-excursion coaches and minibuses with panoramic windows for city sightseeing, coastal drives, and national parks.',
    capacityRange: '8–57 Passengers',
    intro:
      'Explore Britain’s landmarks without public timetable constraints. Book a private sightseeing coach for half-day or full-day circuits covering London landmarks, Stonehenge & Bath, the Cotswolds villages, the Lake District, Loch Lomond, or Snowdonia.',
    highlights: [
      'Panoramic touring coach glazing for unobstructed countryside and city views',
      'Flexible photo stops and custom lunch stopovers tailored to your group',
      'Optional coordination with Blue Badge tourist guides on request',
    ],
    idealFor: [
      'Cruise shore excursions from Southampton, Dover & Greenock',
      'London & Edinburgh landmark circuits',
      'Cotswolds, Bath & Stonehenge day trips',
      'Visiting delegations & overseas guests',
    ],
    faqs: [
      {
        question: 'Do your drivers also provide guided commentary?',
        answer:
          'Drivers focus safely on driving and route navigation. If you require professional commentary, mention this in Special Requirements and we can advise on arranging a certified Blue Badge guide.',
      },
      {
        question: 'Are sightseeing day charters available from cruise ports?',
        answer:
          'Yes. We regularly coordinate shore excursion coaches from Southampton, Dover, Portsmouth, Liverpool, and Greenock.',
      },
    ],
    relatedSlugs: ['private-group-tours', 'minibus-hire', 'coach-hire'],
    seoTitle: 'Private Sightseeing Coach Tours UK | Day Excursions | Albion Coachways',
    seoDescription:
      'Book private sightseeing coaches and minibuses for London, Stonehenge, Bath, Edinburgh, and UK scenic day tours. Request your tailored itinerary quote.',
    imageUrl: GENERATED_IMAGES.londonWestminster,
    active: true,
  },
  {
    slug: 'event-transportation',
    title: 'Event Transportation',
    shortSummary:
      'Scalable fleet logistics for concerts, sporting fixtures, trade shows, and cultural festivals across the UK.',
    capacityRange: '16–85+ Passengers',
    intro:
      'Moving large crowds smoothly into and out of major UK stadiums, racecourses, and greenfield festival sites requires careful permit planning and clear pickup marshalling. We coordinate event coaches and shuttle buses for Wembley, Twickenham, Silverstone, Ascot, Aintree, and regional arenas.',
    highlights: [
      'Coordinated coach park permits and dedicated event staging bays',
      'Single-coach supporter trips through to multi-vehicle corporate hospitality fleets',
      'Clear pre-event departure communication for event organisers and attendees',
    ],
    idealFor: [
      'Premier League, rugby & motorsport fixtures',
      'Music festivals & arena concerts',
      'Horse racing hospitality groups',
      'Large exhibitions & public conferences',
    ],
    faqs: [
      {
        question: 'Are stadium coach parking fees included in event quotes?',
        answer:
          'Coach parking permits at major stadiums and racecourses vary by venue and event. We itemise permit fees transparently in your written quotation or confirm if your organisation already holds a pass.',
      },
      {
        question: 'How long will the coach wait after a concert or match finishes?',
        answer:
          'Standard event charters include reasonable post-event assembly time at the designated coach park so all passengers can return safely from the stadium.',
      },
    ],
    relatedSlugs: ['bus-hire', 'corporate-transport', 'coach-hire'],
    seoTitle: 'Event Coach & Bus Transportation UK | Stadiums & Festivals | Albion Coachways',
    seoDescription:
      'Reliable event transportation by coach and bus for UK concerts, sporting events, festivals, and conferences. Request a custom event logistics quote.',
    imageUrl: GENERATED_IMAGES.heroCoach,
    active: true,
  },
];

export const INITIAL_DESTINATIONS: DestinationPageData[] = [
  {
    slug: 'london',
    name: 'London',
    region: 'Greater London & South East',
    tagline: 'ULEZ-compliant coach hire across Central London, Westminster, Docklands, and all London airports.',
    intro:
      'Hiring a bus or coach in London requires compliant Euro VI vehicles, careful knowledge of Transport for London coach parking bays, and realistic central-traffic scheduling. Albion Coachways coordinates executive minibuses, touring coaches, and conference shuttles across Greater London, Canary Wharf, Westminster, and Kensington.',
    attractions: [
      'Westminster Abbey, Houses of Parliament & Buckingham Palace',
      'Tower of London, Tower Bridge & South Bank cultural quarter',
      'British Museum, Natural History Museum & Kensington museums',
      'ExCeL London, O2 Arena & Wembley Stadium event districts',
    ],
    servicesAvailable: [
      'Central London sightseeing circuits',
      'Heathrow, Gatwick, Stansted & Luton group airport transfers',
      'Corporate conference & diplomatic shuttle fleets',
      'School educational museum visits',
    ],
    popularRoutes: [
      { destination: 'Heathrow Airport (LHR)', distanceNote: 'Approx. 45–75 mins', corridor: 'M4 / A4 West London' },
      { destination: 'Oxford & Bicester', distanceNote: 'Approx. 90 mins', corridor: 'M40 Westbound' },
      { destination: 'Bath & Stonehenge', distanceNote: 'Approx. 2 hrs 30 mins', corridor: 'M4 / A303' },
      { destination: 'Paris / Brussels (via Eurotunnel)', distanceNote: 'Full-day cross-channel', corridor: 'M20 Folkestone' },
    ],
    faqs: [
      {
        question: 'Are all coaches used in London compliant with ULEZ and LEZ rules?',
        answer:
          'Yes. Vehicles allocated to Greater London journeys meet Euro VI Ultra Low Emission Zone and Low Emission Zone requirements, with any applicable charges transparently accounted for in your quotation.',
      },
      {
        question: 'Where can private coaches pick up and drop off near Central London attractions?',
        answer:
          'Our dispatch team plans official TfL-approved coach set-down bays and coach parks at Victoria, Westminster, Tower Hill, and South Kensington to keep boarding safe and legal.',
      },
    ],
    seoTitle: 'Coach Hire London | Bus & Minibus Rental in Greater London | Albion Coachways',
    seoDescription:
      'Book ULEZ-compliant coach hire, minibus rental, and airport transfers in London. Serving Westminster, ExCeL, Heathrow, Gatwick, and UK day tours.',
    lat: 51.5072,
    lng: -0.1276,
    imageUrl: GENERATED_IMAGES.londonWestminster,
    active: true,
  },
  {
    slug: 'manchester',
    name: 'Manchester',
    region: 'North West England',
    tagline: 'Executive coach and minibus hire across Greater Manchester, MediaCityUK, Old Trafford, and Manchester Airport.',
    intro:
      'As the commercial and sporting hub of Northern England, Manchester sees year-round demand for corporate conference coaches, football matchday transfers, university charters, and Manchester Airport (MAN) group pickups. We coordinate reliable vehicles across Salford Quays, Deansgate, and the wider Pennine region.',
    attractions: [
      'Old Trafford & Etihad Stadium matchday precincts',
      'MediaCityUK, Imperial War Museum North & Salford Quays',
      'Manchester Central Convention Complex & Spinningfields',
      'Science and Industry Museum & Northern Quarter',
    ],
    servicesAvailable: [
      'Manchester Airport (MAN) group transfers',
      'Corporate & media production transport',
      'Matchday & arena concert coach hire',
      'Peak District & Lake District day excursions',
    ],
    popularRoutes: [
      { destination: 'Manchester Airport (MAN)', distanceNote: 'Approx. 25–40 mins', corridor: 'M56 Corridor' },
      { destination: 'Liverpool & Albert Dock', distanceNote: 'Approx. 60 mins', corridor: 'M62 Westbound' },
      { destination: 'Lake District (Windermere)', distanceNote: 'Approx. 1 hr 45 mins', corridor: 'M6 Northbound' },
      { destination: 'London Central', distanceNote: 'Approx. 4 hrs 15 mins', corridor: 'M6 / M1 Southbound' },
    ],
    faqs: [
      {
        question: 'Do you arrange coach parking for Old Trafford and Etihad Stadium events?',
        answer:
          'Yes. When you submit your fixture date, our operations team confirms designated stadium coach parking options and pre-match arrival times.',
      },
    ],
    seoTitle: 'Coach Hire Manchester | Bus & Minibus Rental Manchester | Albion Coachways',
    seoDescription:
      'Private coach hire and minibus rental across Greater Manchester, Salford Quays, and Manchester Airport. Request a tailored group travel quote today.',
    lat: 53.4808,
    lng: -2.2426,
    imageUrl: GENERATED_IMAGES.executiveCoach,
    active: true,
  },
  {
    slug: 'birmingham',
    name: 'Birmingham',
    region: 'West Midlands',
    tagline: 'Midlands-wide coach charter connecting NEC Birmingham, ICC, Birmingham Airport, and UK-wide motorways.',
    intro:
      'Positioned at the crossroads of the UK motorway network, Birmingham is a premier base for national trade exhibitions at the NEC, corporate meetings at the ICC, school trips, and Midlands group departures. Our fleet network covers Solihull, Edgbaston, Coventry, and Wolverhampton.',
    attractions: [
      'NEC Birmingham & Resorts World Arena',
      'International Convention Centre (ICC) & Brindleyplace',
      'Cadbury World in Bournville & Black Country Living Museum',
      'Symphony Hall, Bullring & Jewellery Quarter',
    ],
    servicesAvailable: [
      'NEC & ICC exhibition delegate shuttles',
      'Birmingham Airport (BHX) group pickups',
      'School trips to Cadbury World & Warwick Castle',
      'Midlands corporate & sporting hospitality coaches',
    ],
    popularRoutes: [
      { destination: 'NEC & Birmingham Airport (BHX)', distanceNote: 'Approx. 25–35 mins', corridor: 'M42 / A45' },
      { destination: 'Stratford-upon-Avon & Warwick', distanceNote: 'Approx. 50 mins', corridor: 'M40 Southbound' },
      { destination: 'Oxford', distanceNote: 'Approx. 1 hr 25 mins', corridor: 'M40 Corridor' },
      { destination: 'London', distanceNote: 'Approx. 2 hrs 30 mins', corridor: 'M40 / M1' },
    ],
    faqs: [
      {
        question: 'Are your vehicles compliant with the Birmingham Clean Air Zone?',
        answer:
          'Yes. Coaches and minibuses assigned to central Birmingham routes meet Clean Air Zone emission requirements.',
      },
    ],
    seoTitle: 'Coach Hire Birmingham | NEC & Midlands Bus Rental | Albion Coachways',
    seoDescription:
      'Hire private coaches and minibuses in Birmingham for NEC exhibitions, ICC conferences, school trips, and BHX airport transfers. Request a custom quote.',
    lat: 52.4862,
    lng: -1.8904,
    imageUrl: GENERATED_IMAGES.airportCorporate,
    active: true,
  },
  {
    slug: 'liverpool',
    name: 'Liverpool',
    region: 'North West England',
    tagline: 'Private coach and minibus hire for Liverpool waterfront tours, Anfield, cruise terminals, and North Wales.',
    intro:
      'From Beatles heritage tours and Royal Albert Dock excursions to Liverpool Cruise Terminal charters and matchday coaches for Anfield and Goodison, Liverpool offers rich group travel demand. We provide clean, modern coaches for visiting domestic and international groups.',
    attractions: [
      'Royal Albert Dock & Merseyside Maritime Museum',
      'Liverpool Cathedral, Cavern Quarter & The Beatles Story',
      'Anfield Stadium & Liverpool Cruise Terminal',
      'ACC Liverpool Exhibition & Arena Waterfront',
    ],
    servicesAvailable: [
      'Cruise ship shore excursions',
      'Liverpool John Lennon & Manchester Airport transfers',
      'Music heritage & cultural sightseeing tours',
      'North Wales & Chester day charters',
    ],
    popularRoutes: [
      { destination: 'Chester & Cheshire Oaks', distanceNote: 'Approx. 45 mins', corridor: 'M53 Southbound' },
      { destination: 'Manchester & MAN Airport', distanceNote: 'Approx. 55 mins', corridor: 'M62 Eastbound' },
      { destination: 'Snowdonia (Eryri) National Park', distanceNote: 'Approx. 1 hr 45 mins', corridor: 'A55 North Wales' },
    ],
    faqs: [
      {
        question: 'Do you pick up groups directly at Liverpool Cruise Terminal?',
        answer:
          'Yes. Our dispatch desk coordinates with port coach staging marshals at Princes Parade for smooth cruise embarkation and shore excursions.',
      },
    ],
    seoTitle: 'Coach Hire Liverpool | Group Bus & Minibus Rental | Albion Coachways',
    seoDescription:
      'Private coach hire in Liverpool for cruise terminals, Albert Dock sightseeing, Anfield trips, and North West transfers. Request a free quote.',
    lat: 53.4084,
    lng: -2.9916,
    imageUrl: GENERATED_IMAGES.minibusCharter,
    active: true,
  },
  {
    slug: 'leeds',
    name: 'Leeds',
    region: 'Yorkshire & the Humber',
    tagline: 'West Yorkshire coach and minibus charters serving Leeds city centre, Harrogate, and the Yorkshire Dales.',
    intro:
      'Leeds combines thriving financial and legal districts with easy access to the Yorkshire Dales, Harrogate Convention Centre, and Headingley Stadium. Our Yorkshire coach partners serve corporate teams, university departments, and private group tours across West and North Yorkshire.',
    attractions: [
      'Royal Armouries Museum & Leeds Dock',
      'First Direct Arena & Headingley Stadium',
      'Harewood House & Roundhay Park',
      'Victoria Quarter & Leeds Corn Exchange',
    ],
    servicesAvailable: [
      'Leeds Bradford & Manchester Airport transfers',
      'Harrogate Convention Centre delegate coaches',
      'Yorkshire Dales & Brontë Country tours',
      'University & school trip charters',
    ],
    popularRoutes: [
      { destination: 'York Historic Centre', distanceNote: 'Approx. 45 mins', corridor: 'A64 Eastbound' },
      { destination: 'Harrogate', distanceNote: 'Approx. 35 mins', corridor: 'A61 Northbound' },
      { destination: 'Yorkshire Dales (Skipton / Malham)', distanceNote: 'Approx. 1 hr', corridor: 'A65 North West' },
    ],
    faqs: [
      {
        question: 'Can we book a minibus for rural Yorkshire Dales villages?',
        answer:
          'Yes. For narrow Dales lanes and small village pubs or trailheads, our 16-seat and 24-seat minibuses are ideal.',
      },
    ],
    seoTitle: 'Coach Hire Leeds | West Yorkshire Minibus & Bus Rental | Albion Coachways',
    seoDescription:
      'Book reliable coach and minibus hire in Leeds and West Yorkshire for corporate travel, university outings, and Yorkshire Dales tours.',
    lat: 53.8008,
    lng: -1.5491,
    imageUrl: GENERATED_IMAGES.heroCoach,
    active: true,
  },
  {
    slug: 'bristol',
    name: 'Bristol',
    region: 'South West England',
    tagline: 'South West coach hire connecting Bristol Harbourside, Bristol Airport, Bath, and the Cotswolds.',
    intro:
      'As the gateway to the South West, Bristol connects aerospace and tech employers, two major universities, and cultural festivals with Bath, Somerset, Devon, and South Wales. Albion Coachways coordinates Clean Air Zone compliant coaches and minibuses throughout the Bristol region.',
    attractions: [
      'Clifton Suspension Bridge & Avon Gorge',
      'SS Great Britain & Bristol Harbourside',
      'Bristol Beacon, Aerospace Bristol & Ashton Court',
      'Cabot Circus & St Nicholas Market',
    ],
    servicesAvailable: [
      'Bristol Airport (BRS) group transfers',
      'Bath & Cotswolds private sightseeing tours',
      'Corporate shuttle routes for Filton & Temple Quarter',
      'Wedding & festival coaches across Somerset',
    ],
    popularRoutes: [
      { destination: 'Bath Georgian Quarter', distanceNote: 'Approx. 35 mins', corridor: 'A4 Eastbound' },
      { destination: 'Cardiff Central', distanceNote: 'Approx. 1 hr', corridor: 'M4 Westbound' },
      { destination: 'Bristol Airport (BRS)', distanceNote: 'Approx. 25–35 mins', corridor: 'A38 Southbound' },
    ],
    faqs: [
      {
        question: 'Are Bristol coaches compliant with the Bristol Clean Air Zone?',
        answer:
          'Yes. We assign Euro VI vehicles suited to Bristol’s Clean Air Zone requirements.',
      },
    ],
    seoTitle: 'Coach Hire Bristol | South West Bus & Minibus Rental | Albion Coachways',
    seoDescription:
      'Charter clean-air compliant coaches and minibuses in Bristol for BRS airport transfers, Bath day tours, corporate shuttles, and South West weddings.',
    lat: 51.4545,
    lng: -2.5879,
    imageUrl: GENERATED_IMAGES.minibusCharter,
    active: true,
  },
  {
    slug: 'edinburgh',
    name: 'Edinburgh',
    region: 'Scotland',
    tagline: 'Scottish touring coaches and airport transfers across Edinburgh Old Town, the Royal Mile, and the Highlands.',
    intro:
      'Edinburgh is one of Europe’s premier destinations for heritage group tours, academic conferences, festival hospitality, and Scottish Highlands departures. Albion Coachways supports groups arriving at Edinburgh Airport (EDI) and staying across New Town, Leith, and the Lothians.',
    attractions: [
      'Edinburgh Castle, Royal Mile & Holyrood Palace',
      'Calton Hill, Arthur’s Seat & National Museum of Scotland',
      'Royal Yacht Britannia at Leith',
      'EICC Conference Centre & Murrayfield Stadium',
    ],
    servicesAvailable: [
      'Edinburgh Airport (EDI) group transfers',
      'Highlands, Loch Ness & St Andrews touring coaches',
      'Festival & Murrayfield rugby event coaches',
      'Private golf & whisky tour charters',
    ],
    popularRoutes: [
      { destination: 'Glasgow City Centre', distanceNote: 'Approx. 1 hr 15 mins', corridor: 'M8 Westbound' },
      { destination: 'St Andrews & Fife Coast', distanceNote: 'Approx. 1 hr 35 mins', corridor: 'M90 / A91' },
      { destination: 'Inverness & Loch Ness', distanceNote: 'Approx. 3 hrs 30 mins', corridor: 'A9 Northbound' },
    ],
    faqs: [
      {
        question: 'Can we arrange multi-day Highland coach tours starting in Edinburgh?',
        answer:
          'Yes. Multi-day touring itineraries covering Stirling, Glencoe, Isle of Skye, and Inverness are among our most requested Scottish charters.',
      },
    ],
    seoTitle: 'Coach Hire Edinburgh | Scottish Touring & Bus Rental | Albion Coachways',
    seoDescription:
      'Book private coach hire and minibuses in Edinburgh for EDI airport transfers, Highlands tours, golf trips, and conference transport across Scotland.',
    lat: 55.9533,
    lng: -3.1883,
    imageUrl: GENERATED_IMAGES.edinburghOldTown,
    active: true,
  },
  {
    slug: 'glasgow',
    name: 'Glasgow',
    region: 'Scotland',
    tagline: 'West of Scotland coach hire for SEC Glasgow, Glasgow Airport, Loch Lomond, and Western Isles ferry ports.',
    intro:
      'Glasgow’s vibrant convention venues, music arenas, and proximity to Loch Lomond and the Trossachs make it an ideal base for business and leisure charters. We serve Glasgow Airport (GLA), Prestwick, Greenock cruise terminal, and ferry terminals in Oban and Ardrossan.',
    attractions: [
      'SEC Campus, OVO Hydro & Finnieston',
      'Kelvingrove Art Gallery & University of Glasgow',
      'Glasgow Cathedral & George Square',
      'Riverside Museum & Clyde Waterfront',
    ],
    servicesAvailable: [
      'Glasgow Airport (GLA) & Greenock port transfers',
      'SEC & OVO Hydro event and conference shuttles',
      'Loch Lomond, Trossachs & Oban ferry connections',
      'School, university & sports club coaches',
    ],
    popularRoutes: [
      { destination: 'Loch Lomond (Balloch / Luss)', distanceNote: 'Approx. 40 mins', corridor: 'A82 North West' },
      { destination: 'Edinburgh', distanceNote: 'Approx. 1 hr 15 mins', corridor: 'M8 Eastbound' },
      { destination: 'Oban Ferry Terminal', distanceNote: 'Approx. 2 hrs 30 mins', corridor: 'A82 / A85' },
    ],
    faqs: [
      {
        question: 'Are vehicles LEZ-compliant for central Glasgow pickups?',
        answer:
          'Yes. Vehicles operating within Glasgow’s Low Emission Zone meet required Euro VI diesel or zero-emission standards.',
      },
    ],
    seoTitle: 'Coach Hire Glasgow | Bus & Minibus Rental West Scotland | Albion Coachways',
    seoDescription:
      'Private coach hire in Glasgow for SEC conferences, Glasgow Airport, Greenock cruise transfers, and Loch Lomond day tours. Request a quote.',
    lat: 55.8642,
    lng: -4.2518,
    imageUrl: GENERATED_IMAGES.edinburghOldTown,
    active: true,
  },
  {
    slug: 'oxford',
    name: 'Oxford',
    region: 'South East England',
    tagline: 'Academic, tourist, and corporate coach hire across Oxford colleges, Blenheim Palace, and the Cotswolds.',
    intro:
      'Oxford welcomes international academic conferences, school study groups, and heritage visitors year-round. Because Oxford’s historic core has strict coach set-down zones and Zero Emission Zone streets, knowledgeable drivers and careful bay planning are essential.',
    attractions: [
      'Bodleian Library, Radcliffe Camera & University Colleges',
      'Ashmolean Museum & Pitt Rivers Museum',
      'Blenheim Palace in nearby Woodstock',
      'Bicester Village shopping destination',
    ],
    servicesAvailable: [
      'University & summer school group charters',
      'Heathrow & Gatwick academic arrivals',
      'Cotswolds & Blenheim Palace day tours',
      'Executive minibuses for narrow city streets',
    ],
    popularRoutes: [
      { destination: 'Blenheim Palace (Woodstock)', distanceNote: 'Approx. 25 mins', corridor: 'A44 North' },
      { destination: 'London Central', distanceNote: 'Approx. 1 hr 35 mins', corridor: 'M40 Eastbound' },
      { destination: 'Heathrow Airport (LHR)', distanceNote: 'Approx. 1 hr 5 mins', corridor: 'M40 / M25' },
    ],
    faqs: [
      {
        question: 'Where do coaches drop off in Oxford city centre?',
        answer:
          'Coaches use designated Oxford coach drop-off bays such as St Giles or Redbridge Coach Park depending on vehicle size and itinerary.',
      },
    ],
    seoTitle: 'Coach Hire Oxford | University & Cotswolds Bus Rental | Albion Coachways',
    seoDescription:
      'Charter coaches and minibuses in Oxford for university groups, summer schools, Blenheim Palace, and Cotswolds day tours. Request a quote.',
    lat: 51.752,
    lng: -1.2577,
    imageUrl: GENERATED_IMAGES.minibusCharter,
    active: true,
  },
  {
    slug: 'cambridge',
    name: 'Cambridge',
    region: 'East of England',
    tagline: 'Reliable coach and minibus charter for Cambridge colleges, science parks, Stansted Airport, and East Anglia.',
    intro:
      'Home to historic university colleges and a thriving biomedical and technology corridor, Cambridge generates steady demand for academic delegations, international summer schools, corporate commuter shuttles, and Stansted Airport transfers.',
    attractions: [
      'King’s College Chapel & The Backs',
      'Fitzwilliam Museum & Cambridge University Botanic Garden',
      'Imperial War Museum Duxford',
      'Cambridge Science Park & Biomedical Campus',
    ],
    servicesAvailable: [
      'London Stansted (STN) & Heathrow group transfers',
      'Corporate science park & conference shuttles',
      'International school & college study visits',
      'Wedding guest minibuses for Cambridgeshire barns',
    ],
    popularRoutes: [
      { destination: 'London Stansted Airport (STN)', distanceNote: 'Approx. 40 mins', corridor: 'M11 Southbound' },
      { destination: 'IWM Duxford', distanceNote: 'Approx. 20 mins', corridor: 'M11 / A505' },
      { destination: 'London King’s Cross / Central', distanceNote: 'Approx. 1 hr 30 mins', corridor: 'M11 / A10' },
    ],
    faqs: [
      {
        question: 'Can coaches drop off near the historic Cambridge colleges?',
        answer:
          'Yes, using approved Cambridge City Council coach drop-off points such as Queens’ Road (near The Backs) before laying over at designated coach parks.',
      },
    ],
    seoTitle: 'Coach Hire Cambridge | Minibus & Academic Bus Rental | Albion Coachways',
    seoDescription:
      'Book private coach and minibus hire in Cambridge for university visits, Stansted Airport transfers, science parks, and weddings across East Anglia.',
    lat: 52.2053,
    lng: 0.1218,
    imageUrl: GENERATED_IMAGES.minibusCharter,
    active: true,
  },
  {
    slug: 'brighton',
    name: 'Brighton',
    region: 'South East England',
    tagline: 'Coastal coach and minibus hire serving Brighton Centre conferences, seafront events, Gatwick, and Sussex.',
    intro:
      'Brighton & Hove hosts major national conferences, coastal festivals, language school excursions, and South Downs country weddings. With London Gatwick Airport just up the A23/M23 corridor, we make coastal group logistics effortless.',
    attractions: [
      'Royal Pavilion, Brighton Palace Pier & The Lanes',
      'Brighton Centre & Amex Stadium (Falmer)',
      'British Airways i360 & Brighton Marina',
      'Seven Sisters Country Park & South Downs National Park',
    ],
    servicesAvailable: [
      'London Gatwick (LGW) group transfers',
      'Brighton Centre conference delegate coaches',
      'Language school & youth study excursions',
      'Sussex vineyard & South Downs minibus tours',
    ],
    popularRoutes: [
      { destination: 'London Gatwick Airport (LGW)', distanceNote: 'Approx. 35–45 mins', corridor: 'A23 / M23 Northbound' },
      { destination: 'Seven Sisters & Eastbourne', distanceNote: 'Approx. 45 mins', corridor: 'A259 Coast Road' },
      { destination: 'London Central', distanceNote: 'Approx. 1 hr 50 mins', corridor: 'A23 / M23' },
    ],
    faqs: [
      {
        question: 'Do you serve Sussex vineyard tours for small groups?',
        answer:
          'Yes. Our 8 to 24 seat executive minibuses are popular for corporate hospitality and private tasting tours across East and West Sussex.',
      },
    ],
    seoTitle: 'Coach Hire Brighton | Sussex & Gatwick Bus Rental | Albion Coachways',
    seoDescription:
      'Hire coaches and minibuses in Brighton & Hove for Gatwick transfers, Brighton Centre conferences, language schools, and Sussex weddings.',
    lat: 50.8225,
    lng: -0.1372,
    imageUrl: GENERATED_IMAGES.executiveCoach,
    active: true,
  },
  {
    slug: 'nottingham',
    name: 'Nottingham',
    region: 'East Midlands',
    tagline: 'East Midlands coach charter for Nottingham universities, Motorpoint Arena, East Midlands Airport, and Sherwood Forest.',
    intro:
      'Centrally located in the East Midlands, Nottingham is a hub for university sport, arena concerts, heritage tours to Sherwood Forest and Chatsworth House, and group departures via East Midlands Airport (EMA).',
    attractions: [
      'Nottingham Castle & Lace Market',
      'Motorpoint Arena & Trent Bridge Cricket Ground',
      'Wollaton Hall & Deer Park',
      'Sherwood Forest & Major Oak',
    ],
    servicesAvailable: [
      'East Midlands Airport (EMA) transfers',
      'University & sports society away-day coaches',
      'Peak District & Chatsworth House day trips',
      'Corporate & wedding charters across Nottinghamshire',
    ],
    popularRoutes: [
      { destination: 'East Midlands Airport (EMA)', distanceNote: 'Approx. 25–35 mins', corridor: 'A453 / M1' },
      { destination: 'Chatsworth House & Bakewell', distanceNote: 'Approx. 1 hr 15 mins', corridor: 'A610 / A6' },
      { destination: 'Birmingham / NEC', distanceNote: 'Approx. 1 hr 10 mins', corridor: 'M1 / M42' },
    ],
    faqs: [
      {
        question: 'Can university sports clubs book regular away-fixture coaches?',
        answer:
          'Yes. University and amateur clubs can submit fixture lists or individual matches for swift quotation turnaround.',
      },
    ],
    seoTitle: 'Coach Hire Nottingham | East Midlands Bus & Minibus Rental | Albion Coachways',
    seoDescription:
      'Reliable coach and minibus hire in Nottingham for EMA airport transfers, university fixtures, corporate events, and Peak District tours.',
    lat: 52.9548,
    lng: -1.1581,
    imageUrl: GENERATED_IMAGES.executiveCoach,
    active: true,
  },
  {
    slug: 'newcastle',
    name: 'Newcastle',
    region: 'North East England',
    tagline: 'North East coach and minibus hire across Newcastle Quayside, Gateshead, Durham, and Northumberland.',
    intro:
      'Newcastle upon Tyne anchors North East business, coastal tourism, and cross-border charters into Scotland. From Newcastle Airport (NCL) and the Port of Tyne cruise terminal to Alnwick Castle and Hadrian’s Wall, we coordinate dependable group transport.',
    attractions: [
      'Newcastle Quayside, Tyne Bridge & Gateshead Millennium Bridge',
      'St James’ Park & Utilita Arena',
      'The Glasshouse International Centre for Music & BALTIC',
      'Hadrian’s Wall & Alnwick Castle (Northumberland)',
    ],
    servicesAvailable: [
      'Newcastle Airport (NCL) & Port of Tyne transfers',
      'Northumberland coast & Hadrian’s Wall tours',
      'Corporate & offshore crew transfers',
      'Durham University & school excursions',
    ],
    popularRoutes: [
      { destination: 'Durham Cathedral & City', distanceNote: 'Approx. 30 mins', corridor: 'A1(M) Southbound' },
      { destination: 'Alnwick Castle & Bamburgh', distanceNote: 'Approx. 55 mins', corridor: 'A1 Northbound' },
      { destination: 'Edinburgh', distanceNote: 'Approx. 2 hrs 30 mins', corridor: 'A1 / A68' },
    ],
    faqs: [
      {
        question: 'Do you cover Port of Tyne ferry and cruise departures?',
        answer:
          'Yes. We provide direct group coach transfers connecting Newcastle Central Station and NCL Airport with North Shields International Passenger Terminal.',
      },
    ],
    seoTitle: 'Coach Hire Newcastle | North East Bus & Minibus Rental | Albion Coachways',
    seoDescription:
      'Book private coach hire and minibuses in Newcastle upon Tyne for NCL airport transfers, Hadrian’s Wall tours, Durham, and Port of Tyne.',
    lat: 54.9783,
    lng: -1.6178,
    imageUrl: GENERATED_IMAGES.heroCoach,
    active: true,
  },
  {
    slug: 'cardiff',
    name: 'Cardiff',
    region: 'Wales',
    tagline: 'Welsh capital coach hire for Principality Stadium events, Cardiff Bay, Cardiff Airport, and Bannau Brycheiniog.',
    intro:
      'Cardiff combines world-class international rugby and concert venues with stunning Welsh coastal and mountain landscapes within an hour’s drive. Albion Coachways provides stadium event coaches, corporate charters, and group tours across South and West Wales.',
    attractions: [
      'Principality Stadium & Cardiff Castle',
      'Cardiff Bay, Wales Millennium Centre & Senedd',
      'St Fagans National Museum of History',
      'Bannau Brycheiniog (Brecon Beacons) National Park',
    ],
    servicesAvailable: [
      'Principality Stadium matchday & concert coaches',
      'Cardiff Airport (CWL) & Bristol Airport transfers',
      'Brecon Beacons & Pembrokeshire group tours',
      'Corporate & government delegation transport',
    ],
    popularRoutes: [
      { destination: 'Bristol & Bristol Airport', distanceNote: 'Approx. 1 hr', corridor: 'M4 Eastbound' },
      { destination: 'Swansea & Gower Peninsula', distanceNote: 'Approx. 1 hr', corridor: 'M4 Westbound' },
      { destination: 'Brecon Beacons (Bannau Brycheiniog)', distanceNote: 'Approx. 55 mins', corridor: 'A470 Northbound' },
    ],
    faqs: [
      {
        question: 'How do Principality Stadium road closures affect coach pickups?',
        answer:
          'On major matchdays and concerts, central Cardiff roads close to traffic. Our operations team confirms official Sophia Gardens or Civic Centre coach park locations in advance.',
      },
    ],
    seoTitle: 'Coach Hire Cardiff | Wales Bus & Minibus Rental | Albion Coachways',
    seoDescription:
      'Hire private coaches and minibuses in Cardiff for Principality Stadium events, Cardiff Bay corporate trips, airport transfers, and Wales tours.',
    lat: 51.4816,
    lng: -3.1791,
    imageUrl: GENERATED_IMAGES.executiveCoach,
    active: true,
  },
  {
    slug: 'york',
    name: 'York',
    region: 'Yorkshire & the Humber',
    tagline: 'Heritage coach and minibus charters for York Minster, Castle Howard, North York Moors, and school history trips.',
    intro:
      'York’s medieval walls, Minster, and National Railway Museum make it one of Britain’s top school, heritage, and international tour destinations. Because large coaches cannot enter narrow medieval streets, careful drop-off coordination at York’s perimeter bays is built into every charter.',
    attractions: [
      'York Minster, The Shambles & City Walls',
      'National Railway Museum & JORVIK Viking Centre',
      'Castle Howard & York Racecourse',
      'North York Moors & Whitby Abbey',
    ],
    servicesAvailable: [
      'Primary & secondary school history trip coaches',
      'York Racecourse corporate hospitality transport',
      'Castle Howard & Whitby sightseeing charters',
      'Wedding minibuses across North Yorkshire',
    ],
    popularRoutes: [
      { destination: 'Castle Howard', distanceNote: 'Approx. 30 mins', corridor: 'A64 North East' },
      { destination: 'Whitby & North York Moors', distanceNote: 'Approx. 1 hr 20 mins', corridor: 'A169 Scenic Route' },
      { destination: 'Leeds / Manchester Airport', distanceNote: 'Approx. 45 mins / 1 hr 45 mins', corridor: 'A64 / M62' },
    ],
    faqs: [
      {
        question: 'Where do sightseeing coaches drop passengers off in York?',
        answer:
          'Coaches use designated City of York drop-off bays such as Union Terrace or St George’s Field, a short walk from York Minster and the Shambles.',
      },
    ],
    seoTitle: 'Coach Hire York | Heritage & School Trip Bus Rental | Albion Coachways',
    seoDescription:
      'Book private coach and minibus hire in York for school trips, York Racecourse hospitality, Castle Howard, and North York Moors sightseeing.',
    lat: 53.9591,
    lng: -1.0815,
    imageUrl: GENERATED_IMAGES.edinburghOldTown,
    active: true,
  },
];

export const INITIAL_FAQS: FaqRecord[] = [
  {
    id: 1,
    category: 'Bus Hire',
    question: 'What sizes of buses, coaches, and minibuses can we request?',
    answer:
      'You can request quotations for 8–16 seat executive minibuses, 19–29 seat midi-coaches, 33–49 seat standard touring coaches, 49–57 seat executive coaches with washrooms, and 70–85 seat high-capacity vehicles.',
    sortOrder: 1,
  },
  {
    id: 2,
    category: 'Bus Hire',
    question: 'Do all vehicle rentals include a professional driver?',
    answer:
      'Yes. Every booking is a driver-operated charter with a qualified PSV-licensed driver. We do not offer self-drive minibus or coach hire.',
    sortOrder: 2,
  },
  {
    id: 3,
    category: 'Booking',
    question: 'Is my submission an instant confirmed booking or a quotation request?',
    answer:
      'Submitting the booking form generates a unique Booking Reference and submits a formal Quotation Request. Our UK operations desk verifies vehicle availability, driver hours, and exact routing before sending a formal written quotation for your confirmation.',
    sortOrder: 3,
  },
  {
    id: 4,
    category: 'Booking',
    question: 'Can we book multi-stop journeys or European cross-channel charters?',
    answer:
      'Yes. Select "Multi-stop" on the booking form and list intermediate pickups, waypoints, or Dover/Eurotunnel crossing requirements. Our planners handle both UK domestic and European itineraries.',
    sortOrder: 4,
  },
  {
    id: 5,
    category: 'Pricing',
    question: 'What factors determine the quotation price for UK coach hire?',
    answer:
      'Quotations are calculated from total mileage, journey duration, vehicle specification, seasonal demand, required driver hours/overnights, and any airport coach park, ULEZ, or toll charges.',
    sortOrder: 5,
  },
  {
    id: 6,
    category: 'Pricing',
    question: 'Are Clean Air Zone and London ULEZ charges included in the quote?',
    answer:
      'Yes. Your written quotation states all applicable Clean Air Zone, ULEZ, and motorway toll charges transparently prior to confirmation.',
    sortOrder: 6,
  },
  {
    id: 7,
    category: 'Cancellation',
    question: 'How do amendments and cancellations work?',
    answer:
      'Before a quotation is confirmed, there is no obligation or fee to adjust dates or cancel your enquiry. Once a quotation is formally confirmed, full cancellation and amendment terms are supplied clearly in your booking agreement.',
    sortOrder: 7,
  },
  {
    id: 8,
    category: 'Destinations',
    question: 'Which parts of the United Kingdom do you cover?',
    answer:
      'We coordinate pickups and drop-offs across England, Scotland, Wales, and Northern Ireland—including all major cities, airports, cruise ports, and rural touring regions—and also assist European and US group organisers planning UK visits.',
    sortOrder: 8,
  },
  {
    id: 9,
    category: 'Travel Arrangements',
    question: 'Can we request wheelchair-accessible coaches or extra luggage space?',
    answer:
      'Yes. Use the Luggage Requirements and Special Requirements fields on the booking form to specify wheelchair lift access, oversized sports equipment, or musical instruments so an appropriate vehicle is allocated.',
    sortOrder: 9,
  },
];

export const INITIAL_SITE_CONTENT: SiteContentRecord[] = [
  {
    key: 'hero_headline',
    label: 'Homepage Hero Headline',
    value: 'Private Bus & Coach Hire Across the United Kingdom',
    updatedAt: new Date().toISOString(),
  },
  {
    key: 'hero_subheadline',
    label: 'Homepage Hero Subheadline',
    value:
      'Coordinated executive coaches, minibuses, airport transfers, and group touring for UK businesses, schools, and international visitors.',
    updatedAt: new Date().toISOString(),
  },
  {
    key: 'company_mission',
    label: 'About Us Mission Statement',
    value:
      'Albion Coachways connects group travel organisers with vetted UK coach and minibus operators through transparent quotation workflows, safety-first driver standards, and responsive human dispatch.',
    updatedAt: new Date().toISOString(),
  },
  {
    key: 'support_phone',
    label: 'Customer Support Phone (Placeholder Demo Line)',
    value: '+44 (0) 20 7946 0192',
    updatedAt: new Date().toISOString(),
  },
  {
    key: 'support_email',
    label: 'Customer Support Email',
    value: 'bookings@albioncoachways.co.uk',
    updatedAt: new Date().toISOString(),
  },
  {
    key: 'operating_hours',
    label: 'Operations Desk Hours',
    value: 'Monday – Sunday, 07:00 – 22:00 GMT/BST (24/7 active trip dispatch support)',
    updatedAt: new Date().toISOString(),
  },
];
