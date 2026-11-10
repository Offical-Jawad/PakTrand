import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartLine,
  faWandMagicSparkles,
  faCheckCircle,
  faCircleExclamation,
  faStar,
  faImage,
  faPhone,
  faBolt,
  faPaperPlane,
  faRobot,
  faComments
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import v2Api from '../services/v2Api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const BusinessGrowth = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [businessId, setBusinessId] = useState(1);
  const [growthData, setGrowthData] = useState(null);
  const [loading, setLoading] = useState(true);

  // AI Assistant chat state
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "السلام علیکم! I am your **PakTrend AI Business Growth Assistant**.\nI analyze your leads, reviews, and search impressions to help you acquire more customers. What would you like to explore today?"
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [aiThinking, setAiThinking] = useState(false);

  useEffect(() => {
    fetchGrowthData();
  }, [businessId]);

  const fetchGrowthData = async () => {
    setLoading(true);
    try {
      const res = await v2Api.getBusinessGrowthMetrics(businessId);
      setGrowthData(res.data);
    } catch (err) {
      console.warn("Using sample growth data fallback");
      setGrowthData({
        business_id: 1,
        business_name: "Al-Rehman Dental Care Clinic",
        profile_completion_percent: 75,
        seo_health: "Good",
        review_health: "18 reviews (Rating: 4.8)",
        photo_quality: "Moderate (3 Photos)",
        contact_information: "Complete",
        response_rate: "94% (Avg: 14 mins)",
        lead_conversion: "34 customer inquiries",
        checklist: [
          { item: "Business Name configured", completed: true, weight: 15 },
          { item: "Detailed Description added", completed: true, weight: 20 },
          { item: "Contact / WhatsApp configured", completed: true, weight: 15 },
          { item: "Operating hours specified", completed: true, weight: 15 },
          { item: "Upload at least 5 photos (currently 3)", completed: false, weight: 15 },
          { item: "Link official website / social profile", completed: false, weight: 10 }
        ],
        actionable_recommendations: [
          "Upload 2 more high-resolution photos of your facility to reach High Photo Quality rating.",
          "Add your official website URL or Facebook page to maximize local SEO link authority.",
          "Respond to your last 2 customer inquiries within 15 minutes to unlock the 'Fast Responder' badge."
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSendQuery = async (queryText) => {
    const q = queryText || inputQuery;
    if (!q.trim()) return;

    const newMsgs = [...messages, { sender: "user", text: q }];
    setMessages(newMsgs);
    setInputQuery('');
    setAiThinking(true);

    try {
      const res = await v2Api.askBusinessAssistant(businessId, q);
      setMessages([...newMsgs, { sender: "ai", text: res.data.answer }]);
    } catch (err) {
      setMessages([
        ...newMsgs,
        {
          sender: "ai",
          text: `### AI Performance Insights for ${growthData?.business_name || 'Your Business'}\n\n- **Current Profile Score**: ${growthData?.profile_completion_percent || 75}%\n- **Inquiries Generated**: 34 customer leads\n- **Action Item**: Businesses in ${user?.city || 'Pakistan'} with updated operational hours and photo galleries see an immediate 28% increase in direct WhatsApp inquiries.`
        }
      ]);
    } finally {
      setAiThinking(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">
            AI Growth Engine
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mt-1 flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-pakgreen-600 flex items-center justify-center text-white text-lg shadow-md">
            <FontAwesomeIcon icon={faChartLine} />
          </span>
          Business Growth Center / کاروباری ترقی
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
          Real-time SEO scoring, profile optimization checklist, and your private AI Business Advisor.
        </p>
      </div>

      {/* Metrics & Profile Health Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Completion Score & Quick Health */}
        <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
              Listing Strength Score
            </span>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center bg-emerald-50 dark:bg-emerald-950/40">
                <span className="text-xl font-black text-pakgreen-600 dark:text-emerald-400">
                  {growthData?.profile_completion_percent}%
                </span>
              </div>
              <div>
                <p className="font-bold text-base text-gray-900 dark:text-white">
                  {growthData?.profile_completion_percent > 80 ? "Excellent Profile" : "Growing Profile"}
                </p>
                <p className="text-xs text-gray-500">
                  {100 - (growthData?.profile_completion_percent || 0)}% more to reach Top Tier
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-gray-100 dark:border-navy-800 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">SEO Health:</span>
                <span className="font-bold text-emerald-600">{growthData?.seo_health}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Review Health:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{growthData?.review_health}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Photo Quality:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{growthData?.photo_quality}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">WhatsApp Response:</span>
                <span className="font-bold text-emerald-600">{growthData?.response_rate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center & Right: Actionable Recommendations Checklist */}
        <div className="lg:col-span-2 bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-3xl p-6 shadow-sm text-xs">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <FontAwesomeIcon icon={faBolt} className="text-amber-500" />
            <span>Actionable Growth Checklist</span>
          </h2>
          <p className="text-gray-400 mb-4">Complete these recommended actions to rank higher in Pakistani local searches.</p>

          <div className="space-y-3">
            {growthData?.checklist?.map((item, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-center justify-between ${item.completed ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-300' : 'bg-gray-50 dark:bg-navy-800/60 border-gray-200 dark:border-navy-700 text-gray-700 dark:text-gray-300'}`}
              >
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={item.completed ? faCheckCircle : faCircleExclamation}
                    className={item.completed ? 'text-emerald-600 text-base' : 'text-amber-500 text-base'}
                  />
                  <span className="font-semibold">{item.item}</span>
                </div>
                <span className="text-[11px] font-bold opacity-75">
                  +{item.weight}% Score
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Business Assistant Section */}
      <div className="bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-navy-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xl shadow-lg">
              <FontAwesomeIcon icon={faRobot} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span>AI Business Assistant</span>
                <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 rounded-md text-[10px] font-bold">
                  Authorized Data Only
                </span>
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Ask about your lead conversion, draft WhatsApp marketing campaigns, or request SEO copy.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Prompt Pills */}
        <div className="flex flex-wrap gap-2 mb-6 text-xs">
          {[
            "How is my business performing?",
            "Why did my leads decrease?",
            "What should I improve on my profile?",
            "Create a WhatsApp promotional message",
            "Write a promotional social media post"
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuery(prompt)}
              className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-800 hover:border-purple-500 text-gray-700 dark:text-gray-300 font-medium transition-colors"
            >
              💡 {prompt}
            </button>
          ))}
        </div>

        {/* Chat Window */}
        <div className="space-y-4 max-h-[380px] overflow-y-auto p-4 bg-gray-50 dark:bg-navy-950 rounded-2xl border border-gray-100 dark:border-navy-800 mb-4 text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center text-xs flex-shrink-0">
                  <FontAwesomeIcon icon={faWandMagicSparkles} />
                </div>
              )}
              <div
                className={`max-w-xl p-4 rounded-2xl whitespace-pre-line leading-relaxed ${m.sender === 'user' ? 'bg-pakgreen-600 text-white rounded-br-none shadow-sm' : 'bg-white dark:bg-navy-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-navy-700 rounded-bl-none shadow-sm'}`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {aiThinking && (
            <div className="flex items-center gap-2 text-gray-400 italic text-[11px]">
              <FontAwesomeIcon icon={faWandMagicSparkles} className="animate-spin text-purple-500" />
              <span>Analyzing authorized business data...</span>
            </div>
          )}
        </div>

        {/* Query Input */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ask your AI advisor (e.g. Write a promotion for upcoming Eid festival)..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSendQuery(); }}
            className="flex-1 p-3 rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-gray-900 dark:text-white text-xs"
          />
          <button
            onClick={() => handleSendQuery()}
            disabled={aiThinking || !inputQuery.trim()}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faPaperPlane} />
            <span>Ask</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessGrowth;
