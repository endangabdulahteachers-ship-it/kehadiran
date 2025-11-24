import React, { useState, useMemo, useEffect } from 'react';
import { Users, Plus, FileText, Search, BarChart2, TrendingUp, Calendar, Sparkles, X, CheckCircle, AlertCircle } from 'lucide-react';
import { MOCK_STUDENTS, PANCA_WALUYA_DESC } from '../constants';
import { Student, CompetencyType, CompetencyScore } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { generateStudentReport } from '../services/geminiService';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'assess'>('students');
  
  // Initialize students from localStorage if available
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const saved = localStorage.getItem('datla_students');
      return saved ? JSON.parse(saved) : MOCK_STUDENTS;
    } catch (e) {
      console.error("Failed to load students from local storage", e);
      return MOCK_STUDENTS;
    }
  });

  // Save to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem('datla_students', JSON.stringify(students));
  }, [students]);

  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // State for Student Detail Tab
  const [detailTab, setDetailTab] = useState<'profile' | 'history'>('profile');

  // Reset detail tab when student changes
  useEffect(() => {
    setDetailTab('profile');
  }, [selectedStudentId]);
  
  // State for Assessment Form
  const [assessForm, setAssessForm] = useState<{
    studentId: string;
    type: CompetencyType;
    score: number;
    notes: string;
  }>({ studentId: '', type: CompetencyType.CAGEUR, score: 75, notes: '' });

  // AI Generation State
  const [aiReport, setAiReport] = useState<string>("");
  const [generatingReport, setGeneratingReport] = useState(false);

  const selectedStudent = useMemo(() => students.find(s => s.id === selectedStudentId), [students, selectedStudentId]);

  const handleGenerateReport = async () => {
    if (!selectedStudent) return;
    setGeneratingReport(true);
    setAiReport("");
    const report = await generateStudentReport(selectedStudent);
    setAiReport(report);
    setGeneratingReport(false);
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const sClass = (form.elements.namedItem('class') as HTMLInputElement).value;
    const parentPhone = (form.elements.namedItem('parentPhone') as HTMLInputElement).value;
    
    // Generate a unique ID based on timestamp
    const newId = `S${Date.now().toString().slice(-6)}`;
    const today = new Date().toISOString().split('T')[0];
    
    const newStudent: Student = {
      id: newId,
      name,
      class: sClass,
      parentPhone: parentPhone || '-',
      attendanceRate: 100,
      scores: Object.values(CompetencyType).map(t => ({ type: t, score: 75, notes: 'Belum ada penilaian' })),
      history: [{ date: today, description: "Siswa baru ditambahkan", type: 'positive' }]
    };
    
    setStudents(prev => [...prev, newStudent]);
    setShowAddModal(false);
    form.reset();
  };

  const handleAssessmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assessForm.studentId) return;

    const updatedStudents = students.map(s => {
      if (s.id === assessForm.studentId) {
        const newScores = s.scores.map(sc => {
          if (sc.type === assessForm.type) {
            return { ...sc, score: assessForm.score, notes: assessForm.notes };
          }
          return sc;
        });
        return { ...s, scores: newScores };
      }
      return s;
    });

    setStudents(updatedStudents);
    alert("Penilaian berhasil disimpan!");
    setAssessForm({ ...assessForm, notes: '' });
  };

  // Chart Data Preparation
  const radarData = selectedStudent 
    ? selectedStudent.scores.map(s => ({ subject: s.type, A: s.score, fullMark: 100 }))
    : [];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard Guru</h1>
            <p className="text-slate-500">Kelola data siswa, penilaian karakter, dan kedisiplinan.</p>
          </div>
          <div className="flex gap-2 bg-white p-1 rounded-lg shadow-sm border border-gray-200">
            <button onClick={() => setActiveTab('overview')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Ringkasan</button>
            <button onClick={() => setActiveTab('students')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'students' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Data Siswa</button>
            <button onClick={() => setActiveTab('assess')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'assess' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Penilaian</button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="flex items-center justify-between">
                 <div>
                   <p className="text-sm text-gray-500 mb-1">Total Siswa</p>
                   <h3 className="text-3xl font-bold text-slate-900">{students.length}</h3>
                 </div>
                 <div className="p-3 bg-teal-100 rounded-full text-teal-600">
                   <Users className="h-6 w-6" />
                 </div>
               </div>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="flex items-center justify-between">
                 <div>
                   <p className="text-sm text-gray-500 mb-1">Rata-rata Kehadiran</p>
                   <h3 className="text-3xl font-bold text-slate-900">
                     {Math.round(students.reduce((acc, s) => acc + s.attendanceRate, 0) / students.length)}%
                   </h3>
                 </div>
                 <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                   <Calendar className="h-6 w-6" />
                 </div>
               </div>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="flex items-center justify-between">
                 <div>
                   <p className="text-sm text-gray-500 mb-1">Karakter Unggulan</p>
                   <h3 className="text-2xl font-bold text-slate-900">Cageur</h3>
                 </div>
                 <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                   <TrendingUp className="h-6 w-6" />
                 </div>
               </div>
             </div>

             {/* Recent Activity Placeholder */}
             <div className="md:col-span-3 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4">Aktivitas Terbaru</h3>
                <div className="space-y-3">
                  {students.flatMap(s => s.history.map(h => ({...h, studentName: s.name}))).slice(0, 5).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition-all">
                      <div className={`w-2 h-2 rounded-full ${item.type === 'positive' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <div>
                         <p className="font-medium text-sm text-slate-800">{item.studentName}</p>
                         <p className="text-xs text-slate-500">{item.description}</p>
                      </div>
                      <div className="ml-auto text-xs text-gray-400">{item.date}</div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="space-y-6">
            {/* Total Siswa Summary Card */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full md:max-w-xs">
               <div className="flex items-center justify-between">
                 <div>
                   <p className="text-sm text-gray-500 mb-1">Total Siswa</p>
                   <h3 className="text-3xl font-bold text-slate-900">{students.length}</h3>
                 </div>
                 <div className="p-3 bg-teal-100 rounded-full text-teal-600">
                   <Users className="h-6 w-6" />
                 </div>
               </div>
             </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Student List */}
              <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[600px]">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-slate-50">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-800">Daftar Siswa</h3>
                    <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">{students.length}</span>
                  </div>
                  <button 
                    onClick={() => setShowAddModal(true)} 
                    className="flex items-center gap-2 px-3 py-2 bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors text-sm font-medium shadow-sm"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Tambah Siswa</span>
                  </button>
                </div>
                <div className="overflow-y-auto flex-1 p-2">
                  {students.map(student => (
                    <div 
                      key={student.id}
                      onClick={() => setSelectedStudentId(student.id)}
                      className={`p-3 rounded-lg cursor-pointer mb-2 transition-colors ${selectedStudentId === student.id ? 'bg-teal-50 border-teal-200 border' : 'hover:bg-gray-50 border border-transparent'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-slate-800">{student.name}</p>
                          <p className="text-xs text-slate-500">{student.class}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${student.attendanceRate > 90 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {student.attendanceRate}% Kehadiran
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Detail View */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-[600px] overflow-y-auto">
                {selectedStudent ? (
                  <div>
                    {/* Header Details */}
                    <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">{selectedStudent.name}</h2>
                        <p className="text-slate-500">{selectedStudent.class} • ID: {selectedStudent.id}</p>
                        <p className="text-slate-500 text-sm mt-1">Orang Tua: {selectedStudent.parentPhone}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-teal-600">{selectedStudent.attendanceRate}%</div>
                        <div className="text-xs text-slate-400 uppercase tracking-wide">Absensi WhatsApp</div>
                      </div>
                    </div>

                    {/* Sub-Tabs */}
                    <div className="flex border-b border-gray-200 mb-6">
                      <button 
                        onClick={() => setDetailTab('profile')}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${detailTab === 'profile' ? 'border-teal-500 text-teal-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                      >
                        Profil & Kompetensi
                      </button>
                      <button 
                        onClick={() => setDetailTab('history')}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${detailTab === 'history' ? 'border-teal-500 text-teal-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                      >
                        Riwayat Catatan
                      </button>
                    </div>

                    {/* Profile & Competency Tab */}
                    {detailTab === 'profile' && (
                      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="h-64">
                            <h4 className="font-bold text-sm text-slate-500 mb-4 uppercase tracking-wide">Grafik Panca Waluya</h4>
                            <ResponsiveContainer width="100%" height="100%">
                              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                                <Radar name="Siswa" dataKey="A" stroke="#0d9488" fill="#14b8a6" fillOpacity={0.5} />
                                <Tooltip />
                              </RadarChart>
                            </ResponsiveContainer>
                          </div>
                          
                          <div>
                            <h4 className="font-bold text-sm text-slate-500 mb-4 uppercase tracking-wide">Detail Kompetensi</h4>
                            <div className="space-y-3">
                              {selectedStudent.scores.map((s, i) => (
                                <div key={i} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                  <div className="flex justify-between items-center mb-1">
                                    <span className="font-semibold text-sm">{s.type}</span>
                                    <span className={`text-sm font-bold ${s.score >= 80 ? 'text-green-600' : s.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>{s.score}</span>
                                  </div>
                                  <p className="text-xs text-gray-500 italic">"{s.notes}"</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* AI Insight Section */}
                        <div className="mt-8 bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                          <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="h-5 w-5 text-indigo-600" />
                            <h3 className="font-bold text-indigo-900">Analisis AI & Rekomendasi</h3>
                          </div>
                          
                          {!aiReport ? (
                            <div className="text-center py-4">
                              <p className="text-sm text-indigo-700 mb-3">Dapatkan analisis personal untuk siswa ini menggunakan Gemini AI.</p>
                              <button 
                                onClick={handleGenerateReport}
                                disabled={generatingReport}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700 transition-colors disabled:opacity-50"
                              >
                                {generatingReport ? "Menganalisis..." : "Generate Laporan"}
                              </button>
                            </div>
                          ) : (
                            <div>
                              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{aiReport}</p>
                              <button 
                                onClick={() => setAiReport("")}
                                className="mt-4 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                              >
                                Reset Laporan
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* History Tab */}
                    {detailTab === 'history' && (
                      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {selectedStudent.history.length === 0 ? (
                          <div className="text-center py-12 text-gray-400">
                            <FileText className="h-12 w-12 mx-auto mb-2 opacity-30" />
                            <p>Belum ada riwayat kejadian untuk siswa ini.</p>
                          </div>
                        ) : (
                          selectedStudent.history.map((item, idx) => (
                            <div key={idx} className={`p-4 rounded-lg border-l-4 shadow-sm bg-white ${item.type === 'positive' ? 'border-green-500' : 'border-red-500'}`}>
                              <div className="flex justify-between items-start">
                                <div className="flex gap-3">
                                  <div className="mt-1">
                                     {item.type === 'positive' ? (
                                       <CheckCircle className="h-5 w-5 text-green-500" />
                                     ) : (
                                       <AlertCircle className="h-5 w-5 text-red-500" />
                                     )}
                                  </div>
                                  <div>
                                    <p className="font-medium text-slate-800">{item.description}</p>
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full mt-2 inline-block ${item.type === 'positive' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                      {item.type === 'positive' ? 'Positif / Prestasi' : 'Negatif / Pelanggaran'}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                                  <Calendar className="h-3 w-3 mr-1" />
                                  {item.date}
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <Search className="h-12 w-12 mb-2 opacity-50" />
                    <p>Pilih siswa untuk melihat detail</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assess' && (
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
             <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
               <FileText className="h-6 w-6 text-teal-500" /> Input Penilaian
             </h2>
             
             <form onSubmit={handleAssessmentSubmit} className="space-y-6">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Siswa</label>
                 <select 
                   className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                   value={assessForm.studentId}
                   onChange={(e) => setAssessForm({...assessForm, studentId: e.target.value})}
                   required
                 >
                   <option value="">Pilih Siswa...</option>
                   {students.map(s => <option key={s.id} value={s.id}>{s.name} - {s.class}</option>)}
                 </select>
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Kompetensi</label>
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                   {Object.values(CompetencyType).map((type) => (
                     <button
                       type="button"
                       key={type}
                       onClick={() => setAssessForm({...assessForm, type})}
                       className={`px-3 py-2 rounded-md text-sm border ${assessForm.type === type ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
                     >
                       {type}
                     </button>
                   ))}
                 </div>
                 <p className="mt-2 text-xs text-slate-500">{PANCA_WALUYA_DESC[assessForm.type]}</p>
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nilai (0-100)</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={assessForm.score}
                    onChange={(e) => setAssessForm({...assessForm, score: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="mt-1 text-right font-bold text-teal-600">{assessForm.score}</div>
               </div>

               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Catatan Observasi</label>
                  <textarea 
                    rows={3}
                    value={assessForm.notes}
                    onChange={(e) => setAssessForm({...assessForm, notes: e.target.value})}
                    placeholder="Contoh: Menunjukkan peningkatan disiplin saat upacara..."
                    className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:border-teal-500 ring-0"
                    required
                  ></textarea>
               </div>

               <button type="submit" className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-bold shadow-lg transition-colors">
                 Simpan Penilaian
               </button>
             </form>
          </div>
        )}

      </div>

      {/* Simple Modal for Add Student */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">Tambah Siswa Baru</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddStudent} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input 
                  name="name" 
                  placeholder="Nama Siswa" 
                  required 
                  className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
                <input 
                  name="class" 
                  placeholder="Contoh: X-RPL" 
                  required 
                  className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">No. WhatsApp Orang Tua</label>
                <input 
                  name="parentPhone" 
                  placeholder="+62..." 
                  type="tel"
                  required 
                  className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all" 
                />
                <p className="text-xs text-slate-500 mt-1">Wajib untuk validasi kehadiran.</p>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)} 
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 font-medium shadow-md transition-colors"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;