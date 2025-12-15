import React from 'react';
import { AnalysisResult, ExercisePlan, UserData } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import PlanChecklist from './PlanChecklist';

interface Props {
  userData: UserData;
  analysis: AnalysisResult;
  onReset: () => void;
  onUpdatePlan: (plans: ExercisePlan, feedback: string) => void;
  isUpdating: boolean;
}

const getGradeColor = (grade: string) => {
    if (grade.includes('1') || grade.includes('2')) return 'bg-green-100 text-green-700 border-green-200';
    if (grade.includes('3')) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-100 text-red-700 border-red-200';
};

const Dashboard: React.FC<Props> = ({ userData, analysis, onReset, onUpdatePlan, isUpdating }) => {
  const chartData = analysis.evaluations.map(e => ({
    subject: e.metric,
    A: e.score,
    fullMark: 5,
  }));

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span className="bg-blue-600 text-white text-sm px-3 py-1 rounded-full">PAPS</span>
            {userData.name} 학생의 건강 체력 분석
          </h1>
          <p className="text-gray-500 text-sm mt-2 ml-1">
             {userData.grade}학년 | {userData.gender} | 키 {userData.height}cm | 몸무게 {userData.weight}kg
          </p>
        </div>
        <button 
          onClick={onReset}
          className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
        >
          새로 입력하기
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Analysis & Chart (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Detailed Metric Cards */}
           <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                📊 종목별 등급 및 기록
             </h3>
             <div className="grid grid-cols-1 gap-4">
                {analysis.evaluations.map((item, idx) => (
                    <div key={idx} className="relative bg-white p-5 rounded-xl border-l-4 border-indigo-500 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-gray-600 text-sm">{item.metric}</span>
                            <span className={`text-sm px-3 py-1 rounded-full font-bold border ${getGradeColor(item.grade)}`}>
                                {item.grade}
                            </span>
                        </div>
                        <div className="flex items-baseline gap-2 mb-2">
                             <span className="text-3xl font-extrabold text-gray-900">
                                {item.value}
                            </span>
                            <span className="text-gray-400 font-medium">
                                {item.metric.includes('악력') || item.metric.includes('몸무게') ? 'kg' : 
                                 item.metric.includes('달리기') ? '회' : 'cm'}
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 leading-snug bg-gray-50 p-2 rounded-lg">
                            💡 {item.comment}
                        </p>
                    </div>
                ))}
             </div>
          </div>

          {/* Radar Chart */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-4">체력 밸런스</h3>
             <div className="h-[280px] w-full bg-slate-50 rounded-xl">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                    <PolarGrid stroke="#cbd5e1" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                    <Radar
                      name="내 점수"
                      dataKey="A"
                      stroke="#4f46e5"
                      strokeWidth={3}
                      fill="#6366f1"
                      fillOpacity={0.5}
                    />
                    <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#4f46e5', fontWeight: 'bold' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
             </div>
          </div>
          
           {/* Overall Opinion */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              📝 종합 처방전
            </h2>
            <div className="bg-white/10 p-4 rounded-xl backdrop-blur-md text-indigo-50 leading-relaxed text-sm sm:text-base">
              {analysis.overallOpinion}
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Plan (7 cols) */}
        <div className="lg:col-span-7 h-full flex flex-col">
            <PlanChecklist 
                plans={analysis.plans} 
                onUpdatePlan={onUpdatePlan}
                isUpdating={isUpdating}
            />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;