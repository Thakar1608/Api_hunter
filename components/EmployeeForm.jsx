
import React, { useState, useEffect } from 'react';

const EmployeeForm = ({ initialData, onSubmit, isLoading, title }) => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    employeeId: '',
    age: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full identity required';
    if (!formData.department.trim()) newErrors.department = 'Department allocation required';
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Corporate ID required';
    if (!formData.age || isNaN(formData.age) || parseInt(formData.age) < 18) {
      newErrors.age = 'Age must be 18+ for compliance';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-[3rem] border border-zinc-100 p-12 scale-in shadow-2xl shadow-zinc-100">
      <div className="mb-12">
        <h2 className="text-4xl font-black text-zinc-900 tracking-tighter mb-2">{title}</h2>
        <p className="text-zinc-400 font-medium italic">Enter the required personnel information below.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="relative">
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-3 block ml-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-6 py-4 bg-zinc-50 border-2 rounded-2xl outline-none transition-all duration-300 font-bold text-zinc-900 ${
              errors.name ? 'border-rose-200 bg-rose-50/30' : 'border-transparent focus:border-emerald-500/20 focus:bg-white focus:ring-4 focus:ring-emerald-500/5'
            }`}
            placeholder="e.g. Alexander Pierce"
          />
          {errors.name && <p className="mt-2 text-[10px] font-black text-rose-500 uppercase tracking-widest ml-1">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-3 block ml-1">Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-zinc-50 border-2 rounded-2xl outline-none transition-all duration-300 font-bold text-zinc-900 ${
                errors.department ? 'border-rose-200 bg-rose-50/30' : 'border-transparent focus:border-emerald-500/20 focus:bg-white focus:ring-4 focus:ring-emerald-500/5'
              }`}
              placeholder="Engineering"
            />
            {errors.department && <p className="mt-2 text-[10px] font-black text-rose-500 uppercase tracking-widest ml-1">{errors.department}</p>}
          </div>
          <div>
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-3 block ml-1">Corporate ID</label>
            <input
              type="text"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-zinc-50 border-2 rounded-2xl outline-none transition-all duration-300 font-bold text-zinc-900 ${
                errors.employeeId ? 'border-rose-200 bg-rose-50/30' : 'border-transparent focus:border-emerald-500/20 focus:bg-white focus:ring-4 focus:ring-emerald-500/5'
              }`}
              placeholder="EMP-8820"
            />
            {errors.employeeId && <p className="mt-2 text-[10px] font-black text-rose-500 uppercase tracking-widest ml-1">{errors.employeeId}</p>}
          </div>
        </div>

        <div>
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-3 block ml-1">Age (Years)</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className={`w-full px-6 py-4 bg-zinc-50 border-2 rounded-2xl outline-none transition-all duration-300 font-bold text-zinc-900 ${
              errors.age ? 'border-rose-200 bg-rose-50/30' : 'border-transparent focus:border-emerald-500/20 focus:bg-white focus:ring-4 focus:ring-emerald-500/5'
            }`}
            placeholder="28"
          />
          {errors.age && <p className="mt-2 text-[10px] font-black text-rose-500 uppercase tracking-widest ml-1">{errors.age}</p>}
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-zinc-900 hover:bg-emerald-600 text-white font-black py-5 rounded-2xl transition-all duration-500 shadow-2xl shadow-zinc-200 hover:shadow-emerald-200 transform active:scale-[0.98] disabled:opacity-50 uppercase tracking-[0.3em] text-[10px]"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span>Synchronizing...</span>
              </div>
            ) : 'Authorize Entry'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
