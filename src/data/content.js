export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Inspection Services', to: '/services' },
  { label: 'Laboratory', to: '/laboratory' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Training', to: '/training' },
  { label: 'Contact', to: '/contact' },
]

export const heroStats = [
  { value: '142', label: 'Active inspections' },
  { value: '12.4k', label: 'Certificates issued' },
  { value: '38', label: 'Countries covered' },
  { value: '64', label: 'Lead inspectors' },
]

export const pillars = [
  {
    icon: 'cargo',
    title: 'Cargo & Trade',
    text: 'Quantity, condition and conformity verification at origin, in transit and at destination.',
    points: ['Loading supervision', 'Tally & condition surveys', 'Sampling'],
  },
  {
    icon: 'gauge',
    title: 'Industrial Assets',
    text: 'Technical inspection of pressure equipment, lifting machinery and electrical installations.',
    featured: true,
    points: ['Pressure systems', 'Lifting & cranes', 'Electrical safety'],
  },
  {
    icon: 'flask',
    title: 'Laboratory & Testing',
    text: 'Mechanical, chemical and metallurgical testing with traceable, accredited results.',
    points: ['Materials testing', 'Cylinder & valve testing', 'Failure analysis'],
  },
]

export const whyPoints = [
  {
    title: 'Independent by charter',
    text: 'No manufacturing, trading or repair interests. Our only product is an unbiased finding.',
  },
  {
    title: 'Accredited methods',
    text: 'Procedures aligned to ISO/IEC 17020 and ISO/IEC 17025, with calibrated instruments throughout.',
  },
  {
    title: 'Surveyors on the ground',
    text: 'Local teams at major ports and industrial hubs, mobilised within 24 hours of instruction.',
  },
  {
    title: 'Reports that hold up',
    text: 'Photographic evidence, measurements and traceability in every certificate we issue.',
  },
]

export const testimonials = [
  {
    quote:
      'ASTACO attended a discharge operation at short notice and delivered a damage report our insurers accepted without a single query. That is rare.',
    name: 'Elena Marchetti',
    role: 'Claims Manager',
    company: 'Adriatic Marine Insurance',
  },
  {
    quote:
      'Their boiler inspection was the most thorough we have commissioned. The thickness maps alone changed our maintenance plan for the next three years.',
    name: 'Daniel Osei',
    role: 'Plant Reliability Lead',
    company: 'Northgate Energy',
  },
  {
    quote:
      'We use ASTACO for every container survey across three terminals. Consistent surveyors, consistent reporting, no surprises.',
    name: 'Marta Kowalski',
    role: 'Head of Operations',
    company: 'Baltic Freight Group',
  },
  {
    quote:
      'The laboratory turned a weld failure investigation around in nine days, with a root cause we could act on immediately.',
    name: 'Hiroshi Tanaka',
    role: 'Quality Director',
    company: 'Sakura Precision Works',
  },
  {
    quote:
      'Independent, punctual and technically credible. Their electrical thermography survey found two faults our own team had missed.',
    name: 'Sofia Almeida',
    role: 'HSE Manager',
    company: 'Iberia Industrial Park',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Instruction & scoping',
    text: 'Tell us the asset, the standard and the deadline. We confirm scope, method and a fixed fee in writing.',
  },
  {
    step: '02',
    title: 'Inspection & testing',
    text: 'A qualified surveyor attends, applies the agreed methods and records measurements and photographic evidence.',
  },
  {
    step: '03',
    title: 'Certified reporting',
    text: 'You receive a signed certificate with findings, traceability and clear recommendations — usually within days.',
  },
]

export const certifications = [
  { code: 'ISO/IEC 17020', label: 'Inspection bodies' },
  { code: 'ISO/IEC 17025', label: 'Testing laboratories' },
  { code: 'ISO 9001', label: 'Quality management' },
  { code: 'ISO 45001', label: 'Occupational safety' },
]

export const trainingCourses = [
  {
    title: 'Pressure Equipment Inspection',
    level: 'Advanced',
    duration: '5 days',
    format: 'On site · ASTACO Training Centre',
    text: 'Design, in-service examination and fitness-for-service assessment of boilers and pressure vessels.',
  },
  {
    title: 'Lifting Equipment Thorough Examination',
    level: 'Intermediate',
    duration: '3 days',
    format: 'On site · ASTACO Training Centre',
    text: 'Statutory examination of slings, hooks and lifting accessories with practical tagging exercises.',
  },
  {
    title: 'Visual & Magnetic Particle Testing',
    level: 'Level II',
    duration: '4 days',
    format: 'Blended · classroom and workshop',
    text: 'NDT fundamentals, technique selection and acceptance criteria, aligned with ISO 9712 syllabi.',
  },
  {
    title: 'Cargo Surveying & Tally',
    level: 'Foundation',
    duration: '2 days',
    format: 'Online live',
    text: 'Loading supervision, tally procedures, damage recognition and documentary evidence.',
  },
  {
    title: 'Industrial Electrical Safety',
    level: 'Intermediate',
    duration: '3 days',
    format: 'On site · client facility',
    text: 'Thermography, insulation testing and arc-flash risk assessment for industrial installations.',
  },
  {
    title: 'Inspection Report Writing',
    level: 'Foundation',
    duration: '1 day',
    format: 'Online live',
    text: 'Evidence standards, measurement recording and writing findings that survive challenge.',
  },
]

export const labCapabilities = [
  {
    icon: 'flask',
    title: 'Mechanical testing',
    text: 'Tensile, bend, impact and hardness testing on metallic materials and welded joints.',
  },
  {
    icon: 'gauge',
    title: 'Pressure testing',
    text: 'Hydrostatic and pneumatic proof testing of cylinders, valves and small pressure components.',
  },
  {
    icon: 'shield',
    title: 'Metallography',
    text: 'Microstructural examination, case-depth measurement and coating thickness assessment.',
  },
  {
    icon: 'cargo',
    title: 'Chemical analysis',
    text: 'Optical emission spectrometry and wet chemistry for alloy identification and verification.',
  },
]

export const labTests = [
  { test: 'Tensile test', standard: 'ISO 6892-1', specimen: 'Plate, bar, weld', turnaround: '3 days' },
  { test: 'Charpy impact', standard: 'ISO 148-1', specimen: 'Steel, weld HAZ', turnaround: '4 days' },
  { test: 'Hardness survey', standard: 'ISO 6507 / ASTM E18', specimen: 'Components, HAZ', turnaround: '2 days' },
  { test: 'Chemical analysis', standard: 'ASTM E415', specimen: 'Alloy verification', turnaround: '2 days' },
  { test: 'Hydrostatic proof', standard: 'ISO 18119', specimen: 'Cylinders, valves', turnaround: '5 days' },
  { test: 'Macro / micro exam', standard: 'ASTM E3 / E407', specimen: 'Weld sections', turnaround: '5 days' },
  { test: 'Coating thickness', standard: 'ISO 2808', specimen: 'Painted structures', turnaround: '1 day' },
  { test: 'Failure analysis', standard: 'Project scope', specimen: 'Failed components', turnaround: '10 days' },
]

export const certificateGroups = [
  {
    title: 'Inspection & certification',
    items: [
      'Certificate of Inspection (COI)',
      'Certificate of Conformity (CoC)',
      'Condition & damage survey report',
      'Fitness-for-service assessment',
    ],
  },
  {
    title: 'Testing & analysis',
    items: [
      'Accredited test certificate',
      'Material verification certificate',
      'Non-destructive examination report',
      'Failure analysis report',
    ],
  },
  {
    title: 'Compliance & audit',
    items: [
      'Statutory examination certificate',
      'Fire safety compliance report',
      'Electrical thermographic survey',
      'HSE audit statement',
    ],
  },
]

export const offices = [
  {
    city: 'Rotterdam',
    role: 'Head office · Port operations',
    address: 'Waalhaven Oostzijde 81, 3087 BM Rotterdam',
    phone: '+31 10 808 4420',
  },
  {
    city: 'Hamburg',
    role: 'North Europe inspection hub',
    address: 'Am Sandtorkai 48, 20457 Hamburg',
    phone: '+49 40 8090 2210',
  },
  {
    city: 'Istanbul',
    role: 'Regional laboratory & training',
    address: 'Tuzla Organize Sanayi Bölgesi, 34956 Istanbul',
    phone: '+90 216 593 7712',
  },
]

export const contactDetails = {
  phone: '+31 10 808 4420',
  phoneHref: 'tel:+31108084420',
  email: 'inspection@astaco.com',
  hours: 'Monday–Friday, 08:00–18:00 CET · 24/7 emergency attendance',
}
