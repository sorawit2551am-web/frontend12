import React from 'react'
import Image from 'next/image'

export default function LoginModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl border border-sky-100">
        
        {/* ปุ่มปิด (X) */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-slate-600 transition-colors"
        >
          ✕
        </button>

        {/* 🛠️ เปลี่ยนจากตัวอักษร S เป็นรูปภาพโลโก้สายฟ้า */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-600 p-2 shadow-lg shadow-sky-200">
          <Image
            src="/logo.png"
            alt="POWER CORE PC Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
          />
        </div>

        {/* หัวข้อ */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">ยินดีต้อนรับกลับมา</h2>
          <p className="text-sm text-slate-500 mt-1">กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบบัญชีของคุณ</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          {/* ช่องกรอกอีเมล */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">อีเมล</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
            />
          </div>

          {/* ช่องกรอกรหัสผ่าน */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-600">รหัสผ่าน</label>
              <a href="#" className="text-xs font-medium text-sky-600 hover:text-sky-700">
                ลืมรหัสผ่าน?
              </a>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
            />
          </div>

          {/* ปุ่มเข้าสู่ระบบ */}
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-200 transition-all hover:from-sky-600 hover:to-blue-700 hover:shadow-lg"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        {/* ลิงก์สมัครสมาชิก */}
        <div className="mt-6 text-center text-xs text-slate-500">
          ยังไม่มีบัญชีใช่ไหม?{' '}
          <a href="#" className="font-semibold text-sky-600 hover:text-sky-700">
            สมัครสมาชิกเลย
          </a>
        </div>

      </div>
    </div>
  )
}