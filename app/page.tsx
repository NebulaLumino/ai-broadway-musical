'use client';
import { useState } from 'react';

export default function Home() {
const [StoryPremise, setStoryPremise] = useState('');
const [TargetDemographic, setTargetDemographic] = useState('');
const [MusicStyle, setMusicStyle] = useState('');
const [CulturalRelevance, setCulturalRelevance] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ story_premise, target_demographic, music_style, cultural_relevance }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No response');
    } catch(e: any) { setOutput('Error: ' + e.message); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Broadway Musical Pitch</h1>
          <p className="text-gray-400 mb-8">Generate musical pitches with song placement maps.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Story Premise</label><input value={StoryPremise} onChange={e=>setStoryPremise(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter story premise..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Target Demographic</label><input value={TargetDemographic} onChange={e=>setTargetDemographic(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter target demographic..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Music Style</label><input value={MusicStyle} onChange={e=>setMusicStyle(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter music style..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Cultural Relevance</label><input value={CulturalRelevance} onChange={e=>setCulturalRelevance(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter cultural relevance..." /></div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50 transition-opacity"
              style={backgroundColor: 'hsl(200,45%,45%)'}>
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}