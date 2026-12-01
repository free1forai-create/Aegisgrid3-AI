/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <main className="min-h-screen bg-[#090e1a] text-slate-100 p-6 font-sans">
      <div className="max-w-4xl mx-auto rounded-lg border border-slate-800 bg-[#111827] p-6 space-y-3">
        <p className="text-xs font-semibold text-sky-400">
          ISRO NavIC / IRNSS Disaster Assessment · India &amp; Tamil Nadu
        </p>
        <h1 className="text-2xl font-bold text-white">AegisGrid AI</h1>
        <p className="text-sm text-slate-300">
          The interactive zero-build AegisGrid AI console is served directly from{' '}
          <code className="font-mono text-sky-300">/index.html</code> with pan-India sectors,
          multi-mode COP / Technical / Situational Awareness maps, 3-agent orchestration,
          and deterministic offline fallback.
        </p>
      </div>
    </main>
  );
}
