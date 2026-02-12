import { DayPlan, ChecklistItem } from './types';

export const TRIP_START_DATE = new Date('2026-08-01T00:00:00');
export const TRIP_END_DATE = new Date('2026-08-05T23:59:59');
export const TOTAL_BUDGET_INR = 160000;
export const VND_TO_INR_RATE = 0.0033;

export const EXPENSE_CATEGORIES = [
  { name: 'Dining & Cafes', budget: 11500 },
  { name: 'Shopping', budget: 15000 },
  { name: 'Local Transport', budget: 3000 },
  { name: 'Connectivity', budget: 2000 },
  { name: 'Contingency', budget: 2000 },
];

export const PERSONAL_SPENDING_TARGET = 33500;

export const FIXED_EXPENSES_DATA = [
  { 
    name: 'Zahra Tours: Luxury Vietnam Package', 
    inr: 59980, 
    type: 'trip',
    details: [
      'Fivitel (Da Nang)',
      'Bonne Nuit (Hanoi)',
      'Ba Na Hills',
      'Golden Bridge',
      'Cruise (Full Board)',
      'All Transfers',
      'Daily Breakfast',
      'Lunch (Day 2 & 4)',
      'Dinner (Day 1)'
    ]
  },
  { 
    name: 'Flight: Kochi -> Da Nang', 
    inr: 23000, 
    type: 'flights',
    flightDetails: {
      from: 'Kochi',
      fromCode: 'COK',
      to: 'Da Nang',
      toCode: 'DAD',
      depTime: '04:20 AM',
      arrTime: '10:50 AM',
      flightNo: 'VN-261',
      passengers: '2 Passengers',
      baggage: '40kg Total'
    }
  },
  { 
    name: 'Flight: Da Nang -> Hanoi', 
    inr: 12000, 
    type: 'flights',
    flightDetails: {
      from: 'Da Nang',
      fromCode: 'DAD',
      to: 'Hanoi',
      toCode: 'HAN',
      depTime: '07:30 AM',
      arrTime: '08:55 AM',
      flightNo: 'VN-152',
      passengers: '2 Passengers',
      baggage: '40kg Total'
    }
  },
  { 
    name: 'Flight: Hanoi -> Kochi', 
    inr: 24000, 
    type: 'flights',
    flightDetails: {
      from: 'Hanoi',
      fromCode: 'HAN',
      to: 'Kochi',
      toCode: 'COK',
      depTime: '11:45 PM',
      arrTime: '04:15 AM (+1)',
      flightNo: 'VN-398',
      passengers: '2 Passengers',
      baggage: '40kg Total'
    }
  },
  { 
    name: 'E-Visa: Vietnam Approved', 
    inr: 4200, 
    type: 'visa',
    visaDetails: {
      visaNumber: 'EV2026-NAM-1102',
      validFrom: '01 AUG 2026',
      validTo: '31 AUG 2026',
      passportNo: 'L261XXXX8',
      type: 'TOURIST / SINGLE'
    }
  },
  { 
    name: 'Dining & Cafes Budget', 
    inr: 11500, 
    type: 'personal',
    category: 'Dining & Cafes',
    details: ['Premium Rooftop Dinner', 'Coffee Stops', 'Lunches not in package']
  },
  { 
    name: 'Shopping Budget', 
    inr: 15000, 
    type: 'personal',
    category: 'Shopping',
    details: ['Coffee beans', 'Silk clothes', 'Souvenirs in Hoi An']
  },
  { 
    name: 'Local Transport (Grab)', 
    inr: 3000, 
    type: 'personal',
    category: 'Local Transport',
    details: ['Hotel <-> Old Quarter', 'Hotel <-> Restaurants']
  },
  { 
    name: 'Connectivity (SIMs)', 
    inr: 2000, 
    type: 'personal',
    category: 'Connectivity',
    details: ['2x Unlimited 4G SIM Cards']
  },
  { 
    name: 'Emergency Contingency', 
    inr: 2000, 
    type: 'personal',
    category: 'Contingency',
    details: ['Tips', 'Emergency cash']
  }
];

export const ITINERARY_DATA: DayPlan[] = [
  {
    dayNumber: 1,
    date: 'Aug 1',
    city: 'Arrival: Da Nang',
    items: [
      { id: 'i1-1', time: '11:50 AM', activity: 'Touchdown & Driver Meet', description: 'Meet Zahra Tours driver at Arrivals. Pickup 4G SIM.', location: 'Danang Airport' },
      { id: 'i1-2', time: '1:30 PM', activity: 'Fivitel Check-in', description: 'Unpack & refresh. Quick local bite nearby.', location: 'Fivitel Danang Hotel' },
      { id: 'i1-3', time: '3:00 PM', activity: 'Marble Mountains', description: 'limestone caves and panoramic coastal views.', location: 'Marble Mountains' },
      { id: 'i1-4', time: '5:00 PM', activity: 'Hoi An Old Town', description: 'Saturday Lantern Festival & Japanese Bridge stroll.', location: 'Hoi An Ancient Town' },
      { id: 'i1-5', time: '7:00 PM', activity: 'Welcome Dinner', description: 'Local specialties: Cao Lau & White Rose (Included).', location: 'Local Restaurant' },
      { id: 'i1-6', time: '9:00 PM', activity: 'Return to Hotel', description: 'Rest for Ba Na Hills adventure tomorrow.', location: 'Fivitel Danang' },
    ]
  },
  {
    dayNumber: 2,
    date: 'Aug 2',
    city: 'Vibe: Ba Na Hills',
    items: [
      { id: 'i2-1', time: '9:30 AM', activity: 'Ba Na Hills Journey', description: 'World-record cable car & French Village.', location: 'Sun World' },
      { id: 'i2-2', time: '11:00 AM', activity: 'Golden Bridge', description: 'The famous "Giant Hands" walk.', location: 'Golden Bridge' },
      { id: 'i2-3', time: '8:00 PM', activity: 'Brilliant Rooftop', description: 'Skyline coffee and sunset photos.', location: 'Brilliant Hotel' },
      { id: 'i2-4', time: '9:00 PM', activity: 'Dragon Bridge Show', description: 'Fire and water performance on the river.', location: 'Dragon Bridge' },
    ]
  },
  {
    dayNumber: 3,
    date: 'Aug 3',
    city: 'Hanoi: Old Quarter',
    items: [
      { id: 'i3-1', time: '7:30 AM', activity: 'Flight to Hanoi', description: 'Transfer to the historic capital.', location: 'Da Nang Airport' },
      { id: 'i3-2', time: '11:00 AM', activity: 'Train Street Cafe', description: 'Iced coffee right next to active tracks.', location: 'Hanoi Train Street' },
      { id: 'i3-3', time: '1:00 PM', activity: 'Bonne Nuit Check-in', description: 'Settling into our Old Quarter home.', location: 'Bonne Nuit Hotel' },
      { id: 'i3-4', time: '3:00 PM', activity: 'Discovery Walk', description: 'Hoan Kiem Lake & French Quarter charm.', location: 'Old Quarter' },
    ]
  },
  {
    dayNumber: 4,
    date: 'Aug 4',
    city: 'Halong Bay Cruise',
    items: [
      { id: 'i4-1', time: '12:00 PM', activity: 'Boarding & Welcome', description: 'Lunch on deck as we sail into the bay.', location: 'Halong Bay' },
      { id: 'i4-2', time: '2:30 PM', activity: 'Hidden Wonders', description: 'Exploring Sung Sot "Surprise" Caves.', location: 'Sung Sot Cave' },
      { id: 'i4-3', time: '6:30 PM', activity: 'Sunset Party', description: 'Cocktails and gala dinner on the water.', location: 'Cruise Deck' },
    ]
  },
  {
    dayNumber: 5,
    date: 'Aug 5',
    city: 'Homebound',
    items: [
      { id: 'i5-1', time: '9:00 AM', activity: 'Final Shopping', description: 'Silk, coffee beans & gift hunting.', location: 'Hanoi Markets' },
      { id: 'i5-2', time: '2:00 PM', activity: 'Airport Transfer', description: 'Farewell Vietnam.', location: 'Hanoi Airport' },
      { id: 'i5-3', time: '11:45 PM', activity: 'Departure', description: 'Hanoi -> Kochi. End of Journey.', location: 'Terminal 2' },
    ]
  }
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  { id: 'd1', text: 'Passport (Original + 2 Photocopies)', completed: false, category: 'Documents' },
  { id: 'd2', text: 'Vietnam E-Visa (2 Printed Copies)', completed: false, category: 'Documents' },
  { id: 'd3', text: 'Flight Tickets (COK-DAD-HAN-COK)', completed: false, category: 'Documents' },
  { id: 'd4', text: 'Hotel Confirmation Vouchers', completed: false, category: 'Documents' },
  { id: 'd5', text: 'Zahra Tours Confirmation & Itinerary', completed: false, category: 'Documents' },
  { id: 'd6', text: 'Passport Size Photos (4 copies)', completed: false, category: 'Documents' },
  { id: 'd7', text: 'Travel Insurance Policy', completed: false, category: 'Documents' },
  { id: 'd8', text: 'Marriage Certificate Copy (Honeymoon Perks)', completed: false, category: 'Documents' },
  { id: 'm1', text: 'Paracetamol / Panadol (Pain Relief)', completed: false, category: 'Emergency & Medicine' },
  { id: 'm2', text: 'Imodium / Lopamide (Stomach)', completed: false, category: 'Emergency & Medicine' },
  { id: 'm3', text: 'Eno / Digene (Acidity/Digestive)', completed: false, category: 'Emergency & Medicine' },
  { id: 'm4', text: 'Avomine / Vomistop (Motion Sickness)', completed: false, category: 'Emergency & Medicine' },
  { id: 'm5', text: 'Band-Aids & Antiseptic Cream', completed: false, category: 'Emergency & Medicine' },
  { id: 'm6', text: 'Odomos / Insect Repellent Cream', completed: false, category: 'Emergency & Medicine' },
  { id: 'm7', text: 'ORS / Electral Powder', completed: false, category: 'Emergency & Medicine' },
  { id: 'm8', text: 'Pain Relief Spray (Moov/Volini)', completed: false, category: 'Emergency & Medicine' },
  { id: 'm9', text: 'Multi-vitamins / Probiotics', completed: false, category: 'Emergency & Medicine' },
  { id: 'm10', text: 'Cold & Flu Relief (Sinarest/D\'Cold)', completed: false, category: 'Emergency & Medicine' },
  { id: 't1', text: 'Sunscreen (SPF 50+ PA+++)', completed: false, category: 'Toiletries' },
  { id: 't2', text: 'Deodorant / Roll-on / Perfume', completed: false, category: 'Toiletries' },
  { id: 't3', text: 'Face Wipes / Wet Tissues', completed: false, category: 'Toiletries' },
  { id: 't4', text: 'Hand Sanitizer (Pocket size)', completed: false, category: 'Toiletries' },
  { id: 't5', text: 'Shampoo, Conditioner & Wash', completed: false, category: 'Toiletries' },
  { id: 't7', text: 'Lip Balm with SPF', completed: false, category: 'Toiletries' },
  { id: 't8', text: 'Trimmer & Razor', completed: false, category: 'Toiletries' },
  { id: 't9', text: 'Toothbrush & Paste', completed: false, category: 'Toiletries' },
  { id: 't10', text: 'Feminine Hygiene Products', completed: false, category: 'Toiletries' },
  { id: 't11', text: 'Hair Brush / Comb', completed: false, category: 'Toiletries' },
  { id: 'a1', text: 'Walking Shoes / Sneakers (Comfort)', completed: false, category: 'Apparels' },
  { id: 'a2', text: 'Flip Flops / Sandals', completed: false, category: 'Apparels' },
  { id: 'a3', text: 'Linen Shirts & Cotton T-shirts', completed: false, category: 'Apparels' },
  { id: 'a4', text: 'Shorts & Cotton Trousers', completed: false, category: 'Apparels' },
  { id: 'a5', text: 'Semi-formal Outfit (Surprise Dinner)', completed: false, category: 'Apparels' },
  { id: 'a6', text: 'Swimwear (Hotel/Halong Bay)', completed: false, category: 'Apparels' },
  { id: 'a7', text: 'Light Hoodie / Scarf (Flight/AC)', completed: false, category: 'Apparels' },
  { id: 'a8', text: 'Undergarments (Extra sets)', completed: false, category: 'Apparels' },
  { id: 'a9', text: 'Disposable Rain Ponchos', completed: false, category: 'Apparels' },
  { id: 'a10', text: 'Socks (3-4 pairs)', completed: false, category: 'Apparels' },
  { id: 'e1', text: 'USD Cash ($400 - $500 in small bills)', completed: false, category: 'Essentials' },
  { id: 'e2', text: 'Universal Travel Adapter', completed: false, category: 'Essentials' },
  { id: 'e3', text: 'Power Bank (10,000mAh+)', completed: false, category: 'Essentials' },
  { id: 'e4', text: 'Halal Cup Noodles & Biscuits', completed: false, category: 'Essentials' },
  { id: 'e5', text: 'Waterproof Phone Pouch', completed: false, category: 'Essentials' },
  { id: 'e6', text: 'Sunglasses & Cap/Hat', completed: false, category: 'Essentials' },
  { id: 'e7', text: 'Grab App installed (Card linked)', completed: false, category: 'Essentials' },
  { id: 'e8', text: 'Pen (Blue/Black for forms)', completed: false, category: 'Essentials' },
  { id: 'e9', text: 'Offline Maps (Google Maps downloaded)', completed: false, category: 'Essentials' },
  { id: 'e10', text: 'Multi-plug / Extension Board', completed: false, category: 'Essentials' },
  { id: 'e11', text: 'Small Umbrella / Rain Gear', completed: false, category: 'Essentials' },
];
