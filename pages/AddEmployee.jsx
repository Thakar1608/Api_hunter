
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeService } from '../api/axios.js';
import EmployeeForm from '../components/EmployeeForm.jsx';

const AddEmployee = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (data) => {
    setErrorMessage('');
    try {
      setIsLoading(true);
      await employeeService.create({
        ...data,
        age: parseInt(data.age),
      });
      navigate('/');
    } catch (err) {
      console.error('Submission failed:', err);
      const isNetworkError = !err.response;
      setErrorMessage(
        isNetworkError
          ? 'Network Error: Cannot connect to http://localhost:3002. Is json-server running?'
          : 'Submission Failed: The server rejected the request. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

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

      {errorMessage && (
        <div className="max-w-lg mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 slide-up">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-xs font-bold uppercase tracking-wide">{errorMessage}</span>
        </div>
      )}

      <EmployeeForm
        title="Add New Employee"
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default AddEmployee;
