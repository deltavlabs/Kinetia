/**
 * Complete 118-element Periodic Table dataset for the Interactive STEM Toolbox.
 * Compact tuple-expanded structure for clean, fast rendering.
 */

export type ElementCategory =
  | 'nonmetal'
  | 'noble'
  | 'alkali'
  | 'alkaline'
  | 'metalloid'
  | 'halogen'
  | 'transition'
  | 'post-transition'
  | 'lanthanide'
  | 'actinide';

export interface PeriodicElement {
  z: number;
  symbol: string;
  name: string;
  nameEn: string;
  mass: string;
  group: number; // 1..18 (3 for lanthanides/actinides)
  period: number; // 1..7 (8 = lanthanide row, 9 = actinide row for compact display)
  realPeriod: number;
  category: ElementCategory;
  config: string;
}

type RawTuple = [
  number, // z
  string, // symbol
  string, // name (ES)
  string, // nameEn (EN)
  string, // atomic mass
  number, // display col (1..18)
  number, // display row (1..7, 8=La, 9=Ac)
  number, // real period
  ElementCategory,
  string  // electron configuration
];

const RAW_ELEMENTS: RawTuple[] = [
  [1, 'H', 'Hidrógeno', 'Hydrogen', '1.008', 1, 1, 1, 'nonmetal', '1s¹'],
  [2, 'He', 'Helio', 'Helium', '4.0026', 18, 1, 1, 'noble', '1s²'],
  [3, 'Li', 'Litio', 'Lithium', '6.94', 1, 2, 2, 'alkali', '[He] 2s¹'],
  [4, 'Be', 'Berilio', 'Beryllium', '9.0122', 2, 2, 2, 'alkaline', '[He] 2s²'],
  [5, 'B', 'Boro', 'Boron', '10.81', 13, 2, 2, 'metalloid', '[He] 2s² 2p¹'],
  [6, 'C', 'Carbono', 'Carbon', '12.011', 14, 2, 2, 'nonmetal', '[He] 2s² 2p²'],
  [7, 'N', 'Nitrógeno', 'Nitrogen', '14.007', 15, 2, 2, 'nonmetal', '[He] 2s² 2p³'],
  [8, 'O', 'Oxígeno', 'Oxygen', '15.999', 16, 2, 2, 'nonmetal', '[He] 2s² 2p⁴'],
  [9, 'F', 'Flúor', 'Fluorine', '18.998', 17, 2, 2, 'halogen', '[He] 2s² 2p⁵'],
  [10, 'Ne', 'Neón', 'Neon', '20.180', 18, 2, 2, 'noble', '[He] 2s² 2p⁶'],
  [11, 'Na', 'Sodio', 'Sodium', '22.990', 1, 3, 3, 'alkali', '[Ne] 3s¹'],
  [12, 'Mg', 'Magnesio', 'Magnesium', '24.305', 2, 3, 3, 'alkaline', '[Ne] 3s²'],
  [13, 'Al', 'Aluminio', 'Aluminum', '26.982', 13, 3, 3, 'post-transition', '[Ne] 3s² 3p¹'],
  [14, 'Si', 'Silicio', 'Silicon', '28.085', 14, 3, 3, 'metalloid', '[Ne] 3s² 3p²'],
  [15, 'P', 'Fósforo', 'Phosphorus', '30.974', 15, 3, 3, 'nonmetal', '[Ne] 3s² 3p³'],
  [16, 'S', 'Azufre', 'Sulfur', '32.06', 16, 3, 3, 'nonmetal', '[Ne] 3s² 3p⁴'],
  [17, 'Cl', 'Cloro', 'Chlorine', '35.45', 17, 3, 3, 'halogen', '[Ne] 3s² 3p⁵'],
  [18, 'Ar', 'Argón', 'Argon', '39.948', 18, 3, 3, 'noble', '[Ne] 3s² 3p⁶'],
  [19, 'K', 'Potasio', 'Potassium', '39.098', 1, 4, 4, 'alkali', '[Ar] 4s¹'],
  [20, 'Ca', 'Calcio', 'Calcium', '40.078', 2, 4, 4, 'alkaline', '[Ar] 4s²'],
  [21, 'Sc', 'Escandio', 'Scandium', '44.956', 3, 4, 4, 'transition', '[Ar] 3d¹ 4s²'],
  [22, 'Ti', 'Titanio', 'Titanium', '47.867', 4, 4, 4, 'transition', '[Ar] 3d² 4s²'],
  [23, 'V', 'Vanadio', 'Vanadium', '50.942', 5, 4, 4, 'transition', '[Ar] 3d³ 4s²'],
  [24, 'Cr', 'Cromo', 'Chromium', '51.996', 6, 4, 4, 'transition', '[Ar] 3d⁵ 4s¹'],
  [25, 'Mn', 'Manganeso', 'Manganese', '54.938', 7, 4, 4, 'transition', '[Ar] 3d⁵ 4s²'],
  [26, 'Fe', 'Hierro', 'Iron', '55.845', 8, 4, 4, 'transition', '[Ar] 3d⁶ 4s²'],
  [27, 'Co', 'Cobalto', 'Cobalt', '58.933', 9, 4, 4, 'transition', '[Ar] 3d⁷ 4s²'],
  [28, 'Ni', 'Níquel', 'Nickel', '58.693', 10, 4, 4, 'transition', '[Ar] 3d⁸ 4s²'],
  [29, 'Cu', 'Cobre', 'Copper', '63.546', 11, 4, 4, 'transition', '[Ar] 3d¹⁰ 4s¹'],
  [30, 'Zn', 'Zinc', 'Zinc', '65.38', 12, 4, 4, 'transition', '[Ar] 3d¹⁰ 4s²'],
  [31, 'Ga', 'Galio', 'Gallium', '69.723', 13, 4, 4, 'post-transition', '[Ar] 3d¹⁰ 4s² 4p¹'],
  [32, 'Ge', 'Germanio', 'Germanium', '72.630', 14, 4, 4, 'metalloid', '[Ar] 3d¹⁰ 4s² 4p²'],
  [33, 'As', 'Arsénico', 'Arsenic', '74.922', 15, 4, 4, 'metalloid', '[Ar] 3d¹⁰ 4s² 4p³'],
  [34, 'Se', 'Selenio', 'Selenium', '78.971', 16, 4, 4, 'nonmetal', '[Ar] 3d¹⁰ 4s² 4p⁴'],
  [35, 'Br', 'Bromo', 'Bromine', '79.904', 17, 4, 4, 'halogen', '[Ar] 3d¹⁰ 4s² 4p⁵'],
  [36, 'Kr', 'Kriptón', 'Krypton', '83.798', 18, 4, 4, 'noble', '[Ar] 3d¹⁰ 4s² 4p⁶'],
  [37, 'Rb', 'Rubidio', 'Rubidium', '85.468', 1, 5, 5, 'alkali', '[Kr] 5s¹'],
  [38, 'Sr', 'Estroncio', 'Strontium', '87.62', 2, 5, 5, 'alkaline', '[Kr] 5s²'],
  [39, 'Y', 'Itrio', 'Yttrium', '88.906', 3, 5, 5, 'transition', '[Kr] 4d¹ 5s²'],
  [40, 'Zr', 'Circonio', 'Zirconium', '91.224', 4, 5, 5, 'transition', '[Kr] 4d² 5s²'],
  [41, 'Nb', 'Niobio', 'Niobium', '92.906', 5, 5, 5, 'transition', '[Kr] 4d⁴ 5s¹'],
  [42, 'Mo', 'Molibdeno', 'Molybdenum', '95.95', 6, 5, 5, 'transition', '[Kr] 4d⁵ 5s¹'],
  [43, 'Tc', 'Tecnecio', 'Technetium', '98', 7, 5, 5, 'transition', '[Kr] 4d⁵ 5s²'],
  [44, 'Ru', 'Rutenio', 'Ruthenium', '101.07', 8, 5, 5, 'transition', '[Kr] 4d⁷ 5s¹'],
  [45, 'Rh', 'Rodio', 'Rhodium', '102.91', 9, 5, 5, 'transition', '[Kr] 4d⁸ 5s¹'],
  [46, 'Pd', 'Paladio', 'Palladium', '106.42', 10, 5, 5, 'transition', '[Kr] 4d¹⁰'],
  [47, 'Ag', 'Plata', 'Silver', '107.87', 11, 5, 5, 'transition', '[Kr] 4d¹⁰ 5s¹'],
  [48, 'Cd', 'Cadmio', 'Cadmium', '112.41', 12, 5, 5, 'transition', '[Kr] 4d¹⁰ 5s²'],
  [49, 'In', 'Indio', 'Indium', '114.82', 13, 5, 5, 'post-transition', '[Kr] 4d¹⁰ 5s² 5p¹'],
  [50, 'Sn', 'Estaño', 'Tin', '118.71', 14, 5, 5, 'post-transition', '[Kr] 4d¹⁰ 5s² 5p²'],
  [51, 'Sb', 'Antimonio', 'Antimony', '121.76', 15, 5, 5, 'metalloid', '[Kr] 4d¹⁰ 5s² 5p³'],
  [52, 'Te', 'Telurio', 'Tellurium', '127.60', 16, 5, 5, 'metalloid', '[Kr] 4d¹⁰ 5s² 5p⁴'],
  [53, 'I', 'Yodo', 'Iodine', '126.90', 17, 5, 5, 'halogen', '[Kr] 4d¹⁰ 5s² 5p⁵'],
  [54, 'Xe', 'Xenón', 'Xenon', '131.29', 18, 5, 5, 'noble', '[Kr] 4d¹⁰ 5s² 5p⁶'],
  [55, 'Cs', 'Cesio', 'Cesium', '132.91', 1, 6, 6, 'alkali', '[Xe] 6s¹'],
  [56, 'Ba', 'Bario', 'Barium', '137.33', 2, 6, 6, 'alkaline', '[Xe] 6s²'],
  [57, 'La', 'Lantano', 'Lanthanum', '138.91', 4, 8, 6, 'lanthanide', '[Xe] 5d¹ 6s²'],
  [58, 'Ce', 'Cerio', 'Cerium', '140.12', 5, 8, 6, 'lanthanide', '[Xe] 4f¹ 5d¹ 6s²'],
  [59, 'Pr', 'Praseodimio', 'Praseodymium', '140.91', 6, 8, 6, 'lanthanide', '[Xe] 4f³ 6s²'],
  [60, 'Nd', 'Neodimio', 'Neodymium', '144.24', 7, 8, 6, 'lanthanide', '[Xe] 4f⁴ 6s²'],
  [61, 'Pm', 'Prometio', 'Promethium', '145', 8, 8, 6, 'lanthanide', '[Xe] 4f⁵ 6s²'],
  [62, 'Sm', 'Samario', 'Samarium', '150.36', 9, 8, 6, 'lanthanide', '[Xe] 4f⁶ 6s²'],
  [63, 'Eu', 'Europio', 'Europium', '151.96', 10, 8, 6, 'lanthanide', '[Xe] 4f⁷ 6s²'],
  [64, 'Gd', 'Gadolinio', 'Gadolinium', '157.25', 11, 8, 6, 'lanthanide', '[Xe] 4f⁷ 5d¹ 6s²'],
  [65, 'Tb', 'Terbio', 'Terbium', '158.93', 12, 8, 6, 'lanthanide', '[Xe] 4f⁹ 6s²'],
  [66, 'Dy', 'Disprosio', 'Dysprosium', '162.50', 13, 8, 6, 'lanthanide', '[Xe] 4f¹⁰ 6s²'],
  [67, 'Ho', 'Holmio', 'Holmium', '164.93', 14, 8, 6, 'lanthanide', '[Xe] 4f¹¹ 6s²'],
  [68, 'Er', 'Erbio', 'Erbium', '167.26', 15, 8, 6, 'lanthanide', '[Xe] 4f¹² 6s²'],
  [69, 'Tm', 'Tulio', 'Thulium', '168.93', 16, 8, 6, 'lanthanide', '[Xe] 4f¹³ 6s²'],
  [70, 'Yb', 'Iterbio', 'Ytterbium', '173.05', 17, 8, 6, 'lanthanide', '[Xe] 4f¹⁴ 6s²'],
  [71, 'Lu', 'Lutecio', 'Lutetium', '174.97', 18, 8, 6, 'lanthanide', '[Xe] 4f¹⁴ 5d¹ 6s²'],
  [72, 'Hf', 'Hafnio', 'Hafnium', '178.49', 4, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d² 6s²'],
  [73, 'Ta', 'Tántalo', 'Tantalum', '180.95', 5, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d³ 6s²'],
  [74, 'W', 'Wolframio', 'Tungsten', '183.84', 6, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁴ 6s²'],
  [75, 'Re', 'Renio', 'Rhenium', '186.21', 7, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁵ 6s²'],
  [76, 'Os', 'Osmio', 'Osmium', '190.23', 8, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁶ 6s²'],
  [77, 'Ir', 'Iridio', 'Iridium', '192.22', 9, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁷ 6s²'],
  [78, 'Pt', 'Platino', 'Platinum', '195.08', 10, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁹ 6s¹'],
  [79, 'Au', 'Oro', 'Gold', '196.97', 11, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹'],
  [80, 'Hg', 'Mercurio', 'Mercury', '200.59', 12, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s²'],
  [81, 'Tl', 'Talio', 'Thallium', '204.38', 13, 6, 6, 'post-transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹'],
  [82, 'Pb', 'Plomo', 'Lead', '207.2', 14, 6, 6, 'post-transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²'],
  [83, 'Bi', 'Bismuto', 'Bismuth', '208.98', 15, 6, 6, 'post-transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³'],
  [84, 'Po', 'Polonio', 'Polonium', '209', 16, 6, 6, 'metalloid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴'],
  [85, 'At', 'Astato', 'Astatine', '210', 17, 6, 6, 'halogen', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵'],
  [86, 'Rn', 'Radón', 'Radon', '222', 18, 6, 6, 'noble', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶'],
  [87, 'Fr', 'Francio', 'Francium', '223', 1, 7, 7, 'alkali', '[Rn] 7s¹'],
  [88, 'Ra', 'Radio', 'Radium', '226', 2, 7, 7, 'alkaline', '[Rn] 7s²'],
  [89, 'Ac', 'Actinio', 'Actinium', '227', 4, 9, 7, 'actinide', '[Rn] 6d¹ 7s²'],
  [90, 'Th', 'Torio', 'Thorium', '232.04', 5, 9, 7, 'actinide', '[Rn] 6d² 7s²'],
  [91, 'Pa', 'Protactinio', 'Protactinium', '231.04', 6, 9, 7, 'actinide', '[Rn] 5f² 6d¹ 7s²'],
  [92, 'U', 'Uranio', 'Uranium', '238.03', 7, 9, 7, 'actinide', '[Rn] 5f³ 6d¹ 7s²'],
  [93, 'Np', 'Neptunio', 'Neptunium', '237', 8, 9, 7, 'actinide', '[Rn] 5f⁴ 6d¹ 7s²'],
  [94, 'Pu', 'Plutonio', 'Plutonium', '244', 9, 9, 7, 'actinide', '[Rn] 5f⁶ 7s²'],
  [95, 'Am', 'Americio', 'Americium', '243', 10, 9, 7, 'actinide', '[Rn] 5f⁷ 7s²'],
  [96, 'Cm', 'Curio', 'Curium', '247', 11, 9, 7, 'actinide', '[Rn] 5f⁷ 6d¹ 7s²'],
  [97, 'Bk', 'Berkelio', 'Berkelium', '247', 12, 9, 7, 'actinide', '[Rn] 5f⁹ 7s²'],
  [98, 'Cf', 'Californio', 'Californium', '251', 13, 9, 7, 'actinide', '[Rn] 5f¹⁰ 7s²'],
  [99, 'Es', 'Einstenio', 'Einsteinium', '252', 14, 9, 7, 'actinide', '[Rn] 5f¹¹ 7s²'],
  [100, 'Fm', 'Fermio', 'Fermium', '257', 15, 9, 7, 'actinide', '[Rn] 5f¹² 7s²'],
  [101, 'Md', 'Mendelevio', 'Mendelevium', '258', 16, 9, 7, 'actinide', '[Rn] 5f¹³ 7s²'],
  [102, 'No', 'Nobelio', 'Nobelium', '259', 17, 9, 7, 'actinide', '[Rn] 5f¹⁴ 7s²'],
  [103, 'Lr', 'Laurencio', 'Lawrencium', '266', 18, 9, 7, 'actinide', '[Rn] 5f¹⁴ 7s² 7p¹'],
  [104, 'Rf', 'Rutherfordio', 'Rutherfordium', '267', 4, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d² 7s²'],
  [105, 'Db', 'Dubnio', 'Dubnium', '268', 5, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d³ 7s²'],
  [106, 'Sg', 'Seaborgio', 'Seaborgium', '269', 6, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁴ 7s²'],
  [107, 'Bh', 'Bohrio', 'Bohrium', '270', 7, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁵ 7s²'],
  [108, 'Hs', 'Hasio', 'Hassium', '277', 8, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁶ 7s²'],
  [109, 'Mt', 'Meitnerio', 'Meitnerium', '278', 9, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁷ 7s²'],
  [110, 'Ds', 'Darmstadtio', 'Darmstadtium', '281', 10, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁸ 7s²'],
  [111, 'Rg', 'Roentgenio', 'Roentgenium', '282', 11, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁹ 7s²'],
  [112, 'Cn', 'Copernicio', 'Copernicium', '285', 12, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s²'],
  [113, 'Nh', 'Nihonio', 'Nihonium', '286', 13, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹'],
  [114, 'Fl', 'Flerovio', 'Flerovium', '289', 14, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²'],
  [115, 'Mc', 'Moscovio', 'Moscovium', '290', 15, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³'],
  [116, 'Lv', 'Livermorio', 'Livermorium', '293', 16, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴'],
  [117, 'Ts', 'Teneso', 'Tennessine', '294', 17, 7, 7, 'halogen', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵'],
  [118, 'Og', 'Oganesón', 'Oganesson', '294', 18, 7, 7, 'noble', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶'],
];

export const PERIODIC_ELEMENTS: PeriodicElement[] = RAW_ELEMENTS.map(
  ([z, symbol, name, nameEn, mass, group, period, realPeriod, category, config]) => ({
    z,
    symbol,
    name,
    nameEn,
    mass,
    group,
    period,
    realPeriod,
    category,
    config,
  })
);

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  nonmetal: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800',
  noble: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-800',
  alkali: 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-800',
  alkaline: 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-950/70 dark:text-orange-200 dark:border-orange-800',
  metalloid: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-800',
  halogen: 'bg-cyan-100 text-cyan-900 border-cyan-300 dark:bg-cyan-950/70 dark:text-cyan-200 dark:border-cyan-800',
  transition: 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-800',
  'post-transition': 'bg-slate-200 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
  lanthanide: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800',
  actinide: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300 dark:bg-fuchsia-950/70 dark:text-fuchsia-200 dark:border-fuchsia-800',
};
