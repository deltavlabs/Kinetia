export interface AcademicReference {
  id: string;
  institution: string;
  program: string;
  url: string;
  areas: string[];
  description: string;
  licenseNote: string;
  accent: 'sky' | 'emerald' | 'amber' | 'indigo' | 'rose';
}

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    id: 'nasa',
    institution: 'NASA',
    program: 'NASA STEM Engagement & Glenn Research Center',
    url: 'https://www.grc.nasa.gov/www/k-12/airplane/',
    areas: ['Mecánica Orbital', 'Aerodinámica', 'Propulsión y Gravedad'],
    description:
      'Guías educativas abiertas del Glenn Research Center sobre leyes de Newton, trayectorias con arrastre aerodinámico, sustentación y dinámica de fluidos.',
    licenseNote: 'Dominio público educativo · U.S. Government Works',
    accent: 'sky',
  },
  {
    id: 'cambridge',
    institution: 'University of Cambridge',
    program: 'NRICH Mathematics & Isaac Physics',
    url: 'https://isaacphysics.org/',
    areas: ['Resolución de Problemas', 'Cálculo y Vectores', 'Física Pre-universitaria'],
    description:
      'Referente en didáctica de resolución paso a paso en matemáticas (NRICH, desde Primaria hasta Bachillerato) y problemas cuantitativos de física (Isaac Physics).',
    licenseNote: 'Recursos educativos abiertos · University of Cambridge',
    accent: 'indigo',
  },
  {
    id: 'mit',
    institution: 'MIT OpenCourseWare',
    program: 'Massachusetts Institute of Technology',
    url: 'https://ocw.mit.edu/',
    areas: ['Cálculo Multivariable', 'Álgebra Lineal', 'Circuitos y Termodinámica'],
    description:
      'Estructura curricular universitaria inspirada en cursos abiertos emblemáticos como 18.01/18.02 (Cálculo), 18.06 (Álgebra Lineal), 8.01/8.02 (Física) y 6.002 (Circuitos).',
    licenseNote: 'Creative Commons BY-NC-SA 4.0',
    accent: 'rose',
  },
  {
    id: 'openstax',
    institution: 'OpenStax (Rice University)',
    program: 'Open Textbooks in Physics, Chemistry & Calculus',
    url: 'https://openstax.org/subjects/science',
    areas: ['Química General', 'Estequiometría', 'Física Universitaria', 'Cálculo'],
    description:
      'Manuales universitarios y de bachillerato revisados por pares de acceso gratuito, utilizados como referencia para nomenclatura, leyes de los gases y electroquímica.',
    licenseNote: 'Creative Commons Attribution 4.0 (CC BY 4.0)',
    accent: 'emerald',
  },
  {
    id: 'phet',
    institution: 'PhET Interactive Simulations',
    program: 'University of Colorado Boulder',
    url: 'https://phet.colorado.edu/es/',
    areas: ['Pedagogía de Simulaciones', 'Circuitos', 'Estados de la Materia y Ondas'],
    description:
      'Inspiración metodológica en el aprendizaje basado en indagación activa: manipular variables físicas con retroalimentación visual inmediata antes de formalizar ecuaciones.',
    licenseNote: 'Inspiración pedagógica · CC BY 4.0',
    accent: 'amber',
  },
  {
    id: 'cern',
    institution: 'CERN Open Data & Education',
    program: 'Organización Europea para la Investigación Nuclear',
    url: 'https://home.cern/resources/faqs/education',
    areas: ['Física Moderna', 'Estructura Atómica', 'Mecánica Cuántica Introductoria'],
    description:
      'Materiales divulgativos y conjuntos abiertos para acercar el modelo estándar, los fotones, la dualidad onda-partícula y el electromagnetismo relativista.',
    licenseNote: 'CERN Open Access & CC BY 4.0',
    accent: 'sky',
  },
];
