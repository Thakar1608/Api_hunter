
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { employeeService } from '../api/axios.js';
import EmployeeForm from '../components/EmployeeForm.jsx';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEmployee();
    }
  }, [id]);

  const fetchEmployee = async () => {
    try {
      setIsLoading(true);
      const employee = await employeeService.getById(id);
      setInitialData({
        ...employee,
        age: employee.age.toString(),
      });
    } catch (err) {
      alert('Employee record not found.');
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (data) => {
    try {
      setIsUpdating(true);
      await employeeService.update(id, {
        ...data,
        age: parseInt(data.age),
      });
      navigate('/');
    } catch (err) {
      alert('Failed to update employee profile.');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center py-40 gap-4">
        <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Loading Record</p>
      </div>
    );
  }

  return (
    <div className="py-6 fade-in">
      <div className="mb-10 max-w-lg mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="group flex items-center text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Return to Employee List
        </button>
      </div>
      <EmployeeForm
        title="Update Employee Profile"
        isLoading={isUpdating}
        initialData={initialData}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default EditEmployee;
