"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setIsError(true);
      await Swal.fire({ icon: "warning", title: "ไม่สามารถโหลดข้อมูลได้" });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <p className="text-center py-10 text-sky-600 font-medium">กำลังโหลดข้อมูล...</p>;
  if (isError) return <p className="text-center py-10 text-red-500 font-medium">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>;
  if (users.length === 0) return <p className="text-center py-10 text-gray-500">ยังไม่มีข้อมูลสมาชิกในระบบ</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* หัวข้อหน้า */}
      <div className="mb-6 flex justify-between items-center border-b border-sky-100 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-sky-900">จัดการข้อมูลผู้ใช้งาน</h1>
          <p className="text-sm text-sky-600">รายชื่อสมาชิกทั้งหมดในระบบ ({users.length} คน)</p>
        </div>
      </div>

      {/* ตารางข้อมูลโทนฟ้า */}
      <div className="overflow-hidden rounded-xl border border-sky-200 shadow-sm bg-white">
        <table className="w-full border-collapse text-left text-sm text-slate-700">
          <thead className="bg-sky-500 text-white font-semibold">
            <tr>
              <th className="p-4 text-center w-16">ลำดับ</th>
              <th className="p-4">ชื่อ</th>
              <th className="p-4">นามสกุล</th>
              <th className="p-4">Username</th>
              <th className="p-4 text-center w-40">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sky-100">
            {users.map((user, index) => (
              <tr key={user.id} className="hover:bg-sky-50 transition-colors duration-150">
                <td className="p-4 text-center font-medium text-slate-500">{index + 1}</td>
                <td className="p-4 font-medium text-slate-800">{user.firstname}</td>
                <td className="p-4 text-slate-600">{user.lastname}</td>
                <td className="p-4 text-sky-700 font-mono text-xs">{user.username}</td>
                <td className="p-4 text-center">
                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => handleEdit(user.id)}
                      className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-xs font-medium transition shadow-sm"
                    >
                      แก้ไข
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-medium transition shadow-sm"
                    >
                      ลบ
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

