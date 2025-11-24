import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Users, ShieldCheck, BookOpen, Zap, ArrowRight } from 'lucide-react';
import { PANCA_WALUYA_DESC } from '../constants';
import { CompetencyType } from '../types';

const features = [
  { icon: Activity, title: CompetencyType.CAGEUR, desc: PANCA_WALUYA_DESC[CompetencyType.CAGEUR], color: "text-green-500" },
  { icon: Users, title: CompetencyType.BAGEUR, desc: PANCA_WALUYA_DESC[CompetencyType.BAGEUR], color: "text-blue-500" },
  { icon: ShieldCheck, title: CompetencyType.BENER, desc: PANCA_WALUYA_DESC[CompetencyType.BENER], color: "text-red-500" },
  { icon: BookOpen, title: CompetencyType.PINTER, desc: PANCA_WALUYA_DESC[CompetencyType.PINTER], color: "text-yellow-500" },
  { icon: Zap, title: CompetencyType.SINGER, desc: PANCA_WALUYA_DESC[CompetencyType.SINGER], color: "text-purple-500" },
];

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Mewujudkan Generasi <span className="text-teal-400">Panca Waluya</span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 max-w-3xl mx-auto">
            Sistem Informasi Manajemen Kedisiplinan dan Karakter Siswa SMK Datla Waluya. 
            Membangun insan yang Cageur, Bageur, Bener, Pinter, dan Singer.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link to="/profile" className="px-8 py-3 border border-transparent text-base font-medium rounded-full text-slate-900 bg-teal-400 hover:bg-teal-300 md:py-4 md:text-lg md:px-10 shadow-lg hover:shadow-teal-400/20 transition-all">
              Profil Sekolah
            </Link>
            <Link to="/admin" className="px-8 py-3 border border-teal-400 text-base font-medium rounded-full text-teal-400 bg-transparent hover:bg-slate-800 md:py-4 md:text-lg md:px-10 transition-all">
              Login Guru
            </Link>
          </div>
        </div>
      </div>

      {/* Panca Waluya Cards */}
      <div className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">5 Pilar Karakter Utama</h2>
            <p className="mt-4 text-slate-600">Landasan pembentukan karakter siswa SMK Datla Waluya</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-6 hover:-translate-y-1 transition-transform duration-300 border-t-4 border-transparent hover:border-teal-400 group">
                <div className={`p-3 rounded-lg bg-slate-50 inline-block mb-4 group-hover:bg-slate-100`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Highlight: WhatsApp Attendance */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
             <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-6">Sistem Validasi Kehadiran Terintegrasi</h2>
               <p className="text-lg text-slate-600 mb-6">
                 Kami menggunakan sistem validasi kehadiran berbasis WhatsApp untuk memastikan keamanan dan kedisiplinan siswa.
               </p>
               <ul className="space-y-4">
                 {[
                   "Notifikasi Real-time ke Orang Tua",
                   "Validasi kehadiran otomatis",
                   "Rekapitulasi bulanan transparan",
                   "Terintegrasi dengan nilai 'Bener'"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center text-slate-700">
                     <div className="h-2 w-2 bg-teal-500 rounded-full mr-3"></div>
                     {item}
                   </li>
                 ))}
               </ul>
               <div className="mt-8">
                  <Link to="/profile" className="text-teal-600 font-semibold hover:text-teal-700 flex items-center">
                    Pelajari lebih lanjut <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
               </div>
             </div>
             <div className="mt-10 lg:mt-0 relative">
                <div className="absolute -inset-4 bg-teal-100 rounded-xl transform rotate-2"></div>
                <img 
                  src="https://picsum.photos/600/400" 
                  alt="Attendance System" 
                  className="relative rounded-xl shadow-lg w-full"
                />
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Home;