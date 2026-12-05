export type Plant = {
  id: string;
  name: string;
  room: string;
  nextWater: string;
  status: 'ok' | 'soon' | 'overdue';
};

export const initialPlants: Plant[] = [
  { id: 'p1', name: 'Monstera', room: 'Living room', nextWater: 'Today', status: 'overdue' },
  { id: 'p2', name: 'Fiddle leaf fig', room: 'Living room', nextWater: 'Tomorrow', status: 'soon' },
  { id: 'p3', name: 'Snake plant', room: 'Bedroom', nextWater: 'In 9 days', status: 'ok' },
  { id: 'p4', name: 'Pothos', room: 'Kitchen', nextWater: 'In 3 days', status: 'ok' },
  { id: 'p5', name: 'Calathea', room: 'Bathroom', nextWater: 'Today', status: 'overdue' },
];
