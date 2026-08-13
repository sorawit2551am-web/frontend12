import React from 'react'
import Image from 'next/image';

export default function About() {
  return (
<section className="bg-sky-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* หัวข้อ Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">สินค้าแนะนำ</h2>
          <p className="mt-2 text-gray-600">เลือกชมสินค้าที่น่าสนใจของเราในเดือนนี้</p>
        </div>

        {/* ตะแกรง Grid แบบ 3 คอลัมน์ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* ==================== การ์ดใบที่ 1 ==================== */}
          <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
            <div className="relative w-full h-48 bg-gray-100">
              <Image
                src="/speed1.jpg"
                alt="เคส CORSAIR FRAME 4500X RS-R ARGB Panoramic Glass Mid-Tower"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                เคส CORSAIR FRAME 4500X RS-R ARGB Panoramic Glass Mid-Towerg
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                สไตค์ขาวเนียน สว่างตา สำหรับสายคลีน
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">฿4,680.00</span>
                <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
                  เพิ่มลงตะกร้า
                </button>
              </div>
            </div>
          </div>

          {/* ==================== การ์ดใบที่ 2 ==================== */}
          <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
            <div className="relative w-full h-48 bg-gray-100">
              <Image
                src="/speed2.jpg"
                alt="เมาส์ Logitech G102"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                เมาส์ Logitech G102
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                ใช้เวลาในเกมให้คุ้มค่าที่สุดด้วยเมาส์เกมมิ่ง G102 ที่มีเทคโนโลยี LIGHTSYNC เซ็นเซอร์เกรดเกมมิ่งและดีไซน์คลาสสิก 6 ปุ่ม เติมไฟให้กับเกมแล้วต้อสู่ด้วย G102
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">฿560.00</span>
                <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
                  เพิ่มลงตะกร้า
                </button>
              </div>
            </div>
          </div>

          {/* ==================== การ์ดใบที่ 3 ==================== */}
          <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
            <div className="relative w-full h-48 bg-gray-100">
              <Image
                src="/speed3.jpg"
                alt="การ์ดจอ MSI GeForce RTX 5070 12G SHADOW 2X OC 12GB GDDR7"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                การ์ดจอ MSI GeForce RTX 5070 12G SHADOW 2X OC 12GB GDDR7
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                ตณสามารถบรรจุประสิทธิภาพสูงไว้ในขนาดที่เล็กกว่าด้วยการ์ด GeForce Enthusiast SFF-Ready มองหาเคสที่เข้ากันได้กับการ์ด GeForce Enthusiast SFF-Ready เพื่อให้พอดีและปรับแต่งพีซีของคุณให้มีประสิทธิภาพยิ่งขึ้น
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">฿31,500.00</span>
                <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
                  เพิ่มลงตะกร้า
                </button>
              </div>  
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}