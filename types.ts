export enum CompetencyType {
  CAGEUR = 'Cageur', // Fisik & Spiritual
  BAGEUR = 'Bageur', // Sosial & Percaya Diri
  BENER = 'Bener',   // Disiplin & Integritas
  PINTER = 'Pinter', // Akademik & Etika
  SINGER = 'Singer'  // Responsif & Cekatan
}

export interface CompetencyScore {
  type: CompetencyType;
  score: number; // 0-100
  notes: string;
}

export interface Student {
  id: string;
  name: string;
  class: string;
  parentPhone: string;
  attendanceRate: number; // Derived from the WhatsApp system context
  scores: CompetencyScore[];
  history: { date: string; description: string; type: 'positive' | 'negative' }[];
}

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'teacher' | 'public';
}

export interface ChartDataPoint {
  subject: string;
  A: number;
  fullMark: number;
}