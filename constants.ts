import { Student, CompetencyType } from './types';

export const SCHOOL_NAME = "SMK Datla Waluya";

export const PANCA_WALUYA_DESC = {
  [CompetencyType.CAGEUR]: "Membentuk kesemaptaan fisik yang lebih baik dan penguatan mental spiritual.",
  [CompetencyType.BAGEUR]: "Menumbuhkan sikap percaya diri, kolaborasi, dan kepemimpinan.",
  [CompetencyType.BENER]: "Menumbuhkan disiplin, integritas, dan konsistensi.",
  [CompetencyType.PINTER]: "Meningkatkan pemahaman hidup tertib, norma, dan etika.",
  [CompetencyType.SINGER]: "Meningkatkan kecekatan dan kemampuan responsif sosial.",
};

export const MOCK_STUDENTS: Student[] = [
  {
    id: "S001",
    name: "Ahmad Rizki",
    class: "X-RPL",
    parentPhone: "+6281234567890",
    attendanceRate: 95,
    scores: [
      { type: CompetencyType.CAGEUR, score: 85, notes: "Fisik prima, rajin ibadah" },
      { type: CompetencyType.BAGEUR, score: 78, notes: "Perlu lebih aktif di tim" },
      { type: CompetencyType.BENER, score: 90, notes: "Sangat disiplin" },
      { type: CompetencyType.PINTER, score: 88, notes: "Akademik baik" },
      { type: CompetencyType.SINGER, score: 75, notes: "Cukup responsif" },
    ],
    history: [
      { date: "2023-10-01", description: "Datang tepat waktu selama sebulan", type: 'positive' },
      { date: "2023-10-05", description: "Lupa membawa topi upacara", type: 'negative' },
    ]
  },
  {
    id: "S002",
    name: "Siti Aminah",
    class: "X-TKJ",
    parentPhone: "+6281987654321",
    attendanceRate: 98,
    scores: [
      { type: CompetencyType.CAGEUR, score: 90, notes: "Sehat jasmani rohani" },
      { type: CompetencyType.BAGEUR, score: 92, notes: "Pemimpin kelas yang baik" },
      { type: CompetencyType.BENER, score: 95, notes: "Teladan integritas" },
      { type: CompetencyType.PINTER, score: 90, notes: "Cerdas dan beretika" },
      { type: CompetencyType.SINGER, score: 88, notes: "Sangat cekatan membantu guru" },
    ],
    history: [
      { date: "2023-10-02", description: "Juara kelas", type: 'positive' },
    ]
  },
   {
    id: "S003",
    name: "Budi Santoso",
    class: "XI-MM",
    parentPhone: "+6281299887766",
    attendanceRate: 80,
    scores: [
      { type: CompetencyType.CAGEUR, score: 70, notes: "Sering sakit ringan" },
      { type: CompetencyType.BAGEUR, score: 65, notes: "Kurang percaya diri" },
      { type: CompetencyType.BENER, score: 60, notes: "Sering terlambat" },
      { type: CompetencyType.PINTER, score: 75, notes: "Pemahaman cukup" },
      { type: CompetencyType.SINGER, score: 70, notes: "Kurang inisiatif" },
    ],
    history: [
      { date: "2023-10-10", description: "Terlambat masuk sekolah", type: 'negative' },
    ]
  }
];