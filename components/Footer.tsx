import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">SMK Datla Waluya</h3>
            <p className="text-sm">
              Mewujudkan generasi unggul berkarakter Panca Waluya: Cageur, Bageur, Bener, Pinter, Singer.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Kontak</h3>
            <p className="text-sm">Jl. Pendidikan No. 123</p>
            <p className="text-sm">info@datla.sch.id</p>
            <p className="text-sm">(021) 555-0123</p>
          </div>
          <div>
             <h3 className="text-white text-lg font-bold mb-4">Sistem</h3>
             <p className="text-sm">Validasi Kehadiran WhatsApp</p>
             <p className="text-sm">Dashboard Karakter Siswa</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs">
          &copy; {new Date().getFullYear()} SMK Datla Waluya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;