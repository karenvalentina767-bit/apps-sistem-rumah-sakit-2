import React from 'react';
import { Message } from '../types';
import { Bot, User as UserIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex w-full mb-6 ${isModel ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-4 ${isModel ? 'flex-row' : 'flex-row-reverse'}`}>
        
        {/* Avatar */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${isModel ? 'bg-white border border-slate-200' : 'bg-blue-600'}`}>
          {isModel ? <Bot className="w-6 h-6 text-blue-600" /> : <UserIcon className="w-6 h-6 text-white" />}
        </div>

        {/* Bubble */}
        <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
          isModel 
            ? 'bg-white text-slate-800 border border-slate-100 rounded-tl-none' 
            : 'bg-blue-600 text-white rounded-tr-none'
        }`}>
          <div className="prose prose-sm max-w-none prose-p:my-1">
             <ReactMarkdown>{message.text}</ReactMarkdown>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChatMessage;
