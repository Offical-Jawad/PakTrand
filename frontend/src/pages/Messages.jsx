import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMessage,
  faPaperPlane,
  faMagnifyingGlass,
  faPaperclip,
  faCircleCheck,
  faStore
} from '@fortawesome/free-solid-svg-icons';
import { Breadcrumb } from '../components/Breadcrumb';

export const Messages = () => {
  const [conversations] = useState([
    {
      id: 1,
      name: "ABC Electronics (Tariq Mehmood)",
      role: "Business Owner",
      city: "Gujranwala",
      avatar: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=100",
      online: true,
      lastMessage: "Yes, the 5.2kW Inverex Veyron is available in stock with official warranty.",
      time: "10:45 AM"
    },
    {
      id: 2,
      name: "City Bites Restaurant",
      role: "Restaurant Manager",
      city: "Islamabad",
      avatar: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100",
      online: false,
      lastMessage: "Your table for 6 has been reserved for 8:30 PM today.",
      time: "Yesterday"
    },
    {
      id: 3,
      name: "Engr. Bilal Siddiqui",
      role: "Certified Electrician",
      city: "Islamabad",
      avatar: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100",
      online: true,
      lastMessage: "I can visit your house in Sector F-7 at 3:00 PM for the inspection.",
      time: "2 days ago"
    }
  ]);

  const [activeConv, setActiveConv] = useState(conversations[0]);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'me', text: "Assalam o Alaikum, is the 5.2kW Inverex solar inverter available for immediate delivery?", time: "10:42 AM" },
    { id: 2, sender: 'them', text: "Walaikum Assalam! Yes, we have 4 units sealed box in stock with 5-year official company warranty.", time: "10:44 AM" },
    { id: 3, sender: 'them', text: "Can ship to you today via Daewoo / TCS cargo with cash on delivery.", time: "10:45 AM" }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: inputMsg,
      time: "Just now"
    };
    setMessages(prev => [...prev, newMsg]);
    setInputMsg('');

    // Simulate instant business auto-reply
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'them',
          text: "Thank you for contacting us via PakTrend! We are processing your request right away.",
          time: "Just now"
        }
      ]);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Breadcrumb items={[{ label: "Messages" }]} />

      <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
        <FontAwesomeIcon icon={faMessage} className="text-pakgreen-600" />
        <span>Direct Marketplace Chat & Inquiries</span>
      </h1>

      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-gray-100 dark:border-navy-800 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-3 h-[600px]">
        {/* Left: Conversations list */}
        <div className="border-r border-gray-100 dark:border-navy-800 flex flex-col h-full bg-gray-50/50 dark:bg-navy-950/40">
          <div className="p-4 border-b border-gray-100 dark:border-navy-800">
            <div className="relative">
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-navy-900 border border-gray-200 dark:border-navy-700 text-xs focus:outline-none focus:border-pakgreen-500 dark:text-white"
              />
              <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-navy-800">
            {conversations.map((conv) => {
              const isActive = activeConv.id === conv.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConv(conv)}
                  className={`p-4 flex items-start gap-3 cursor-pointer transition-colors ${isActive ? 'bg-white dark:bg-navy-800 border-l-4 border-pakgreen-600' : 'hover:bg-gray-100/60 dark:hover:bg-navy-900'}`}
                >
                  <div className="relative shrink-0">
                    <img src={conv.avatar} alt={conv.name} className="w-11 h-11 rounded-full object-cover border" />
                    {conv.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-navy-900 rounded-full"></span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">{conv.name}</h4>
                      <span className="text-[10px] text-gray-400">{conv.time}</span>
                    </div>
                    <p className="text-[11px] text-emerald-600 font-semibold">{conv.role} • {conv.city}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-1">{conv.lastMessage}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Chat View */}
        <div className="col-span-2 flex flex-col h-full bg-white dark:bg-navy-900">
          {/* Header */}
          <div className="p-4 border-b border-gray-100 dark:border-navy-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={activeConv.avatar} alt={activeConv.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-white">{activeConv.name}</h3>
                <span className="text-[11px] text-emerald-500 flex items-center gap-1 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>{activeConv.online ? 'Online' : 'Offline'} • {activeConv.city}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => {
              const isMe = m.sender === 'me';
              return (
                <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${isMe ? 'bg-pakgreen-600 text-white rounded-br-none' : 'bg-gray-100 dark:bg-navy-800 text-gray-800 dark:text-gray-200 rounded-bl-none'}`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                    <span className={`text-[10px] block text-right ${isMe ? 'text-emerald-200' : 'text-gray-400'}`}>
                      {m.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Send Input Bar */}
          <form onSubmit={handleSend} className="p-4 border-t border-gray-100 dark:border-navy-800 flex items-center gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Type message in English or اردو..."
              className="flex-1 text-xs sm:text-sm p-3 rounded-2xl bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-700 dark:text-white focus:outline-none focus:border-pakgreen-500"
            />
            <button
              type="submit"
              className="w-11 h-11 rounded-2xl bg-pakgreen-600 hover:bg-pakgreen-700 text-white flex items-center justify-center text-sm shadow-md transition-all cursor-pointer shrink-0"
              aria-label="Send message"
            >
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
