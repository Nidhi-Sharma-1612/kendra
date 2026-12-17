/**
 * The twelve cabins at location 1261 in WebRezPro.
 *
 * Facts (guests, bedrooms, baths, pets, amenities, WebRez IDs) come from the WebRezPro booking
 * page (webrez-export/cabins.json). Stories are the owner's own descriptions, word for word
 * (Dec 2026); taglines are ours, written to match them.
 * Photos are curated from the owner's Dropbox (scripts/photo-picks.json → public/images/<slug>).
 */

export type Motif = "bell" | "ray" | "five" | "berry" | "sprig" | "needle" | "spike";

export type Cabin = {
  slug: string;
  name: string;
  /** Field-guide plate number shown on cards (№ 01–12). */
  no: number;
  /** WebRezPro room type (invtype_id); keys the live rate feed. */
  webrezId: number;
  kind: "studio" | "two-bedroom";
  sleeps: number;
  bedrooms: number;
  baths: number;
  bed: string;
  pets: boolean;
  botanical: { latin: string; motif: Motif; note: string };
  tagline: string;
  story: string[];
  highlights: string[];
  /** Number of photos in public/images/<slug>/ (01.jpg is the cover). */
  photoCount: number;
  /** Alt text for the photos, in order. */
  photoAlts: string[];
};

const STUDIO_AMENITIES = [
  "Heart-shaped jacuzzi for two",
  "Private outdoor hot tub",
  "Wood-burning stone fireplace",
  "King bed",
  "Full kitchen with oven & stovetop",
  "Microwave & full-size fridge",
  "Coffee maker",
  "Air conditioning & heat",
  "Wi-Fi",
  "Smart TV",
  "Porch swing & rocking chairs",
  "Charcoal grill",
  "Plush robes",
  "Non-smoking",
];

export const amenitiesFor = (c: Cabin): string[] =>
  c.kind === "two-bedroom"
    ? [
        "Two bedrooms: king suite upstairs, queen downstairs",
        "Heart-shaped jacuzzi in the king suite",
        "Private hot tub under a gazebo",
        "Wood-burning stone fireplace",
        "Wrap-around covered porch with rockers",
        "Full kitchen with dishwasher",
        "Dining for six",
        "Two full bathrooms",
        "Washer & dryer",
        "Air conditioning & heat",
        "Wi-Fi",
        "Smart TV",
        "Charcoal grill",
        "Non-smoking",
      ]
    : [...STUDIO_AMENITIES, ...(c.pets ? ["Dogs welcome: $50 each, up to 2"] : [])];

// Studios share the same floor plan and amenities, so they share these highlights.
const STUDIO_HIGHLIGHTS = ["Private hot tub on the deck", "Heart-shaped jacuzzi for two", "Wood-burning stone fireplace"];


export const cabins: Cabin[] = [
  {
    slug: "silver-bell",
    name: "Silver Bell",
    no: 1,
    webrezId: 38592,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Halesia tetraptera", motif: "bell", note: "Carolina silverbell, whose white bells hang from the branches each April" },
    tagline: "A steep-roofed A-frame under tall hardwoods",
    story: [
      "Tucked beneath a canopy of towering hardwoods, Silver Bell is a little storybook hideaway for two. A handcrafted king bed, soaring wood ceilings and a beautiful stone fireplace give this authentic log A-frame its mountain charm. Enjoy a fireside soak in the red heart-shaped Jacuzzi, or slip away to your private hot tub surrounded by trees. A full kitchen and three-sided wraparound deck make staying in especially tempting.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 14,
    photoAlts: ["Silver Bell cabin among tall trees", "Stone fireplace and king tree bed", "Hot tub on the covered deck", "Heart-shaped jacuzzi", "Fireplace with rocking chairs", "King tree bed", "Kitchen", "Bed and jacuzzi beside the fireplace", "Deck hot tub", "Bathroom", "Cabin and deck", "Smoky Mountain view nearby", "Silver Bell sign on the drive", "Wine by the fire"],
  },
  {
    slug: "golden-glow",
    name: "Golden Glow",
    no: 2,
    webrezId: 38597,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Rudbeckia laciniata", motif: "ray", note: "Golden glow, a tall coneflower that lights up summer clearings" },
    tagline: "Firelight, a heart-shaped jacuzzi and an open-air hot tub",
    story: [
      "Golden Glow lives up to its name, with warm honey-colored wood and the soft glow of a wood-burning fireplace. This romantic studio features a handcrafted king bed, a teal heart-shaped Jacuzzi for fireside baths and a full kitchen for leisurely mornings together. Step onto your wraparound deck and enjoy a private, open-air hot tub beneath the mountain sky.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 14,
    photoAlts: ["Golden Glow cabin in the woods", "Fireplace with deck hot tub beyond", "Open-air hot tub", "King tree bed", "Teal heart-shaped jacuzzi", "Stacked-stone fireplace", "Bed and jacuzzi", "Kitchen", "Cabin and deck", "Golden Glow sign", "Deck chairs", "Bathroom", "Smoky Mountain view nearby", "Glasses set for two"],
  },
  {
    slug: "passion-flower",
    name: "Passion Flower",
    no: 3,
    webrezId: 38586,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Passiflora incarnata", motif: "five", note: "Maypop, the native passionflower with its crown of purple filaments" },
    tagline: "Swing beside the hot tub, then fall into firelight",
    story: [
      "Made for honeymoons, anniversaries and a little time away from the world, Passion Flower brings romance to the woods. Share a swing on the back deck, soak in your private hot tub or spend the evening beside a crackling fire. Inside, a rustic king bed, red heart-shaped Jacuzzi, full kitchen and cathedral ceilings complete this charming log cabin for two.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 13,
    photoAlts: ["Passion Flower cabin in fall color", "King bed with jacuzzi and fireplace", "Covered hot tub and porch swing", "Fireplace with rocking chairs", "Heart-shaped jacuzzi", "King tree bed", "Kitchen", "Porch swing and hot tub", "Passion Flower sign", "Fireplace and deck", "Roses and candles set for dinner", "Aerial view of fall color", "Bathroom"],
  },
  {
    slug: "teaberry",
    name: "Teaberry",
    no: 4,
    webrezId: 38596,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King bed",
    pets: true,
    botanical: { latin: "Gaultheria procumbens", motif: "berry", note: "Teaberry, the wintergreen groundcover with bright red berries" },
    tagline: "A pet-friendly cabin raised among the trees",
    story: [
      "Nestled among the trees, Teaberry feels a little like having your own grown-up treehouse. Rich wood interiors, touches of red and a handcrafted king bed create a cozy mountain retreat. Enjoy breakfast from your full kitchen, wander around the three-sided deck and settle into your private hot tub surrounded by forest. A heart-shaped Jacuzzi beside the fire makes evenings especially romantic. Your four-legged adventurer is welcome, too!",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 12,
    photoAlts: ["Teaberry cabin raised among the trees", "King bed by the fire", "Hot tub on the deck", "Fireplace with rocking chairs", "Heart-shaped jacuzzi", "Bed and jacuzzi", "Kitchen", "Hot tub with porch swing", "Table set by the fire", "Teaberry from the drive", "Bathroom", "Aerial view of the woods"],
  },
  {
    slug: "sweetbriar",
    name: "Sweetbriar",
    no: 5,
    webrezId: 38595,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King bed",
    pets: true,
    botanical: { latin: "Rosa rubiginosa", motif: "five", note: "Sweetbriar rose, whose leaves smell of green apples after rain" },
    tagline: "A classic Smoky Mountain A-frame with a green front door",
    story: [
      "With its steeply pitched roof and charming green front door, Sweetbriar looks as though it belongs in a woodland fairy tale. Spend your mornings on the porch swing and your evenings in the private hot tub. Inside this authentic log studio, two rocking chairs face the wood-burning fireplace, with a king bed, fireside heart-shaped Jacuzzi and full kitchen just steps away. Bring your sweetheart and your pup along for the adventure.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 12,
    photoAlts: ["Sweetbriar A-frame cabin", "Bed facing the fireplace", "Hot tub on the deck", "Fireplace with rocking chairs", "Heart-shaped jacuzzi", "King bed", "Kitchen", "Table set by the fire", "Green front door", "Aerial view of the woods", "Bathroom", "Fall color on the property"],
  },
  {
    slug: "foxglove",
    name: "Foxglove",
    no: 6,
    webrezId: 38594,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Digitalis purpurea", motif: "spike", note: "Foxglove, tall spires of speckled bells beloved by bumblebees" },
    tagline: "A long deck in a sea of green",
    story: [
      "Follow the mountain drive into the woods and discover Foxglove, a romantic little A-frame surrounded by nature. Its long wraparound deck invites you to linger over morning coffee, sway on the porch swing or soak in your private hot tub beneath the trees. Inside, a handcrafted king bed, full kitchen and red heart-shaped Jacuzzi beside a towering stone fireplace make this an especially inviting escape for two.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 13,
    photoAlts: ["Foxglove cabin at the end of the drive", "Fireplace with rocking chairs", "Hot tub on the deck", "King tree bed", "Heart-shaped jacuzzi", "Fireplace", "Kitchen", "Porch swing on the deck", "Foxglove sign", "Bathroom", "Vintage radio", "Smoky Mountain view nearby", "Aerial view"],
  },
  {
    slug: "mountain-mint",
    name: "Mountain Mint",
    no: 7,
    webrezId: 38585,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Pycnanthemum", motif: "sprig", note: "Mountain mint, silvery and fragrant, a favorite of pollinators" },
    tagline: "Rockers by the fire, a swing by the hot tub",
    story: [
      "There’s something refreshing about waking up in the mountains with nowhere you need to be. At Mountain Mint, enjoy the wooded surroundings from your porch swing, take a quiet soak in the private hot tub or curl up beside the fire. This authentic log A-frame features a rustic king bed, full kitchen, three-sided wraparound deck and a heart-shaped Jacuzzi made for long, fireside baths together.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 12,
    photoAlts: ["Mountain Mint cabin", "Fireplace with rocking chairs", "Hot tub and swing", "King tree bed and jacuzzi", "Heart-shaped jacuzzi", "King tree bed", "Kitchen", "Aerial view of the cabin in fall", "Carved Mountain Mint sign", "Table set by the fire", "Bathroom", "Fall ridges from above"],
  },
  {
    slug: "pine-needle",
    name: "Pine Needle",
    no: 8,
    webrezId: 38653,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: true,
    botanical: { latin: "Pinus strobus", motif: "needle", note: "Eastern white pine, soft needles in bundles of five" },
    tagline: "Pet-friendly, with a porch swing and tall forest windows",
    story: [
      "Surrounded by the sights and sounds of the forest, Pine Needle invites you to slow down and enjoy mountain life. Spend your mornings on the porch swing and your evenings soaking in the private hot tub on your wraparound deck. Inside, tall windows, a handcrafted king bed, full kitchen and a red heart-shaped Jacuzzi beside the stone fireplace create a romantic woodland retreat. Dogs are welcome to join you.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 13,
    photoAlts: ["Pine Needle cabin and front porch", "Bed, jacuzzi and fireplace", "Covered hot tub and swing", "Heart-shaped jacuzzi with stone surround", "Stone fireplace", "King tree bed", "Kitchen", "Hot tub on the deck", "Porch view into the trees", "Vintage radio", "Bathroom", "Smoky Mountain view nearby", "Aerial view of the cabin"],
  },
  {
    slug: "mountain-camellia",
    name: "Mountain Camellia",
    no: 9,
    webrezId: 38593,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: true,
    botanical: { latin: "Stewartia ovata", motif: "five", note: "Mountain camellia, a rare native shrub with white, silk-like summer blooms" },
    tagline: "A heart-shaped jacuzzi, a stone hearth and a hand-carved sign",
    story: [
      "Look for the hand-carved Mountain Camellia sign tucked into the woods. This charming log hideaway is a wonderful choice for couples who love exploring together. After a day on the trails, return to your private hot tub and porch swing, prepare dinner in your full kitchen and enjoy a fireside bath in the beautiful teal heart-shaped Jacuzzi. A handcrafted king bed awaits beneath the vaulted wood ceiling.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 12,
    photoAlts: ["Mountain Camellia cabin", "Fireplace with rocking chairs", "Hot tub deck", "Teal heart-shaped jacuzzi", "King tree bed", "Bed, jacuzzi and fireplace", "Kitchen", "Carved Mountain Camellia sign", "Mountain Camellia trail sign", "Hot tub in the trees", "Bathroom", "Cabin among the trees"],
  },
  {
    slug: "forget-me-not",
    name: "Forget Me Not",
    no: 10,
    webrezId: 38583,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Myosotis", motif: "five", note: "Forget-me-not, tiny sky-blue flowers with golden eyes" },
    tagline: "Perched in the treetops, with glimpses of the mountains",
    story: [
      "Perched among the treetops, Forget Me Not is a fitting place to make a few unforgettable memories. Enjoy glimpses of the mountains from your wraparound deck and soak beneath the open sky in your private hot tub. Inside, the warm glow of a wood-burning fireplace, a handcrafted king bed, full kitchen and a fireside heart-shaped Jacuzzi set the scene for a romantic getaway.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 12,
    photoAlts: ["Forget Me Not A-frame in the treetops", "Fireplace with rocking chairs", "Hot tub on the treetop deck", "King tree bed", "Heart-shaped jacuzzi", "Bedroom", "Kitchen", "Deck swing and table", "Forget Me Not sign", "Bathroom", "Kitchen and dining", "Cabin from below"],
  },
  {
    slug: "mountain-berry",
    name: "Mountain Berry",
    no: 11,
    webrezId: 38584,
    kind: "studio",
    sleeps: 2,
    bedrooms: 0,
    baths: 1,
    bed: "King tree bed",
    pets: false,
    botanical: { latin: "Vaccinium", motif: "berry", note: "Wild mountain blueberry, ripening on the ridges in late summer" },
    tagline: "Up the stairs, into the canopy",
    story: [
      "Climb the steps to Mountain Berry and leave the everyday world a little farther below. Elevated among the trees, this storybook A-frame offers a wonderful sense of escape as the seasons change around you. Enjoy a private hot tub, porch swing and peaceful woodland surroundings. Inside, a beautiful log king bed, full kitchen, wood-burning fireplace and heart-shaped Jacuzzi make it easy to settle in together.",
    ],
    highlights: STUDIO_HIGHLIGHTS,
    photoCount: 12,
    photoAlts: ["Mountain Berry raised among fall color", "Fireplace with rocking chairs", "Hot tub on the deck", "King tree bed", "Heart-shaped jacuzzi", "Bed and jacuzzi", "Kitchen", "Roses and candles by the fire", "Carved Mountain Berry sign", "Hot tub deck", "Bathroom", "Aerial view in fall"],
  },
  {
    slug: "mountain-laurel",
    name: "Mountain Laurel",
    no: 12,
    webrezId: 38542,
    kind: "two-bedroom",
    sleeps: 6,
    bedrooms: 2,
    baths: 2,
    bed: "King + queen",
    pets: false,
    botanical: { latin: "Kalmia latifolia", motif: "five", note: "Mountain laurel, whose pink-white cups bloom across the Smokies in May" },
    tagline: "Our two-bedroom family cabin, with a gazebo hot tub",
    story: [
      "Our largest wildflower, Mountain Laurel brings the charm of a traditional Smoky Mountain log home to a getaway you can share with family or friends. Gather around the stone fireplace, prepare meals together in the full kitchen and enjoy the rocking chairs on the wraparound porch.",
      "Upstairs, a romantic king suite features its own heart-shaped Jacuzzi, while a downstairs queen bedroom offers additional privacy. Just outside, a private hot tub beneath a woodland gazebo makes a wonderful ending to a day of mountain adventures.",
    ],
    highlights: ["Two bedrooms, two baths", "Family-friendly: children welcome", "Hot tub under a gazebo"],
    photoCount: 15,
    photoAlts: ["Mountain Laurel log cabin in fall", "Living room with stone fireplace", "Hot tub under the gazebo", "Upstairs heart-shaped jacuzzi", "King suite", "Downstairs queen bedroom", "Kitchen", "Living room", "Dining table", "Covered porch and gazebo", "Rocking chairs on the porch", "Mountain Laurel sign", "Aerial view in fall", "Stairs to the loft", "Cabin from the woods"],
  },
];

export const getCabin = (slug: string) => cabins.find((c) => c.slug === slug);

export const photo = (slug: string, i: number) => `/images/${slug}/${String(i + 1).padStart(2, "0")}.jpg`;
export const photos = (c: Cabin) => Array.from({ length: c.photoCount }, (_, i) => photo(c.slug, i));
export const cover = (c: Cabin) => photo(c.slug, 0);
