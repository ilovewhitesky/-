import React, { useState } from 'react';
import { ActivityItem, ExercisePlan } from '../types';
import { CheckCircle2, Circle, RefreshCw, Trophy, Target, Footprints } from 'lucide-react';

interface Props {
  plans: ExercisePlan;
  onUpdatePlan: (updatedPlans: ExercisePlan, feedback: string) => void;
  isUpdating: boolean;
}

const PlanChecklist: React.FC<Props> = ({ plans, onUpdatePlan, isUpdating }) => {
  const [activeTab, setActiveTab] = useState<'short' | 'mid' | 'long'>('short');
  const [localPlans, setLocalPlans] = useState<ExercisePlan>(plans);
  const [feedback, setFeedback] = useState('');

  // Sync props to state if props change (re-analysis)
  React.useEffect(() => {
    setLocalPlans(plans);
  }, [plans]);

  const toggleComplete = (period: 'shortTerm' | 'midTerm' | 'longTerm', id: string) => {
    setLocalPlans(prev => ({
      ...prev,
      [period]: prev[period].map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    }));
  };

  const currentItems = activeTab === 'short' 
    ? localPlans.shortTerm 
    : activeTab === 'mid' 
      ? localPlans.midTerm 
      : localPlans.longTerm;

  const progress = Math.round(
    (currentItems.filter(i => i.completed).length / currentItems.length) * 100
  ) || 0;

  const handleUpdateClick = () => {
    onUpdatePlan(localPlans, feedback);
    setFeedback('');
  };

  const getStepInfo = () => {
    switch (activeTab) {
      case 'short':
        return { 
          title: "Step 1. 적응하기 (2주)", 
          desc: "운동 습관을 만드는 시작 단계입니다. 가볍게 시작해보세요!",
          icon: <Footprints className="text-white opacity-80" size={24} />
        };
      case 'mid':
        return { 
          title: "Step 2. 성장하기 (2개월)", 
          desc: "체력을 본격적으로 키우는 단계입니다. 조금 더 노력해봐요!",
          icon: <Target className="text-white opacity-80" size={24} />
        };
      case 'long':
        return { 
          title: "Step 3. 완성하기 (6개월)", 
          desc: "건강한 몸을 유지하고 완성하는 단계입니다. 꾸준함이 중요해요!",
          icon: <Trophy className="text-white opacity-80" size={24} />
        };
    }
  };

  const stepInfo = getStepInfo();

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-full border border-indigo-50">
      <div className={`p-6 text-white transition-colors duration-300 ${
          activeTab === 'short' ? 'bg-emerald-500' : activeTab === 'mid' ? 'bg-blue-500' : 'bg-indigo-600'
      }`}>
        <div className="flex justify-between items-start mb-4">
            <div>
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    {stepInfo.title}
                </h3>
                <p className="text-white/90 text-sm mt-1">{stepInfo.desc}</p>
            </div>
            {stepInfo.icon}
        </div>
        
        <div className="flex space-x-1 bg-black/20 p-1 rounded-xl backdrop-blur-sm">
          {(['short', 'mid', 'long'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-gray-800 shadow-md transform scale-[1.02]' : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab === 'short' ? 'Step 1' : tab === 'mid' ? 'Step 2' : 'Step 3'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 flex-1 overflow-y-auto bg-slate-50">
        <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                <span className="w-2 h-6 rounded-full bg-indigo-500"></span>
                실천 체크리스트
            </h4>
            <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                달성률 {progress}%
            </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6 overflow-hidden">
            <div 
                className={`h-full rounded-full transition-all duration-500 ${
                    progress === 100 ? 'bg-green-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${progress}%` }}
            ></div>
        </div>

        <ul className="space-y-3">
          {currentItems.map((item) => (
            <li 
                key={item.id} 
                onClick={() => toggleComplete(
                    activeTab === 'short' ? 'shortTerm' : activeTab === 'mid' ? 'midTerm' : 'longTerm', 
                    item.id
                )}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:translate-x-1 flex items-center gap-4 group shadow-sm
                    ${item.completed 
                        ? 'border-green-200 bg-green-50/50' 
                        : 'border-white hover:border-indigo-200 bg-white'}`}
            >
              <div className={`transition-colors duration-300 ${item.completed ? 'text-green-500' : 'text-gray-300 group-hover:text-indigo-400'}`}>
                {item.completed ? <CheckCircle2 size={24} className="fill-green-100" /> : <Circle size={24} />}
              </div>
              <div className="flex-1">
                <h5 className={`font-bold text-lg ${item.completed ? 'text-gray-400 line-through decoration-2' : 'text-gray-800'}`}>
                    {item.activity}
                </h5>
                <div className="flex gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
                        {item.frequency}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-medium">
                        {item.duration}
                    </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {currentItems.length === 0 && (
           <div className="text-center py-10 opacity-50">
                <p>계획이 없습니다.</p>
           </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100 bg-white">
        <label className="block text-sm font-bold text-gray-700 mb-2">선생님께 한마디 (피드백)</label>
        <div className="flex gap-2">
            <input 
                type="text" 
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="예: 줄넘기가 너무 힘들어요, 다른 운동 추천해주세요!"
                className="flex-1 px-4 py-3 border border-gray-200 bg-gray-50 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
        </div>
        <button
            onClick={handleUpdateClick}
            disabled={isUpdating}
            className="w-full mt-3 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 disabled:bg-gray-400 flex justify-center items-center gap-2 shadow-lg shadow-indigo-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
            {isUpdating ? <RefreshCw className="animate-spin" size={18} /> : <RefreshCw size={18} />}
            현재 상태로 계획 업데이트
        </button>
      </div>
    </div>
  );
};

export default PlanChecklist;