import React, { useState } from 'react';
import { UserData, Gender } from '../types';
import { PlayCircle } from 'lucide-react';

interface Props {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  // Use strings for numeric fields to handle intermediate typing states (decimals, empty)
  const [formData, setFormData] = useState({
    name: '',
    grade: 3,
    gender: Gender.MALE,
    height: '140',
    weight: '35',
    shuttleRun: '',
    sitAndReach: '',
    gripStrength: '',
    standingLongJump: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      // Only convert grade to number immediately as it is a select
      [name]: name === 'grade' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert strings to numbers for the final submission
    const submitData: UserData = {
      name: formData.name,
      grade: Number(formData.grade),
      gender: formData.gender as Gender,
      height: Number(formData.height),
      weight: Number(formData.weight),
      shuttleRun: Number(formData.shuttleRun),
      sitAndReach: Number(formData.sitAndReach),
      gripStrength: Number(formData.gripStrength),
      standingLongJump: Number(formData.standingLongJump),
    };
    
    onSubmit(submitData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-blue-600 mb-2">PAPS 운동 플래너</h2>
        <p className="text-gray-600">내 PAPS 기록을 입력하고 맞춤형 운동 처방을 받아보세요!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              value={formData.name}
              onChange={handleChange}
              placeholder="홍길동"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">학년</label>
                <select
                  name="grade"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.grade}
                  onChange={handleChange}
                >
                  {[3, 4, 5, 6].map((g) => (
                    <option key={g} value={g}>{g}학년</option>
                  ))}
                </select>
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">성별</label>
                <select
                  name="gender"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value={Gender.MALE}>남학생</option>
                  <option value={Gender.FEMALE}>여학생</option>
                </select>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">키 (cm)</label>
            <input
              type="number"
              name="height"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.height}
              onChange={handleChange}
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">몸무게 (kg)</label>
            <input
              type="number"
              name="weight"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.weight}
              onChange={handleChange}
              step="0.1"
            />
          </div>
        </div>

        <hr className="border-gray-200" />
        <h3 className="text-lg font-semibold text-gray-800">측정 기록 입력</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">왕복오래달리기 (회)</label>
            <div className="relative">
                <input
                type="number"
                name="shuttleRun"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.shuttleRun}
                onChange={handleChange}
                placeholder="예: 30"
                />
                <span className="absolute right-4 top-2 text-gray-400 text-sm">심폐지구력</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">앉아윗몸앞으로굽히기 (cm)</label>
            <div className="relative">
                <input
                type="number"
                name="sitAndReach"
                required
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.sitAndReach}
                onChange={handleChange}
                placeholder="예: 15.5"
                />
                 <span className="absolute right-4 top-2 text-gray-400 text-sm">유연성</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">악력 (kg)</label>
            <div className="relative">
                <input
                type="number"
                name="gripStrength"
                required
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.gripStrength}
                onChange={handleChange}
                placeholder="예: 20.0"
                />
                <span className="absolute right-4 top-2 text-gray-400 text-sm">근력</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">제자리 멀리뛰기 (cm)</label>
             <div className="relative">
                <input
                type="number"
                name="standingLongJump"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.standingLongJump}
                onChange={handleChange}
                placeholder="예: 160"
                />
                <span className="absolute right-4 top-2 text-gray-400 text-sm">순발력</span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all
            ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:scale-[1.02]'}`}
        >
          {isLoading ? (
            <span>분석 중입니다...</span>
          ) : (
            <>
              <PlayCircle size={24} />
              분석 시작하기
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;