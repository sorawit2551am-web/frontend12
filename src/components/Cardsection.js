import Image from 'next/image';

export default function Cardsection() {
  return (
    <section className="py-12 bg-sky-50">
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
                src="/product1.jpg"
                alt="คีย์บอร์ด Razer Gaming Blackwidow V4 Prog"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                คีย์บอร์ด Razer Gaming Blackwidow V4 Pro
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                สามารถเลือกได้ตามต้องการกันเลย ในส่วนของคีย์แคปนั้นก็ใช้งานแบบ Doubleshot ABS ที่ทำให้ตัวอักษรนั้นทนทาน อยู่ทนและสวยงาม 
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">฿6,990.00</span>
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
                src="/product2.jpg"
                alt="หูฟัง HyperX Cloud Flight 2 Wireless สีขาว"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                หูฟัง HyperX Cloud Flight 2 Wireless สีขาว
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                หูฟัง HyperX Cloud Flight 2 Wireless สีขาว
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">฿4,490.00</span>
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
                src="/product3.jpg"
                alt="AMD Ryzen 9 9900X3D 4.4GHz 12C/24T AM5 100-100001368WOF"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
               AMD Ryzen 9 9900X3D 4.4GHz 12C/24T AM5 100-100001368WOF
              </h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
               ประสิทธิภาพที่เหนือระดับสำหรับทุกการใช้งาน
พร้อมที่จะยกระดับประสิทธิภาพการทำงานของคุณไปอีกขั้น ด้วย AMD Ryzen 9 9900X3D ซีพียูที่มาพร้อมกับสถาปัตยกรรมชั้นนำในปัจจุบัน มาพร้อม 12 คอร์ / 24 เธรด
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">฿g 19,900.00 </span>
                <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors">
                  เพิ่มลงตะกร้า
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}