import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const SchoolProfile: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Profil Sekolah</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Mengenal lebih dekat visi dan misi SMK Datla Waluya dalam mencetak lulusan berkompetensi global.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-3 bg-teal-100 rounded-lg text-teal-600">
                 <Eye className="h-8 w-8" />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Visi</h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-lg">
              "Terwujudnya lulusan yang berakhlak mulia, kompeten, dan berdaya saing global dengan berlandaskan nilai-nilai Panca Waluya."
            </p>
          </div>

           <div className="bg-white p-8 rounded-2xl shadow-md">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                 <Target className="h-8 w-8" />
               </div>
               <h2 className="text-2xl font-bold text-slate-900">Misi</h2>
            </div>
            <ul className="space-y-4 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-500 mt-1">1.</span>
                <span>Menyelenggarakan pendidikan yang mengintegrasikan nilai-nilai agama dan budaya lokal.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-500 mt-1">2.</span>
                <span>Mengembangkan potensi peserta didik melalui pendekatan Panca Waluya.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-blue-500 mt-1">3.</span>
                <span>Meningkatkan kompetensi keahlian sesuai kebutuhan industri 4.0.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 8 Graduate Competencies */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12">
           <div className="text-center mb-10">
              <Heart className="h-12 w-12 text-teal-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold">8 Kompetensi Lulusan</h2>
              <p className="text-slate-400 mt-2">Standar kualitas lulusan kami</p>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               "Berakhlak Mulia", 
               "Sehat Jasmani Rohani", 
               "Berilmu Pengetahuan", 
               "Terampil & Mandiri",
               "Kreatif & Inovatif",
               "Demokratis & Bertanggung Jawab",
               "Cinta Tanah Air",
               "Berwawasan Lingkungan"
             ].map((comp, idx) => (
               <div key={idx} className="bg-slate-800 p-4 rounded-xl border border-slate-700 hover:border-teal-500 transition-colors text-center">
                 <p className="font-semibold text-lg">{comp}</p>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default SchoolProfile;