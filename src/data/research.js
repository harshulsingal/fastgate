export const concepts = [
  { key: 'receipt', name: 'Data receipt', description: 'Show what was used after a face scan.' },
  { key: 'equalLane', name: 'Equal lane', description: 'Make the manual option just as visible.' },
  { key: 'script', name: 'Ask, explain, confirm', description: 'Give staff a simple consent script.' },
  { key: 'unbundled', name: 'Separate choices', description: 'Let travellers choose each use of data.' },
];

export const defaultConcepts = Object.fromEntries(concepts.map(({ key }) => [key, false]));

export const passenger = {
  name: 'Aarav Mehta',
  initials: 'AM',
  flight: 'FG 204',
  from: 'New Delhi',
  to: 'Mumbai',
  airport: 'Indira Gandhi International Airport',
  gate: 'B12',
  time: '10:45 AM',
  date: '24 October',
};
