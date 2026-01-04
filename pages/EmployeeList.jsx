
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { employeeService } from '../api/axios.js';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const data = await employeeService.getAll();
      if (Array.isArray(data)) {
        setEmployees(data);
      } else if (data && Array.isArray(data.employees)) {
        setEmployees(data.employees);
      } else {
        console.warn('API returned unexpected data format:', data);
        setEmployees([]);
      }
    } catch (err) {
      setError('System connectivity lost. Check server status.');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteEmployee = async (id) => {
    if (confirm('Are you sure you want to terminate this record?')) {
      try {
        await employeeService.delete(id);
        setEmployees(prev => prev.filter(e => e.id !== id));
      } catch (err) {
        alert('Action restricted. Try again.');
      }
    }
  };

  return (
    <div className="fade-in space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-200 pb-10">
        <div>
          <h2 className="text-5xl font-black text-zinc-900 tracking-tighter mb-3">Staff Directory</h2>
          <p className="text-zinc-500 text-lg font-medium max-w-lg leading-relaxed">
            Manage your organization's human capital with precision and real-time data synchronization.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-100 p-2 rounded-2xl">
           <div className="px-5 py-2">
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none">Total Members</p>
              <p className="text-2xl font-black text-zinc-900 mt-1">{employees.length}</p>
           </div>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-100 p-8 rounded-[2rem] slide-up">
          <div className="flex items-center gap-5">
            <div className="bg-rose-500 p-3 rounded-2xl text-white shadow-lg shadow-rose-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <p className="text-rose-900 font-black text-lg">Infrastructure Error</p>
              <p className="text-rose-600 font-medium">{error}</p>
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-48 bg-white border border-zinc-100 rounded-[2rem] animate-pulse"></div>
          ))}
        </div>
      ) : employees.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 slide-up">
          {employees.map((employee, idx) => (
            <div
              key={employee.id}
              className="group bg-white rounded-[2.5rem] p-8 border border-zinc-100 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-100 transition-all duration-500 relative overflow-hidden"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-50 rounded-bl-[4rem] -z-10 group-hover:bg-emerald-50 transition-colors duration-500"></div>
              
              <div className="flex items-start justify-between mb-8">
                <div className="w-16 h-16 rounded-3xl bg-zinc-900 text-white flex items-center justify-center font-black text-2xl shadow-2xl shadow-zinc-200 group-hover:bg-emerald-600 transition-colors duration-500">
                  {employee.name.charAt(0)}
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-[10px] font-black text-zinc-300 uppercase tracking-[0.2em]">ID Token</span>
                   <span className="text-sm font-black text-zinc-900 tracking-tighter mt-1">#{employee.id}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                   <h3 className="text-2xl font-black text-zinc-900 tracking-tighter leading-none group-hover:text-emerald-700 transition-colors">{employee.name}</h3>
                   <div className="flex items-center gap-2 mt-3">
                      <span className="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-lg text-[10px] font-black uppercase tracking-widest group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-colors">
                        {employee.department}
                      </span>
                      <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{employee.age} Years</span>
                   </div>
                </div>

                <div className="pt-6 border-t border-zinc-50 flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Global ID</span>
                      <span className="text-xs font-bold text-zinc-600 mt-1">{employee.employeeId}</span>
                   </div>
                   <div className="flex gap-2">
                      <Link
                        to={`/edit/${employee.id}`}
                        className="w-10 h-10 bg-zinc-50 text-zinc-400 rounded-xl flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all duration-300 shadow-sm"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </Link>
                      <button
                        onClick={() => deleteEmployee(employee.id)}
                        className="w-10 h-10 bg-zinc-50 text-zinc-400 rounded-xl flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all duration-300 shadow-sm"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[3rem] p-24 text-center border border-zinc-100 flex flex-col items-center slide-up shadow-2xl shadow-zinc-100">
          <div className="w-32 h-32 bg-zinc-50 rounded-[2.5rem] flex items-center justify-center mb-8 relative">
            <div className="absolute inset-0 bg-emerald-500/5 rounded-full animate-ping"></div>
            <svg className="w-12 h-12 text-zinc-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-4xl font-black text-zinc-900 mb-4 tracking-tighter">Database Depleted</h3>
          <p className="text-zinc-500 max-w-sm mx-auto mb-10 font-medium text-lg leading-relaxed text-balance">
            Our system currently contains zero active personnel profiles. Use the management console to initialize records.
          </p>
          <Link
            to="/add"
            className="px-10 py-4 bg-zinc-900 text-white rounded-2xl hover:bg-emerald-600 transition-all duration-300 font-black tracking-widest uppercase text-xs shadow-2xl shadow-zinc-300"
          >
            Create Initial Profile
          </Link>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
