export type Listing = { id: number; name: string; price: number; city: string; type: string; beds: number; baths: number; area: number; address: string; tone: string }

export const listings: Listing[] = [
  { id: 1, name: 'Riverbend Retreat', price: 4299, city: 'Hull', type: 'Apartment', beds: 3, baths: 2, area: 7, address: '3 Leame Close, Hull, HU3 6ND', tone: '#E9DFFB' },
  { id: 2, name: 'Oakwood Cottage', price: 2095, city: 'Highland Lake', type: 'Studio', beds: 4, baths: 4, area: 6, address: '2699 Green Valley, Highland Lake, FL', tone: '#DDEBFA' },
  { id: 3, name: 'Herringbone Realty', price: 5099, city: 'London', type: 'Office', beds: 2, baths: 3, area: 7, address: '28B Highgate Road, London, NW5 1NS', tone: '#FBE2EE' },
  { id: 4, name: 'Marlow Studio Loft', price: 1480, city: 'London', type: 'Studio', beds: 1, baths: 1, area: 4, address: '14 Canal Row, London, E2 8DP', tone: '#E6F3E9' },
  { id: 5, name: 'Sunset Terrace', price: 3350, city: 'Hull', type: 'Apartment', beds: 2, baths: 2, area: 5, address: '9 Humber Quay, Hull, HU1 2AB', tone: '#FFEBD9' },
  { id: 6, name: 'Pine Court Offices', price: 2780, city: 'Highland Lake', type: 'Office', beds: 0, baths: 2, area: 9, address: '120 Pine Court, Highland Lake, FL', tone: '#E9DFFB' },
]

export const cities = ['Hugo, Oklahoma', 'Lafayette, California', 'Hounslow, London', 'Redbridge, London', 'Chantilly, Paris', 'Stockton, California']

export const agents = [
  { name: 'Edwin Martins', role: 'Property Advisor' }, { name: 'Robert Fox', role: 'Leasing Agent' },
  { name: 'Guy Hawkins', role: 'Property Advisor' }, { name: 'Jane Cooper', role: 'Property Consultant' },
  { name: 'Wade Warren', role: 'Property Manager' }, { name: 'Kathryn Murphy', role: 'Property Consultant' },
]

export const reviews = [
  { name: 'Kathryn Murphy', role: 'Property Consultant', text: 'I had a great experience working with Homeward. Their team was professional, knowledgeable, and provided exceptional service throughout the entire home buying process.' },
  { name: 'Albert Flores', role: 'Leasing Agent', text: 'Your company is truly upstanding and is behind its product 100%. It is the perfect solution for our business. It has really helped our business.' },
  { name: 'Jane Cooper', role: 'Homeowner', text: 'They found us a flat two streets from where we grew up, and the paperwork took days instead of weeks. Could not have asked for more.' },
]
