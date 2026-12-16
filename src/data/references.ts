export interface AcademicReference {
  id: string;
  institution: string;
  program: string;
  programEn?: string;
  url: string;
  urlEn?: string;
  areas: string[];
  areasEn: string[];
  description: string;
  descriptionEn: string;
  licenseNote: string;
  licenseNoteEn: string;
  accent: 'sky' | 'emerald' | 'amber' | 'indigo' | 'rose';
}

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    id: 'nasa',
    institution: 'NASA',
    program: 'NASA STEM Engagement & Glenn Research Center',
    url: 'https://www.grc.nasa.gov/www/k-12/airplane/',
    areas: ['Mecánica Orbital', 'Aerodinámica', 'Propulsión y Gravedad'],
    areasEn: ['Orbital Mechanics', 'Aerodynamics', 'Propulsion & Gravity'],
    description:
      'Guías educativas abiertas del Glenn Research Center sobre leyes de Newton, trayectorias con arrastre aerodinámico, sustentación y dinámica de fluidos.',
    descriptionEn:
      'Open educational guides from Glenn Research Center covering Newton’s laws, aerodynamic drag trajectories, lift, and fluid dynamics.',
    licenseNote: 'Dominio público educativo · U.S. Government Works',
    licenseNoteEn: 'Educational Public Domain · U.S. Government Works',
    accent: 'sky',
  },
  {
    id: 'cambridge',
    institution: 'University of Cambridge',
    program: 'NRICH Mathematics & Isaac Physics',
    url: 'https://isaacphysics.org/',
    areas: ['Resolución de Problemas', 'Cálculo y Vectores', 'Física Pre-universitaria'],
    areasEn: ['Problem Solving', 'Calculus & Vectors', 'Pre-University Physics'],
    description:
      'Referente en didáctica de resolución paso a paso en matemáticas (NRICH, desde Primaria hasta Bachillerato) y problemas cuantitativos de física (Isaac Physics).',
    descriptionEn:
      'Benchmark in step-by-step mathematical problem-solving pedagogy (NRICH, from Primary to High School) and quantitative physics problems (Isaac Physics).',
    licenseNote: 'Recursos educativos abiertos · University of Cambridge',
    licenseNoteEn: 'Open Educational Resources · University of Cambridge',
    accent: 'indigo',
  },
  {
    id: 'mit',
    institution: 'MIT OpenCourseWare',
    program: 'Massachusetts Institute of Technology',
    url: 'https://ocw.mit.edu/',
    areas: ['Cálculo Multivariable', 'Álgebra Lineal', 'Circuitos y Termodinámica'],
    areasEn: ['Multivariable Calculus', 'Linear Algebra', 'Circuits & Thermodynamics'],
    description:
      'Estructura curricular universitaria inspirada en cursos abiertos emblemáticos como 18.01/18.02 (Cálculo), 18.06 (Álgebra Lineal), 8.01/8.02 (Física) y 6.002 (Circuitos).',
    descriptionEn:
      'University curriculum structure inspired by flagship open courses such as 18.01/18.02 (Calculus), 18.06 (Linear Algebra), 8.01/8.02 (Physics), and 6.002 (Circuits).',
    licenseNote: 'Creative Commons BY-NC-SA 4.0',
    licenseNoteEn: 'Creative Commons BY-NC-SA 4.0',
    accent: 'rose',
  },
  {
    id: 'openstax',
    institution: 'OpenStax (Rice University)',
    program: 'Open Textbooks in Physics, Chemistry & Calculus',
    url: 'https://openstax.org/subjects/science',
    areas: ['Química General', 'Estequiometría', 'Física Universitaria', 'Cálculo'],
    areasEn: ['General Chemistry', 'Stoichiometry', 'University Physics', 'Calculus'],
    description:
      'Manuales universitarios y de bachillerato revisados por pares de acceso gratuito, utilizados como referencia para nomenclatura, leyes de los gases y electroquímica.',
    descriptionEn:
      'Peer-reviewed open-access high school and university textbooks used as reference for nomenclature, gas laws, and electrochemistry.',
    licenseNote: 'Creative Commons Attribution 4.0 (CC BY 4.0)',
    licenseNoteEn: 'Creative Commons Attribution 4.0 (CC BY 4.0)',
    accent: 'emerald',
  },
  {
    id: 'phet',
    institution: 'PhET Interactive Simulations',
    program: 'University of Colorado Boulder',
    url: 'https://phet.colorado.edu/es/',
    urlEn: 'https://phet.colorado.edu/en/',
    areas: ['Pedagogía de Simulaciones', 'Circuitos', 'Estados de la Materia y Ondas'],
    areasEn: ['Simulation Pedagogy', 'Circuits', 'States of Matter & Waves'],
    description:
      'Inspiración metodológica en el aprendizaje basado en indagación activa: manipular variables físicas con retroalimentación visual inmediata antes de formalizar ecuaciones.',
    descriptionEn:
      'Methodological inspiration in active inquiry-based learning: manipulating physical variables with immediate visual feedback before formalizing equations.',
    licenseNote: 'Inspiración pedagógica · CC BY 4.0',
    licenseNoteEn: 'Pedagogical Inspiration · CC BY 4.0',
    accent: 'amber',
  },
  {
    id: 'cern',
    institution: 'CERN Open Data & Education',
    program: 'Organización Europea para la Investigación Nuclear',
    programEn: 'European Organization for Nuclear Research',
    url: 'https://home.cern/resources/faqs/education',
    areas: ['Física Moderna', 'Estructura Atómica', 'Mecánica Cuántica Introductoria'],
    areasEn: ['Modern Physics', 'Atomic Structure', 'Introductory Quantum Mechanics'],
    description:
      'Materiales divulgativos y conjuntos abiertos para acercar el modelo estándar, los fotones, la dualidad onda-partícula y el electromagnetismo relativista.',
    descriptionEn:
      'Educational outreach materials and open datasets introducing the Standard Model, photons, wave-particle duality, and relativistic electromagnetism.',
    licenseNote: 'CERN Open Access & CC BY 4.0',
    licenseNoteEn: 'CERN Open Access & CC BY 4.0',
    accent: 'sky',
  },
];
