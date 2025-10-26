"use client"

import { BookOpen, Download } from "lucide-react"

const materials = [
  {
    id: 1,
    title: "Pengantar Sistem Informasi",
    code: "ISYS4101",
    author: "Dr. Budi Santoso",
    pages: 256,
    category: "Sistem Informasi",
  },
  {
    id: 2,
    title: "Basis Data Relasional",
    code: "ISYS4201",
    author: "Prof. Siti Nurhaliza",
    pages: 312,
    category: "Basis Data",
  },
  {
    id: 3,
    title: "Pemrograman Web Lanjut",
    code: "ISYS4301",
    author: "Dr. Ahmad Wijaya",
    pages: 428,
    category: "Pemrograman",
  },
  {
    id: 4,
    title: "Keamanan Informasi",
    code: "ISYS4401",
    author: "Dr. Rina Suryani",
    pages: 289,
    category: "Keamanan",
  },
  {
    id: 5,
    title: "Analisis dan Desain Sistem",
    code: "ISYS4501",
    author: "Prof. Hendra Kusuma",
    pages: 367,
    category: "Analisis Sistem",
  },
  {
    id: 6,
    title: "Jaringan Komputer",
    code: "ISYS4601",
    author: "Dr. Yusuf Rahman",
    pages: 298,
    category: "Jaringan",
  },
]

export default function MaterialsTab() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Bahan Ajar</h2>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map((material) => (
          <div
            key={material.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white">
              <div className="flex items-start justify-between mb-4">
                <BookOpen size={32} />
                <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
                  {material.category}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">{material.title}</h3>
              <p className="text-blue-100 text-sm">{material.code}</p>
            </div>

            <div className="p-6">
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-slate-600 text-sm">Penulis</p>
                  <p className="text-slate-900 font-medium">{material.author}</p>
                </div>
                <div>
                  <p className="text-slate-600 text-sm">Jumlah Halaman</p>
                  <p className="text-slate-900 font-medium">{material.pages} halaman</p>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                <Download size={18} />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
