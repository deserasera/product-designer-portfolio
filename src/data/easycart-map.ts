export type MapRect = [left: number, top: number, width: number, height: number];

type MapCategory = {
  id: string;
  name: string;
  examples: string;
  shelves: MapRect[];
  marker: [x: number, y: number];
  snapshot?: { image: string } | { crop: [x: number, y: number, width?: number] };
  tooltipTop?: number;
};

const shelvesAt = (columns: number[], top: number, height = 180): MapRect[] =>
  columns.map(left => [left, top, 24, height]);

// The screenshot uses a 1194 × 834 canvas. Array order follows its aisle numbers.
export const easyCartMapCategories: MapCategory[] = [
  {
    id: 'produce',
    name: 'Fresh Produce',
    examples: 'Fresh fruits, vegetables, and herbs.',
    shelves: [
      [511, 218, 80, 40], [511, 270, 80, 40], [511, 322, 80, 40],
      [511, 382, 32, 20], [559, 382, 32, 20], [511, 422, 32, 20],
      [559, 422, 32, 20], [511, 462, 32, 20], [559, 462, 32, 20],
    ],
    marker: [606, 355],
    snapshot: { image: '/images/easy-cart-store-map.png' },
    tooltipTop: 473,
  },
  {
    id: 'meat-seafood',
    name: 'Meat & Seafood',
    examples: 'Meat, poultry, fish, and seafood.',
    shelves: [[572, 127, 42, 52], ...shelvesAt([638, 686, 734, 782], 127, 52)],
    marker: [693, 195],
  },
  {
    id: 'dairy-eggs',
    name: 'Dairy & Eggs',
    examples: 'Milk, cheese, yogurt, and eggs.',
    shelves: shelvesAt([906, 954], 127, 52),
    marker: [942, 195],
  },
  {
    id: 'grocery',
    name: 'Grocery',
    examples: 'Pantry essentials, canned foods, sauces, rice, and pasta.',
    shelves: shelvesAt([631, 679], 218),
    marker: [667, 414],
    snapshot: { image: '/images/easycart-flow/map-grocery.png' },
    tooltipTop: 388,
  },
  {
    id: 'baby',
    name: 'Baby',
    examples: 'Diapers, wipes, and feeding essentials.',
    shelves: shelvesAt([727], 218),
    marker: [739, 414],
  },
  {
    id: 'pet-care',
    name: 'Pet Care',
    examples: 'Pet food, treats, and pet care supplies.',
    shelves: shelvesAt([775], 218),
    marker: [787, 414],
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    examples: 'Soap, shampoo, and everyday toiletries.',
    shelves: shelvesAt([823, 871], 218),
    marker: [859, 414],
  },
  {
    id: 'household',
    name: 'Household',
    examples: 'Cleaning products, laundry supplies, and paper goods.',
    shelves: shelvesAt([919, 967], 218),
    marker: [955, 414],
  },
  {
    id: 'beverages',
    name: 'Beverages',
    examples: 'Water, juices, tea, and soft drinks.',
    shelves: shelvesAt([631, 679], 462),
    marker: [667, 658],
  },
  {
    id: 'snacks',
    name: 'Snacks',
    examples: 'Chips, cookies, chocolates, and confectionery.',
    shelves: shelvesAt([727, 775, 823], 462),
    marker: [787, 658],
    snapshot: { crop: [1055, 1765] },
    tooltipTop: 612,
  },
  {
    id: 'frozen-food',
    name: 'Frozen Food',
    examples: 'Frozen meals, vegetables, and desserts.',
    shelves: shelvesAt([871, 919, 967], 462),
    marker: [931, 658],
  },
  {
    id: 'wine-spirits',
    name: 'Wine & Spirits',
    examples: 'Wine, spirits, and mixers.',
    shelves: [[1031, 163, 80, 40], [1031, 215, 80, 40], [1031, 267, 80, 40]],
    marker: [1014, 235],
  },
  {
    id: 'bakery',
    name: 'Bakery',
    examples: 'Bread, rolls, pastries, and cakes.',
    shelves: [
      [1031, 327, 32, 20], [1079, 327, 32, 20], [1031, 367, 32, 20],
      [1079, 367, 32, 20], [1031, 407, 32, 20], [1079, 407, 32, 20],
    ],
    marker: [1014, 377],
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    examples: 'Over-the-counter medicine, vitamins, and health essentials.',
    shelves: [[1071, 461, 40, 120]],
    marker: [1054, 521],
    snapshot: { crop: [2986, 1765, 936] },
    tooltipTop: 573,
  },
];
