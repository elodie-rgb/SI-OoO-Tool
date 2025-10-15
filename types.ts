
export interface OooEntry {
  id: string;
  name: string;
  absenceType: string;
  startDate: string;
  endDate: string;
}

export type OooEntryData = Omit<OooEntry, 'id'>;
