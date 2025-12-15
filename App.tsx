import React, { useState } from 'react';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import { UserData, AnalysisResult, ExercisePlan } from './types';
import { analyzePapsData, updatePlan } from './services/geminiService';
import { Activity, Dumbbell } from 'lucide-react';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async (data: UserData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzePapsData(data);
      setUserData(data);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setError("분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePlan = async (currentPlans: ExercisePlan, feedback: string) => {
    if (!userData || !analysis) return;
    setUpdating(true);
    try {
      const newPlans = await updatePlan(currentPlans, userData, feedback);
      setAnalysis({
        ...analysis,
        plans: newPlans
      });
    } catch (err) {
        console.error(err);
        alert("계획 수정 중 오류가 발생했습니다.");
    } finally {
        setUpdating(false);
    }
  };

  const resetApp = () => {
    setUserData(null);
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600 cursor-pointer" onClick={resetApp}>
            <Activity className="h-8 w-8" />
            <span className="font-extrabold text-xl tracking-tight">Smart PAPS</span>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            학생 맞춤형 건강 체력 증진 시스템
          </div>
        </div>
      </header>

      <main className="flex-grow p-4 sm:p-8">
        {error && (
            <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg">
                {error}
            </div>
        )}

        {!analysis ? (
          <div className="animate-fade-in-up">
             {!loading ? (
                 <div className="flex flex-col items-center justify-center space-y-8">
                    <div className="text-center space-y-4 max-w-2xl mt-10">
                        <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full text-blue-600 mb-4">
                            <Dumbbell size={32} />
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900">
                            나만의 맞춤형 운동 계획을 세워보세요
                        </h1>
                        <p className="text-lg text-gray-600">
                            PAPS 측정 결과를 입력하면, 인공지능 선생님이 내 체력 수준을 분석하고
                            딱 맞는 운동 계획을 설계해줍니다.
                        </p>
                    </div>
                    <div className="w-full">
                         <InputForm onSubmit={handleAnalysis} isLoading={loading} />
                    </div>
                 </div>
             ) : (
                <div className="flex flex-col items-center justify-center mt-20 space-y-6">
                    <div className="relative w-24 h-24">
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-200 rounded-full animate-ping"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                    <div className="text-center">
                        <h3 className="text-xl font-bold text-gray-800">체력 데이터를 분석 중입니다...</h3>
                        <p className="text-gray-500 mt-2">잠시만 기다려주세요! 멋진 계획을 만들고 있어요.</p>
                    </div>
                </div>
             )}
          </div>
        ) : (
          userData && (
            <Dashboard 
                userData={userData} 
                analysis={analysis} 
                onReset={resetApp} 
                onUpdatePlan={handleUpdatePlan}
                isUpdating={updating}
            />
          )
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Smart PAPS Planner. All rights reserved. <br/>
          본 서비스는 교육용 보조 도구이며 전문적인 의학적 진단을 대체할 수 없습니다.
        </div>
      </footer>
    </div>
  );
};

export default App;
