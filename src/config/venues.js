import psv from '../assets/psv.jpeg'
import AllSaints from '../assets/AllSaints.jpeg'
import Stedmark from '../assets/Stedmark.webp'

// Training venues shown on the cards, in the footer and in the booking form.
export const VENUES = [
  {
    id: 'madaraka',
    name: 'All Saints Primary School',
    location: 'Madaraka, Nairobi',
    tag: 'Madaraka Venue',
    description: 'Dedicated training facility equipped for stroke development, squad practice, and youth swimming sessions.',
    directions: 'Located off Langata Road near Strathmore University. Turn onto Ole Sangale Road and follow signs towards All Saints Primary.',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=All+Saints+Primary+School+Madaraka+Nairobi',
    placeUrl: 'https://maps.app.goo.gl/PdiqrP4zagZxNSKy8',
    area: 'Madaraka',
    imageUrl: AllSaints,
  },
  {
    id: 'upperhill',
    name: 'Public Service Club',
    location: 'Upper Hill, Nairobi',
    tag: 'Upper Hill Venue',
    description: 'Full-length pool facility ideal for adult lap swimming, technique refinement, and structured club training.',
    directions: 'Situated along Mara Road in Upper Hill, opposite the Japanese Embassy, near KNH. Accessible via Kilimanjaro Avenue or Mara Road.',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Public+Service+Club+Upper+Hill+Nairobi',
    placeUrl: 'https://maps.app.goo.gl/efqqcBBDkPDj2mwf9',
    area: 'Upper Hill',
    imageUrl: psv,
  },
  {
    id: 'karen',
    name: 'Stedmark Gardens',
    location: 'Karen, Nairobi',
    tag: 'Karen Venue',
    description: 'Serene outdoor aquatic environment suited for beginner lessons, private coaching, and weekend training sessions.',
    directions: 'Located along Mokoyeti Road East in Karen. Accessible via Langata Road or Karen Road, heading towards the Stedmark Gardens complex.',
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Stedmark+Gardens+Karen+Nairobi',
    placeUrl: 'https://maps.app.goo.gl/WCaKtkjTeEeF8KHB9',
    area: 'Karen',
    imageUrl: Stedmark,
  },
];

export const HOUSE_CALL = 'Private Pool / House Call';

export const venueLabel = (venue) => `${venue.name} - ${venue.area}`;
