export type Quadrant = 'do_first' | 'schedule' | 'delegate' | 'dont_do';

export interface Task {
  id: string;
  content: string;
  quadrant: Quadrant;
  isCompleted: boolean;
  createdAt: number;
  order: number;
}
