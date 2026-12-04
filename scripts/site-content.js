/**
 * Content for the generated pages: business details, services, areas,
 * project photos and FAQs. Edit text here, then run `npm run build`.
 */
const SITE = "https://www.sunnystarlandscaping.com";

const business = {
  name: "Sunny Star Landscaping LLC",
  email: "sunnystarlandscaping@gmail.com",
  phoneDisplay: "056 662 0246",
  phoneHref: "tel:+971566620246",
  whatsapp: "https://wa.me/971566620246",
  whatsappQuote:
    "https://wa.me/971566620246?text=Hello%20Sunny%20Star%20Landscaping%2C%20I%27d%20like%20a%20quote%20for%20my%20garden.",
  city: "Dubai, UAE",
  hours: "Mon to Sat, 8:00 AM to 6:00 PM",
  logo: `${SITE}/assets/Sunny%20Star%20Landscaping%20logo.png`,
  contacts: [
    { name: "Riaz", phone: "056 662 0246", href: "tel:+971566620246", wa: "https://wa.me/971566620246" },
    { name: "Najeeb", phone: "050 150 8148", href: "tel:+971501508148", wa: "https://wa.me/971501508148" },
  ],
};

const nav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/areas/", label: "Areas" },
  { href: "/about/", label: "About" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

const services = [
  {
    slug: "landscape-design",
    title: "Landscape Design & Installation",
    short: "Landscape Design",
    text: "Garden layouts, planting and landscape improvements shaped around your outdoor space.",
    long: "We plan the garden around how you want to use it: where the lawn goes, where shade is needed, which plants suit each spot and how paths and lighting tie it together. Then our team builds it, from soil preparation to the final planting.",
    features: ["Garden layouts", "Planting plans", "Lawns, paths & lighting", "Landscape improvements"],
    img: "svc-design",
    alt: "Villa garden with seating area, lawn and stepping stones",
    icon: "leaf",
  },
  {
    slug: "garden-maintenance",
    title: "Garden & Villa Maintenance",
    short: "Garden Maintenance",
    text: "Routine care to keep gardens tidy, healthy and welcoming.",
    long: "Scheduled visits keep lawns, hedges and planting looking their best through every season. We trim, tidy, feed and check irrigation so small problems are caught early.",
    features: ["Ongoing garden care", "Hedge & shrub trimming", "Seasonal planting refresh", "Irrigation checks"],
    img: "svc-maintenance",
    alt: "Gardener trimming a hedge with a powered trimmer",
    icon: "shears",
  },
  {
    slug: "lawn-care",
    title: "Lawn Care & Grass Cutting",
    short: "Lawn Care",
    text: "Lawn upkeep and grass-area refreshes for a clean, cared-for appearance.",
    long: "Regular mowing, edging and feeding keep natural lawns dense and green. Where grass has thinned or browned, we refresh or replace the area and adjust watering.",
    features: ["Grass cutting & edging", "Lawn feeding", "Patchy lawn repair", "Grass-area refreshes"],
    img: "svc-lawn",
    alt: "Green lawn with a stepping-stone path under shade trees",
    icon: "grass",
  },
  {
    slug: "irrigation",
    title: "Irrigation Systems",
    short: "Irrigation Systems",
    text: "Irrigation installation and related support to help care for planted areas.",
    long: "Drip lines and sprinklers put water where plants need it, on timers that suit Dubai's seasons. We install new systems and adjust or repair existing ones.",
    features: ["Sprinkler & drip installation", "Timer setup", "Leak & coverage fixes", "Water-wise layouts"],
    img: "svc-irrigation",
    alt: "Sprinklers watering a lawn and planted border",
    icon: "drop",
  },
  {
    slug: "artificial-grass",
    title: "Artificial Grass Work",
    short: "Artificial Grass",
    text: "Artificial grass installation with careful base preparation and a neat, durable finish.",
    long: "Good artificial grass starts underneath. We level and compact the base, lay the turf with tidy joins and finish the edges cleanly, for a lawn that stays green without watering.",
    features: ["Base preparation", "Neat joins & edging", "Play areas & rooftops", "Low-water finish"],
    img: "svc-artificial",
    alt: "Artificial grass garden with stepping stones",
    icon: "grid",
  },
  {
    slug: "gravel-design",
    title: "Gravel Design Work",
    short: "Gravel Design",
    text: "Decorative gravel, pebble pathways and clean landscape borders for modern outdoor spaces.",
    long: "Gravel and pebbles add texture and colour with very little upkeep. We design patterns, pathways and borders that frame planting and keep the garden looking sharp.",
    features: ["Decorative gravel beds", "Pebble pathways", "Stone borders", "Low-maintenance finishes"],
    img: "svc-gravel",
    alt: "Curved garden bed with white pebbles, red mulch and shrubs",
    icon: "stones",
  },
  {
    slug: "planter-beds",
    title: "Planter Beds & Decorative Finishes",
    short: "Planter Beds",
    text: "Planter-bed renovation with stone detailing and decorative wood mulch.",
    long: "Tired planter beds get new soil, fresh planting and a finish of stone detailing or decorative wood mulch that holds moisture and looks tidy.",
    features: ["Planter-bed refresh", "Stone detailing", "Decorative wood mulch", "Seasonal colour"],
    img: "svc-planter",
    alt: "Planter bed with black, white and red decorative stones and shrubs",
    icon: "flower",
  },
  {
    slug: "trees-planting",
    title: "Tree & Planting Services",
    short: "Tree & Planting",
    text: "Tree replacement and new planting to refresh outdoor areas.",
    long: "From palms and shade trees to topiary and flowering shrubs, we source, plant and settle new greenery, and replace trees that have struggled.",
    features: ["Tree replacement", "Palms & shade trees", "Topiary & shrubs", "New planting"],
    img: "svc-trees",
    alt: "Row of topiary trees in planters",
    icon: "tree",
  },
  {
    slug: "renovation",
    title: "Renovation & Makeover",
    short: "Renovation & Makeover",
    text: "Refresh existing landscape areas with practical improvements and finishing touches.",
    long: "Not every garden needs starting again. We keep what works, fix what doesn't and add the finishing touches that make an existing garden feel new.",
    features: ["Landscape refresh", "Targeted improvements", "Decorative finishes", "Practical upgrades"],
    img: "svc-renovation",
    alt: "Renovated garden bed with curved edging, pebbles and planting",
    icon: "tool",
  },
  {
    slug: "indoor-planting",
    title: "Indoor Planting",
    short: "Indoor Planting",
    text: "Bring natural greenery into interior spaces with considered plant placement.",
    long: "Plants that suit indoor light, in pots that suit the room, placed where they make the most difference in homes, lobbies and offices.",
    features: ["Interior greenery", "Plant & pot selection", "Lobbies & offices", "Green accents"],
    img: "svc-indoor",
    alt: "Large indoor plant in a modern pot",
    icon: "pot",
  },
];

const areas = [
  "Palm Jumeirah", "Emirates Hills", "Dubai Hills Estate", "Arabian Ranches",
  "Jumeirah Golf Estates", "Al Barari", "The Meadows", "The Springs",
  "Jumeirah Islands", "Umm Suqeim", "Damac Hills", "Mudon",
  "Mirdif", "Tilal Al Ghaf", "JVC", "MBR City",
];

const areaGroups = [
  {
    eyebrow: "Coastal & central Dubai",
    title: "Palm Jumeirah & Coastal Communities",
    text: "Salt-tolerant planting and coastal finishes that hold up beside the sea, with irrigation set for sandy soil and sea breezes.",
    communities: ["Palm Jumeirah", "Jumeirah Islands", "Umm Suqeim", "Jumeirah"],
    img: "area-coastal",
    alt: "Waterfront promenade with palm trees and planting in Dubai",
  },
  {
    eyebrow: "Established communities",
    title: "Mature Gardens, Careful Renovation",
    text: "Mature palms, ageing irrigation and garden renovations that reward careful expertise: we refresh what is there instead of starting again.",
    communities: ["Emirates Hills", "The Meadows", "The Springs", "Jumeirah Golf Estates"],
    img: "area-established",
    alt: "Aerial view of established villa gardens in Dubai",
  },
  {
    eyebrow: "Family neighbourhoods",
    title: "Gardens Built for Family Life",
    text: "Play lawns, pet-friendly turf, shaded terraces and dependable weekly garden care for busy households.",
    communities: ["Arabian Ranches", "Damac Hills", "Mudon", "Mirdif"],
    img: "area-family",
    alt: "Tree-lined family community street with landscaped verges",
  },
  {
    eyebrow: "New handovers",
    title: "Bare Plots to Complete Gardens",
    text: "Bare plots to complete gardens, with community NOC support from day one so your project starts smoothly.",
    communities: ["Dubai Hills Estate", "Tilal Al Ghaf", "JVC", "MBR City"],
    img: "area-new",
    alt: "New Dubai community with landscaped courtyards and the skyline behind",
  },
];

// Recent project photos (assets/recent-work/NN.jpg) with gallery category.
const CAT = {
  lawn: "Artificial Grass & Lawns",
  gravel: "Gravel & Pebbles",
  planting: "Planting & Trees",
  paths: "Pathways",
  water: "Water Features",
  care: "Irrigation & Care",
};
const work = [
  ["01", "care", "Sprinklers watering a lawn under palm trees"],
  ["02", "lawn", "Curved artificial lawn beside a villa wall"],
  ["03", "water", "Sphere fountain in a modern villa garden"],
  ["04", "paths", "Stepping-stone path between palms and planting"],
  ["05", "paths", "Garden path lined with lanterns and greenery"],
  ["06", "planting", "Flowering plant in a large garden pot"],
  ["07", "planting", "Mature olive trees ready for planting"],
  ["08", "planting", "Balcony garden with potted plants and grass"],
  ["09", "paths", "Stepping stones set in white gravel"],
  ["10", "planting", "Indoor plant in a modern pot"],
  ["11", "paths", "Lit garden path with artificial grass at night"],
  ["12", "lawn", "Garden seating area with lawn and lighting"],
  ["13", "water", "Stone water wall with planting"],
  ["14", "water", "Water feature with blue lighting and greenery"],
  ["15", "lawn", "Fresh green lawn in a villa garden"],
  ["16", "paths", "Paved path with lush tropical planting"],
  ["17", "planting", "Colourful planted border along a villa wall"],
  ["18", "gravel", "Curved lawn edge with white pebbles and lights"],
  ["19", "planting", "Tall hedging along a garden walkway"],
  ["20", "lawn", "Lawn with stepping-stone path under shade trees"],
  ["21", "lawn", "Artificial grass with stepping stones and pebbles"],
  ["22", "planting", "Courtyard garden with flowers and stepping stones"],
  ["23", "planting", "Planted garden with trees and raised beds"],
  ["24", "lawn", "Curved lawn bordered by green hedging"],
  ["25", "lawn", "Artificial lawn with curved stone edging"],
  ["26", "care", "Hedge being trimmed with a powered trimmer"],
  ["27", "gravel", "Decorative bed with black, white and red stones"],
  ["28", "gravel", "Curved bed with white pebbles and red mulch"],
  ["29", "paths", "Paved garden walkway lined with trees and flowers"],
  ["30", "lawn", "Lawn with conifers and flowering shrubs"],
  ["31", "gravel", "Pebble border beside an artificial lawn"],
  ["32", "lawn", "Artificial lawn with square stepping stones"],
  ["33", "water", "Modern water wall with lawn and gravel"],
  ["34", "planting", "Row of topiary trees in planters"],
  ["35", "lawn", "Artificial grass path with stepping stones and roses"],
  ["36", "paths", "Lattice pattern of grass and pavers at a villa entrance"],
  ["37", "lawn", "Artificial grass terrace with a garden swing"],
  ["38", "gravel", "Bonsai-style trees in a red mulch bed"],
  ["39", "planting", "Front garden planting beside a villa"],
  ["40", "gravel", "Swirl pattern of white pebbles, flowers and topiary"],
  ["41", "planting", "Tree and shrubs along a slatted fence"],
  ["42", "gravel", "Curved planter bed with pebbles and palms"],
  ["43", "care", "Hedge trimming with shears"],
  ["44", "lawn", "Raised artificial grass planter with flowers"],
];

const schoolPhotos = [
  ["02", "Gravel bed with shrubs and white pebble border"],
  ["05", "Planting and hedges beside the school building"],
  ["07", "Palm trees and hedging along the school frontage"],
  ["08", "Bonsai-style tree feature in a planted bed"],
  ["09", "Artificial grass sports surface being installed"],
  ["10", "Artificial turf laid in strips on the sports area"],
  ["11", "Artificial grass along a covered walkway"],
  ["12", "Finished artificial grass sports area"],
];

const steps = [
  { icon: "search", title: "Free Site Visit", text: "We walk your property, listen to what you want and check sun, shade, soil and water access." },
  { icon: "file", title: "Clear Proposal", text: "A written scope with plant and material choices, a fixed price and a realistic timeline." },
  { icon: "tool", title: "Careful Delivery", text: "Our team carries out the work on schedule, keeps the site tidy and updates you as it progresses." },
  { icon: "heart", title: "Ongoing Care", text: "Handover with care tips, plus optional regular maintenance to keep everything looking fresh." },
];

const servicesFaq = [
  ["What landscaping services do you provide?", "Landscape design and installation, garden and villa maintenance, lawn care, irrigation, artificial grass, gravel design, planter beds, tree planting, renovations and indoor planting."],
  ["Can I request a one-time visit or regular maintenance?", "Both. We take on one-off jobs such as a garden makeover or artificial grass installation, and we also offer scheduled maintenance visits agreed with you after the site visit."],
  ["Do you serve villas and residential communities in Dubai?", "Yes. We work for villa owners, residential buildings and communities across Dubai, as well as schools and commercial properties."],
  ["How do I get a quotation?", "Call or WhatsApp us, or fill in the form on our contact page. We arrange a free site visit and then send a written quotation."],
  ["Can you help improve an existing garden?", "Yes. Many projects are renovations: we keep what is working, replace what isn't and add finishing touches such as gravel, mulch or new planting."],
  ["What should I prepare before a site visit?", "A rough idea of what you want, any photos you like, and whether you prefer natural or artificial grass. Knowing where water and power points are also helps."],
];

const areasFaq = [
  ["Do you work outside the communities listed?", "Yes. The list shows where we often work, but we serve the whole of Dubai. Tell us your community and we will confirm."],
  ["Can you help with community approvals?", "For new handovers and larger changes, we can advise on the information communities usually ask for before landscaping work starts."],
  ["Is the site visit free wherever I am in Dubai?", "Yes. The site visit and written quotation are free and there is no obligation to go ahead."],
];

const contactFaq = [
  ["How quickly will you reply?", "We reply to calls and WhatsApp messages during working hours, Monday to Saturday, 8:00 AM to 6:00 PM."],
  ["Is there any cost for the site visit?", "No. The site visit and the written quotation are free, with no obligation."],
  ["What details should I send?", "Your community or area, what you would like done, and a few photos of the space if you can. That helps us prepare for the visit."],
];

module.exports = {
  SITE, business, nav, services, areas, areaGroups, CAT, work, schoolPhotos, steps,
  servicesFaq, areasFaq, contactFaq,
};
