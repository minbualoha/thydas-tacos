// OWNER MENU: Change only the words inside quotation marks, then save.
export type MenuItem = {
  name: string;
  note?: string;
  price: string;
};

export type MenuCategory = {
  name: string;
  description?: string;
  extra?: string;
  items: MenuItem[];
};

export const tacoTuesday = {
  headline: "Taco Tuesday",
  note: "Tuesdays at the Queen Street trailer. Street tacos only.",
  columns: [
    { price: "$2.00", items: ["Pollo", "Carnitas"] },
    { price: "$2.50", items: ["Asada", "Barbacoa", "Jackfruit", "Lengua"] },
  ],
};

export const menu: MenuCategory[] = [
  {
    name: "Tacos",
    description: "4 inch corn tortillas, meat, onion, cilantro, lime.",
    extra: "Comes with jalapeños, grilled onions, and radish.",
    items: [
      { name: "Asada", note: "steak", price: "$5" },
      { name: "Barbacoa", note: "beef cheeks", price: "$5" },
      { name: "Lengua", note: "beef tongue", price: "$5" },
      { name: "Pollo", note: "chicken", price: "$4" },
      { name: "Carnitas", note: "pork", price: "$4" },
      { name: "Jackfruit", note: "vegetarian", price: "$4" },
    ],
  },
  {
    name: "Mulitas",
    description: "4 inch corn tortillas, meat, cheese, onion, cilantro.",
    items: [
      { name: "Asada", note: "steak", price: "$7" },
      { name: "Barbacoa", note: "beef cheeks", price: "$7" },
      { name: "Lengua", note: "beef tongue", price: "$7" },
      { name: "Pollo", note: "chicken", price: "$5" },
      { name: "Carnitas", note: "pork", price: "$5" },
      { name: "Jackfruit", note: "vegetarian", price: "$5" },
    ],
  },
  {
    name: "Burritos",
    description: "Rice, beans, meat, pico, onion, cilantro, sour cream, and cheese.",
    extra: "Add avocado for $1.00.",
    items: [
      { name: "Asada", note: "steak", price: "$14" },
      { name: "Barbacoa", note: "beef cheeks", price: "$14" },
      { name: "Lengua", note: "beef tongue", price: "$14" },
      { name: "Pollo", note: "chicken", price: "$12" },
      { name: "Carnitas", note: "pork", price: "$12" },
      { name: "Jackfruit", note: "vegetarian", price: "$12" },
    ],
  },
  {
    name: "Bowls",
    description: "Rice, beans, meat, pico, onion, cilantro, sour cream, and cheese.",
    extra: "Add avocado for $1.00.",
    items: [
      { name: "Asada", note: "steak", price: "$14" },
      { name: "Barbacoa", note: "beef cheeks", price: "$14" },
      { name: "Lengua", note: "beef tongue", price: "$14" },
      { name: "Pollo", note: "chicken", price: "$12" },
      { name: "Carnitas", note: "pork", price: "$12" },
      { name: "Jackfruit", note: "vegetarian", price: "$12" },
    ],
  },
  {
    name: "Quesadillas",
    description: "Meat, cheese, and sour cream.",
    extra: "Add avocado for $1.00.",
    items: [
      { name: "Asada", note: "steak", price: "$12" },
      { name: "Barbacoa", note: "beef cheeks", price: "$12" },
      { name: "Lengua", note: "beef tongue", price: "$12" },
      { name: "Pollo", note: "chicken", price: "$10" },
      { name: "Carnitas", note: "pork", price: "$10" },
      { name: "Jackfruit", note: "vegetarian", price: "$10" },
    ],
  },
  {
    name: "Sides",
    items: [
      { name: "Rice", price: "$2" },
      { name: "Beans", price: "$2" },
      { name: "Chips & Salsa", price: "$3" },
      { name: "Smashed Avocado", note: "2 oz", price: "$1" },
      { name: "Sour Cream", note: "2 oz", price: "$1" },
    ],
  },
  {
    name: "Drinks",
    items: [
      { name: "Water", price: "$1" },
      { name: "Can Soda / Juice", price: "$2" },
      { name: "Bottles", note: "Mexican soda", price: "$4" },
      { name: "Agua Fresca / Horchata", price: "$5" },
    ],
  },
];
