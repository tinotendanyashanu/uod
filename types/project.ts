export type Project = {
  id: string;
  title: string;
  status: 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED';
  budget?: number;
  startDate?: string;
  endDate?: string;
};
