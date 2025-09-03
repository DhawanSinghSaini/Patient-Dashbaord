import React, { useState, useRef, useEffect } from 'react';
import sendIcon from '../assets/send.png';
import reportIcon from '../assets/AIreport.png';

const Consultant = () => {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [reportReady, setReportReady] = useState(false);
  const chatRef = useRef(null);

  const handleSubmit = () => {
    if (!query.trim()) return;

    const userMessage = { type: 'user', text: query };
    const responseMessage = {
      type: 'ai',
      text: `Response ${messages.filter(m => m.type === 'ai').length + 1}`,
    };

    setMessages(prev => [...prev, userMessage, responseMessage]);
    setSubmitted(true);
    setQuery('');
  };

  const handleGenerateReport = () => {
    console.log('Generate Report triggered');

    const reportMessage = {
      type: 'ai',
      custom: true,
      content: (
        <div className="flex flex-col items-start space-y-2">
          <p className="text-gray-700 font-medium">Your report is ready for download.</p>
          <button
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            onClick={() => console.log('Download triggered')}
          >
            Download Report
          </button>
        </div>
      ),
    };

    setMessages(prev => [...prev, reportMessage]);
  };

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col justify-center h-full relative px-4">
      {/* Greeting Section */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          submitted ? 'absolute top-4 left-4 text-left' : 'text-center mt-20'
        }`}
      >
        <h1 className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
          Hello!
        </h1>
      </div>

      {/* Chat Section */}
      {submitted && (
        <div
          ref={chatRef}
          className={`overflow-y-auto px-2 transition-opacity duration-300 ${
            submitted ? 'opacity-100' : 'opacity-0 pointer-events-none'
          } flex flex-col-reverse space-y-reverse space-y-4`}
          style={{
            height: '80vh',
            scrollBehavior: 'smooth',
          }}
        >
          {[...messages].reverse().map((msg, index) => (
            <div
              key={index}
              className={`max-w-[70%] px-4 py-2 rounded-xl break-words whitespace-pre-wrap ${
                msg.type === 'user'
                  ? 'bg-blue-100 self-end text-right'
                  : 'bg-gray-100 self-start text-left'
              }`}
            >
              {msg.custom ? msg.content : msg.text}
            </div>
          ))}
        </div>
      )}

      {/* Input Section */}
      <div
        className={`max-w-2xl w-full flex items-center gap-4 transition-all duration-500 ease-in-out ${
          submitted
            ? 'absolute bottom-4 left-1/2 transform -translate-x-1/2'
            : 'mt-10 mx-auto'
        }`}
      >
        <input
          type="text"
          placeholder="Ask Oeja AI..."
          className="flex-grow px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="p-3 rounded-full border-2 border-blue-600 hover:bg-blue-50 transition"
        >
          <img src={sendIcon} alt="Send" className="h-6 w-6" />
        </button>
        <button
          onClick={handleGenerateReport}
          className={`p-3 rounded-full border-2 border-green-600 hover:bg-green-50 transition ${
            submitted ? '' : 'hidden'
          }`}
        >
          <img src={reportIcon} alt="Generate Report" className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default Consultant;
