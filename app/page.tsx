'use client';
import { useState } from 'react';

const DESTINATIONS = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'Netherlands', 'Sweden', 'Singapore', 'Spain', 'Italy', 'New Zealand', 'Ireland'];
const PROGRAM_TYPES = ['Undergraduate Degree', 'Graduate Degree (Master\'s)', 'PhD Research', 'Exchange Semester', 'Summer Program', 'Language School', 'Gap Year / Study Abroad', 'MBA Program', 'Postdoctoral Research'];
const BUDGETS = ['Under $20,000/year', '$20,000 - $40,000/year', '$40,000 - $70,000/year', '$70,000 - $100,000/year', 'Over $100,000/year'];

export default function StudyAbroad() {
  const [destination, setDestination] = useState('');
  const [programType, setProgramType] = useState('');
  const [budget, setBudget] = useState('');
  const [field, setField] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!destination || !programType) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert study abroad consultant. Generate a comprehensive study abroad planning report.

**Destination:** ${destination}
**Program Type:** ${programType}
**Budget Range:** ${budget || 'Not specified'}
**Field of Study (optional):** ${field || 'General'}

Provide a detailed report in markdown format with:

## 🎓 Top Universities & Programs
Recommended institutions in ${destination} for ${programType} students in ${field || 'general fields'}, including rankings context, tuition ranges, and admission competitiveness

## 📋 Application Requirements Checklist
Complete checklist for ${destination} study abroad applications:
- Academic transcripts and GPA requirements
- Standardized test scores (GRE, GMAT, IELTS, TOEFL)
- Personal statement / statement of purpose
- Letters of recommendation
- Passport and visa documentation
- Financial proof requirements
- Health/insurance documentation

## ✍️ Personal Statement / Application Essay Guide
How to write a compelling ${destination} study abroad application essay:
- Key themes to address
- Structure template
- Common mistakes to avoid
- Word count and formatting tips

## 💰 Financial Planning & Scholarships
Scholarships and funding for ${destination} study abroad:
- Merit-based scholarships available
- Need-based financial aid
- Country-specific grants
- Application tips for scholarships
- Part-time work regulations for international students

## 🛅️ Visa & Immigration Process
${destination} student visa process:
- Types of student visas required
- Application timeline
- Required documents
- Interview preparation tips
- Processing times
- Work rights during studies

## 🏠 Living Arrangements
Living cost estimates and housing options in ${destination}:
- On-campus vs. off-campus housing
- Average monthly costs
- Student city comparisons
- Health insurance requirements

## 🌟 Application Timeline
Month-by-month timeline for applying to ${destination} study programs, including application deadlines and critical milestones

Format with clear markdown headers, bullet points, and emoji.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🎓</div>
          <h1 className="text-3xl font-bold text-purple-400 mb-2">AI Study Abroad Planner</h1>
          <p className="text-gray-400">Plan your study abroad journey — programs, essays, scholarships, and visa</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Destination Country</label>
              <select value={destination} onChange={e => setDestination(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="">Select destination...</option>
                {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Program Type</label>
              <select value={programType} onChange={e => setProgramType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="">Select program type...</option>
                {PROGRAM_TYPES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Budget Range</label>
              <select value={budget} onChange={e => setBudget(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="">Select budget...</option>
                {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Field of Study (optional)</label>
              <input type="text" value={field} onChange={e => setField(e.target.value)} placeholder="e.g., Computer Science, Economics"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <button onClick={generate} disabled={loading || !destination || !programType}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🎓 Generate Study Abroad Plan'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-purple-300 mb-4">📄 Generated Plan</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your plan...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your study abroad plan will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
