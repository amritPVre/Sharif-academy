import React, { useState, useCallback } from 'react';
import { generateStudyQuestions } from '../services/geminiService';

const StudyAids: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [questions, setQuestions] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setQuestions('');
    try {
      const result = await generateStudyQuestions(topic);
      setQuestions(result);
    } catch (err) {
      setError('Failed to generate questions. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [topic]);

  return (
    <section id="study-aids" className="py-20 bg-brand-navy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-white mb-4">AI Study Question Generator</h2>
          <p className="max-w-2xl mx-auto mt-4 text-gray-300 text-lg">
            Stuck on what to revise? Enter a topic from Physics or Math below, and our AI will generate challenging practice questions for you.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., 'Newton's Laws of Motion' or 'Quadratic Equations'"
              className="flex-grow w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange text-lg"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full sm:w-auto bg-brand-orange text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center text-lg"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                'Generate'
              )}
            </button>
          </div>

          {error && <p className="text-red-500 mt-4 text-center font-semibold">{error}</p>}

          {questions && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-xl font-bold text-brand-navy mb-4">Your Questions:</h3>
              <div className="prose prose-lg max-w-none text-brand-dark-gray whitespace-pre-wrap bg-gray-50 p-4 rounded-md">
                {questions}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StudyAids;
