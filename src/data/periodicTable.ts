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
  string, // name (ES/Intl)
  string, // atomic mass
  number, // display col (1..18)
  number, // display row (1..7, 8=La, 9=Ac)
  number, // real period
  ElementCategory,
  string  // electron configuration
];

const RAW_ELEMENTS: RawTuple[] = [
  [1, 'H', 'Hidrógeno', '1.008', 1, 1, 1, 'nonmetal', '1s¹'],
  [2, 'He', 'Helio', '4.0026', 18, 1, 1, 'noble', '1s²'],
  [3, 'Li', 'Litio', '6.94', 1, 2, 2, 'alkali', '[He] 2s¹'],
  [4, 'Be', 'Berilio', '9.0122', 2, 2, 2, 'alkaline', '[He] 2s²'],
  [5, 'B', 'Boro', '10.81', 13, 2, 2, 'metalloid', '[He] 2s² 2p¹'],
  [6, 'C', 'Carbono', '12.011', 14, 2, 2, 'nonmetal', '[He] 2s² 2p²'],
  [7, 'N', 'Nitrógeno', '14.007', 15, 2, 2, 'nonmetal', '[He] 2s² 2p³'],
  [8, 'O', 'Oxígeno', '15.999', 16, 2, 2, 'nonmetal', '[He] 2s² 2p⁴'],
  [9, 'F', 'Flúor', '18.998', 17, 2, 2, 'halogen', '[He] 2s² 2p⁵'],
  [10, 'Ne', 'Neón', '20.180', 18, 2, 2, 'noble', '[He] 2s² 2p⁶'],
  [11, 'Na', 'Sodio', '22.990', 1, 3, 3, 'alkali', '[Ne] 3s¹'],
  [12, 'Mg', 'Magnesio', '24.305', 2, 3, 3, 'alkaline', '[Ne] 3s²'],
  [13, 'Al', 'Aluminio', '26.982', 13, 3, 3, 'post-transition', '[Ne] 3s² 3p¹'],
  [14, 'Si', 'Silicio', '28.085', 14, 3, 3, 'metalloid', '[Ne] 3s² 3p²'],
  [15, 'P', 'Fósforo', '30.974', 15, 3, 3, 'nonmetal', '[Ne] 3s² 3p³'],
  [16, 'S', 'Azufre', '32.06', 16, 3, 3, 'nonmetal', '[Ne] 3s² 3p⁴'],
  [17, 'Cl', 'Cloro', '35.45', 17, 3, 3, 'halogen', '[Ne] 3s² 3p⁵'],
  [18, 'Ar', 'Argón', '39.948', 18, 3, 3, 'noble', '[Ne] 3s² 3p⁶'],
  [19, 'K', 'Potasio', '39.098', 1, 4, 4, 'alkali', '[Ar] 4s¹'],
  [20, 'Ca', 'Calcio', '40.078', 2, 4, 4, 'alkaline', '[Ar] 4s²'],
  [21, 'Sc', 'Escandio', '44.956', 3, 4, 4, 'transition', '[Ar] 3d¹ 4s²'],
  [22, 'Ti', 'Titanio', '47.867', 4, 4, 4, 'transition', '[Ar] 3d² 4s²'],
  [23, 'V', 'Vanadio', '50.942', 5, 4, 4, 'transition', '[Ar] 3d³ 4s²'],
  [24, 'Cr', 'Cromo', '51.996', 6, 4, 4, 'transition', '[Ar] 3d⁵ 4s¹'],
  [25, 'Mn', 'Manganeso', '54.938', 7, 4, 4, 'transition', '[Ar] 3d⁵ 4s²'],
  [26, 'Fe', 'Hierro', '55.845', 8, 4, 4, 'transition', '[Ar] 3d⁶ 4s²'],
  [27, 'Co', 'Cobalto', '58.933', 9, 4, 4, 'transition', '[Ar] 3d⁷ 4s²'],
  [28, 'Ni', 'Níquel', '58.693', 10, 4, 4, 'transition', '[Ar] 3d⁸ 4s²'],
  [29, 'Cu', 'Cobre', '63.546', 11, 4, 4, 'transition', '[Ar] 3d¹⁰ 4s¹'],
  [30, 'Zn', 'Zinc', '65.38', 12, 4, 4, 'transition', '[Ar] 3d¹⁰ 4s²'],
  [31, 'Ga', 'Galio', '69.723', 13, 4, 4, 'post-transition', '[Ar] 3d¹⁰ 4s² 4p¹'],
  [32, 'Ge', 'Germanio', '72.630', 14, 4, 4, 'metalloid', '[Ar] 3d¹⁰ 4s² 4p²'],
  [33, 'As', 'Arsénico', '74.922', 15, 4, 4, 'metalloid', '[Ar] 3d¹⁰ 4s² 4p³'],
  [34, 'Se', 'Selenio', '78.971', 16, 4, 4, 'nonmetal', '[Ar] 3d¹⁰ 4s² 4p⁴'],
  [35, 'Br', 'Bromo', '79.904', 17, 4, 4, 'halogen', '[Ar] 3d¹⁰ 4s² 4p⁵'],
  [36, 'Kr', 'Kriptón', '83.798', 18, 4, 4, 'noble', '[Ar] 3d¹⁰ 4s² 4p⁶'],
  [37, 'Rb', 'Rubidio', '85.468', 1, 5, 5, 'alkali', '[Kr] 5s¹'],
  [38, 'Sr', 'Estroncio', '87.62', 2, 5, 5, 'alkaline', '[Kr] 5s²'],
  [39, 'Y', 'Itrio', '88.906', 3, 5, 5, 'transition', '[Kr] 4d¹ 5s²'],
  [40, 'Zr', 'Circonio', '91.224', 4, 5, 5, 'transition', '[Kr] 4d² 5s²'],
  [41, 'Nb', 'Niobio', '92.906', 5, 5, 5, 'transition', '[Kr] 4d⁴ 5s¹'],
  [42, 'Mo', 'Molibdeno', '95.95', 6, 5, 5, 'transition', '[Kr] 4d⁵ 5s¹'],
  [43, 'Tc', 'Tecnecio', '98', 7, 5, 5, 'transition', '[Kr] 4d⁵ 5s²'],
  [44, 'Ru', 'Rutenio', '101.07', 8, 5, 5, 'transition', '[Kr] 4d⁷ 5s¹'],
  [45, 'Rh', 'Rodio', '102.91', 9, 5, 5, 'transition', '[Kr] 4d⁸ 5s¹'],
  [46, 'Pd', 'Paladio', '106.42', 10, 5, 5, 'transition', '[Kr] 4d¹⁰'],
  [47, 'Ag', 'Plata', '107.87', 11, 5, 5, 'transition', '[Kr] 4d¹⁰ 5s¹'],
  [48, 'Cd', 'Cadmio', '112.41', 12, 5, 5, 'transition', '[Kr] 4d¹⁰ 5s²'],
  [49, 'In', 'Indio', '114.82', 13, 5, 5, 'post-transition', '[Kr] 4d¹⁰ 5s² 5p¹'],
  [50, 'Sn', 'Estaño', '118.71', 14, 5, 5, 'post-transition', '[Kr] 4d¹⁰ 5s² 5p²'],
  [51, 'Sb', 'Antimonio', '121.76', 15, 5, 5, 'metalloid', '[Kr] 4d¹⁰ 5s² 5p³'],
  [52, 'Te', 'Telurio', '127.60', 16, 5, 5, 'metalloid', '[Kr] 4d¹⁰ 5s² 5p⁴'],
  [53, 'I', 'Yodo', '126.90', 17, 5, 5, 'halogen', '[Kr] 4d¹⁰ 5s² 5p⁵'],
  [54, 'Xe', 'Xenón', '131.29', 18, 5, 5, 'noble', '[Kr] 4d¹⁰ 5s² 5p⁶'],
  [55, 'Cs', 'Cesio', '132.91', 1, 6, 6, 'alkali', '[Xe] 6s¹'],
  [56, 'Ba', 'Bario', '137.33', 2, 6, 6, 'alkaline', '[Xe] 6s²'],
  [57, 'La', 'Lantano', '138.91', 4, 8, 6, 'lanthanide', '[Xe] 5d¹ 6s²'],
  [58, 'Ce', 'Cerio', '140.12', 5, 8, 6, 'lanthanide', '[Xe] 4f¹ 5d¹ 6s²'],
  [59, 'Pr', 'Praseodimio', '140.91', 6, 8, 6, 'lanthanide', '[Xe] 4f³ 6s²'],
  [60, 'Nd', 'Neodimio', '144.24', 7, 8, 6, 'lanthanide', '[Xe] 4f⁴ 6s²'],
  [61, 'Pm', 'Prometio', '145', 8, 8, 6, 'lanthanide', '[Xe] 4f⁵ 6s²'],
  [62, 'Sm', 'Samario', '150.36', 9, 8, 6, 'lanthanide', '[Xe] 4f⁶ 6s²'],
  [63, 'Eu', 'Europio', '151.96', 10, 8, 6, 'lanthanide', '[Xe] 4f⁷ 6s²'],
  [64, 'Gd', 'Gadolinio', '157.25', 11, 8, 6, 'lanthanide', '[Xe] 4f⁷ 5d¹ 6s²'],
  [65, 'Tb', 'Terbio', '158.93', 12, 8, 6, 'lanthanide', '[Xe] 4f⁹ 6s²'],
  [66, 'Dy', 'Disprosio', '162.50', 13, 8, 6, 'lanthanide', '[Xe] 4f¹⁰ 6s²'],
  [67, 'Ho', 'Holmio', '164.93', 14, 8, 6, 'lanthanide', '[Xe] 4f¹¹ 6s²'],
  [68, 'Er', 'Erbio', '167.26', 15, 8, 6, 'lanthanide', '[Xe] 4f¹² 6s²'],
  [69, 'Tm', 'Tulio', '168.93', 16, 8, 6, 'lanthanide', '[Xe] 4f¹³ 6s²'],
  [70, 'Yb', 'Iterbio', '173.05', 17, 8, 6, 'lanthanide', '[Xe] 4f¹⁴ 6s²'],
  [71, 'Lu', 'Lutecio', '174.97', 18, 8, 6, 'lanthanide', '[Xe] 4f¹⁴ 5d¹ 6s²'],
  [72, 'Hf', 'Hafnio', '178.49', 4, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d² 6s²'],
  [73, 'Ta', 'Tántalo', '180.95', 5, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d³ 6s²'],
  [74, 'W', 'Wolframio', '183.84', 6, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁴ 6s²'],
  [75, 'Re', 'Renio', '186.21', 7, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁵ 6s²'],
  [76, 'Os', 'Osmio', '190.23', 8, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁶ 6s²'],
  [77, 'Ir', 'Iridio', '192.22', 9, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁷ 6s²'],
  [78, 'Pt', 'Platino', '195.08', 10, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d⁹ 6s¹'],
  [79, 'Au', 'Oro', '196.97', 11, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹'],
  [80, 'Hg', 'Mercurio', '200.59', 12, 6, 6, 'transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s²'],
  [81, 'Tl', 'Talio', '204.38', 13, 6, 6, 'post-transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹'],
  [82, 'Pb', 'Plomo', '207.2', 14, 6, 6, 'post-transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²'],
  [83, 'Bi', 'Bismuto', '208.98', 15, 6, 6, 'post-transition', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³'],
  [84, 'Po', 'Polonio', '209', 16, 6, 6, 'metalloid', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴'],
  [85, 'At', 'Astato', '210', 17, 6, 6, 'halogen', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵'],
  [86, 'Rn', 'Radón', '222', 18, 6, 6, 'noble', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶'],
  [87, 'Fr', 'Francio', '223', 1, 7, 7, 'alkali', '[Rn] 7s¹'],
  [88, 'Ra', 'Radio', '226', 2, 7, 7, 'alkaline', '[Rn] 7s²'],
  [89, 'Ac', 'Actinio', '227', 4, 9, 7, 'actinide', '[Rn] 6d¹ 7s²'],
  [90, 'Th', 'Torio', '232.04', 5, 9, 7, 'actinide', '[Rn] 6d² 7s²'],
  [91, 'Pa', 'Protactinio', '231.04', 6, 9, 7, 'actinide', '[Rn] 5f² 6d¹ 7s²'],
  [92, 'U', 'Uranio', '238.03', 7, 9, 7, 'actinide', '[Rn] 5f³ 6d¹ 7s²'],
  [93, 'Np', 'Neptunio', '237', 8, 9, 7, 'actinide', '[Rn] 5f⁴ 6d¹ 7s²'],
  [94, 'Pu', 'Plutonio', '244', 9, 9, 7, 'actinide', '[Rn] 5f⁶ 7s²'],
  [95, 'Am', 'Americio', '243', 10, 9, 7, 'actinide', '[Rn] 5f⁷ 7s²'],
  [96, 'Cm', 'Curio', '247', 11, 9, 7, 'actinide', '[Rn] 5f⁷ 6d¹ 7s²'],
  [97, 'Bk', 'Berkelio', '247', 12, 9, 7, 'actinide', '[Rn] 5f⁹ 7s²'],
  [98, 'Cf', 'Californio', '251', 13, 9, 7, 'actinide', '[Rn] 5f¹⁰ 7s²'],
  [99, 'Es', 'Einstenio', '252', 14, 9, 7, 'actinide', '[Rn] 5f¹¹ 7s²'],
  [100, 'Fm', 'Fermio', '257', 15, 9, 7, 'actinide', '[Rn] 5f¹² 7s²'],
  [101, 'Md', 'Mendelevio', '258', 16, 9, 7, 'actinide', '[Rn] 5f¹³ 7s²'],
  [102, 'No', 'Nobelio', '259', 17, 9, 7, 'actinide', '[Rn] 5f¹⁴ 7s²'],
  [103, 'Lr', 'Laurencio', '266', 18, 9, 7, 'actinide', '[Rn] 5f¹⁴ 7s² 7p¹'],
  [104, 'Rf', 'Rutherfordio', '267', 4, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d² 7s²'],
  [105, 'Db', 'Dubnio', '268', 5, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d³ 7s²'],
  [106, 'Sg', 'Seaborgio', '269', 6, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁴ 7s²'],
  [107, 'Bh', 'Bohrio', '270', 7, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁵ 7s²'],
  [108, 'Hs', 'Hasio', '277', 8, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁶ 7s²'],
  [109, 'Mt', 'Meitnerio', '278', 9, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁷ 7s²'],
  [110, 'Ds', 'Darmstadtio', '281', 10, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁸ 7s²'],
  [111, 'Rg', 'Roentgenio', '282', 11, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d⁹ 7s²'],
  [112, 'Cn', 'Copernicio', '285', 12, 7, 7, 'transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s²'],
  [113, 'Nh', 'Nihonio', '286', 13, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹'],
  [114, 'Fl', 'Flerovio', '289', 14, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²'],
  [115, 'Mc', 'Moscovio', '290', 15, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³'],
  [116, 'Lv', 'Livermorio', '293', 16, 7, 7, 'post-transition', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴'],
  [117, 'Ts', 'Teneso', '294', 17, 7, 7, 'halogen', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵'],
  [118, 'Og', 'Oganesón', '294', 18, 7, 7, 'noble', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶'],
];

export const PERIODIC_ELEMENTS: PeriodicElement[] = RAW_ELEMENTS.map(
  ([z, symbol, name, mass, group, period, realPeriod, category, config]) => ({
    z,
    symbol,
    name,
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
