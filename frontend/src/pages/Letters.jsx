import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Letters() {
  const [letters, setLetters] = useState([]);
  const [sender, setSender] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchLetters();
  }, []);

  const fetchLetters = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/letters');
      setLetters(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!sender || !content) return;
    
    try {
      await axios.post('http://localhost:5001/api/letters', { sender, content });
      setSender('');
      setContent('');
      fetchLetters();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand-blue mb-4">Letter Sending Format</h1>
        <p className="text-gray-500 text-lg">Send a message, make random conversation, or tell us how much you love your sustainable products.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="glass p-8 rounded-3xl border border-gray-100 shadow-xl">
          <h2 className="text-2xl font-bold flex items-center gap-2 mb-6 text-brand-blue">
            <MessageSquare /> Send a Letter
          </h2>
          
          <form onSubmit={handleSend} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Name / Alias</label>
              <input 
                type="text" 
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                placeholder="e.g. Eco Warrior"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
              <textarea 
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none resize-none"
                placeholder="Write your letter here..."
              />
            </div>
            
            <button 
              type="submit"
              className="w-full py-4 bg-brand-green text-white rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              Send Letter <Send size={20} />
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-brand-blue mb-6">Recent Letters</h2>
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4">
            {letters.map((letter, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={letter.id} 
                className="bg-white p-6 rounded-2xl shadow-sm border border-l-4 border-brand-green border-gray-100"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-900">{letter.sender}</h4>
                  <span className="text-xs text-gray-400">
                    {new Date(letter.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{letter.content}</p>
              </motion.div>
            ))}
            
            {letters.length === 0 && (
              <p className="text-gray-500 italic">No letters yet. Be the first to send one!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
