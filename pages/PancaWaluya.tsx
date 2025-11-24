import React from 'react';
import { Activity, Users, ShieldCheck, BookOpen, Zap } from 'lucide-react';
import { CompetencyType } from '../types';

const details = {
  [CompetencyType.CAGEUR]: {
    title: "Cageur",
    subtitle: "Sehat Fisik & Mental",
    desc: "Cageur mencerminkan kondisi sehat secara jasmani dan rohani. Siswa diharapkan memiliki fisik yang kuat, pola hidup sehat, serta mental spiritual yang tangguh untuk menghadapi tantangan kehidupan.",
    icon: Activity,
    color: "text-green-500",
    bg: "bg-green-50",
    border: "border-green-200"
  },
  [CompetencyType.BAGEUR]: {
    title: "Bageur",
    subtitle: "Baik Hati & Sosial",
    desc: "Bageur berarti memiliki budi pekerti luhur, sopan santun, dan kepedulian sosial yang tinggi. Siswa diharapkan mampu berkolaborasi, berempati, dan menjadi teladan di lingkungannya.",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-50",
    border: "border-blue-200"
  },
  [CompetencyType.BENER]: {
    title: "Bener",
    subtitle: "Jujur & Disiplin",
    desc: "Bener menekankan pada integritas, kejujuran, dan kedisiplinan. Siswa diajarkan untuk selalu bertindak sesuai aturan, bertanggung jawab, dan memegang teguh kebenaran dalam setiap tindakan.",
    icon: ShieldCheck,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200"
  },
  [CompetencyType.PINTER]: {
    title: "Pinter",
    subtitle: "Cerdas & Berilmu",
    desc: "Pinter berfokus pada kecerdasan akademik, wawasan luas, dan kemampuan berpikir kritis. Siswa didorong untuk terus belajar, berinovasi, dan menguasai kompetensi keahliannya agar siap bersaing.",
    icon: BookOpen,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
    border: "border-yellow-200"
  },
  [CompetencyType.SINGER]: {
    title: "Singer",
    subtitle: "Terampil & Cekatan",
    desc: "Singer menggambarkan kemampuan bekerja secara cekatan, terampil, dan responsif. Siswa diharapkan memiliki etos kerja tinggi, inisiatif, dan kemampuan menyelesaikan masalah dengan solusi praktis.",
    icon: Zap,
    color: "text-purple-500",
    bg: "bg-purple-50",
    border: "border-purple-200"
  }
};

const PancaWaluya: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Filosofi Panca Waluya</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Fondasi pendidikan karakter SMK Datla Waluya yang membentuk siswa menjadi insan paripurna melalui 5 nilai utama budaya Sunda.
          </p>
        </div>

        <div className="space-y-8">
          {Object.values(details).map((item, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl ${item.bg} border ${item.border} hover:shadow-md transition-shadow`}>
              <div className={`p-6 rounded-full bg-white shadow-sm shrink-0`}>
                <item.icon className={`h-12 w-12 ${item.color}`} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-900 mb-1">{item.title}</h2>
                <h3 className={`text-lg font-semibold mb-3 ${item.color}`}>{item.subtitle}</h3>
                <p className="text-slate-700 leading-relaxed text-lg">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PancaWaluya;
