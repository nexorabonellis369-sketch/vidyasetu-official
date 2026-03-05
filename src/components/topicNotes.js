import { toggleBookmark, isBookmarked } from '../utils/bookmarks.js';
import {
  generateContent,
  generateMermaid,
  generateImage,
  fetchImageAsBlob,
  getProxiedUrl,
  fetchWikipediaResources,
  fetchWikipediaContent,
  fetchWikipediaImage,
  fetchWikipediaGallery
} from '../utils/aiClient.js';

// Previous Mermaid and AI functions removed to simplify the application.
// This component now provides structural study frameworks for PSG Tech courses.

async function generateTopicResearch(course, unit, topic, level) {
  // Directly return local notes as AI research has been removed.
  return generateLocalNotes(course, unit, topic, level);
}

function generateLocalNotes(course, unit, topic, level) {
  const isAdvanced = level === 'advanced_level';
  const topicWords = topic.replace(/[-_]/g, ' ');

  return `
    <div class="aesthetic-header" style="margin-top:0;">
      <h3>📘 ${topicWords}</h3>
    </div>
    <p style="font-size:0.82rem;color:var(--accent-cyan);margin-bottom:20px;padding:16px;background:var(--accent-cyan-dim);border:1px solid var(--accent-cyan-dim);border-radius:15px;display:flex;flex-direction:column;gap:12px;box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:1.4rem;">🏛️</span>
        <div>
          <strong style="display:block;">Verified Academic Framework</strong>
          <span style="opacity:0.8;">The application now provides structured study frameworks and high-speed research links for all PSG Tech curriculum topics.</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a href="https://www.google.com/search?q=${encodeURIComponent(topic + ' nptel notes pdf')}" target="_blank" style="flex:1; min-width:140px; text-align:center; padding:10px; background:var(--bg-secondary); border-radius:10px; color:var(--accent-cyan); text-decoration:none; font-size:0.75rem; border:1px solid var(--border-color); font-weight:600;">🔍 Get Professional PDFs</a>
      </div>
    </p>

    <!-- Cornell Layout: Core Definition -->
    <div class="cornell-layout">
      <div class="cornell-cues">
        <div style="margin-bottom:12px;"><strong>What is it?</strong></div>
        <div style="margin-bottom:12px;"><strong>Key Formula</strong></div>
        <div style="margin-bottom:12px;"><strong>SI Units</strong></div>
        <div><strong>Related to</strong></div>
      </div>
      <div class="cornell-notes">
        <p class="key-idea"><strong>${topicWords}</strong> is a fundamental concept in <span class="hl-cyan">${course.title}</span> (${course.code}), covered under Unit ${unit.num}: <em>${unit.title}</em>.</p>
        <p class="key-idea">This topic forms the foundation for understanding advanced principles in ${unit.title} and is frequently tested in university examinations.</p>
        <p class="key-idea">Master this concept to excel in ${isAdvanced ? 'GATE, competitive exams, and research' : 'semester exams and practical applications'}.</p>
      </div>
    </div>
    <div class="cornell-summary">💡 Summary: ${topicWords} is essential for ${course.title}. Understand definition, formula, derivation, and applications to score full marks.</div>

    <!-- Flow Notes: Study Strategy -->
    <div class="aesthetic-header"><h3>📐 Exam Strategy for ${topicWords}</h3></div>
    <div class="flow-container">
      <div class="flow-box">1️⃣ Learn the Definition &amp; Concept</div>
      <div class="flow-arrow">↓</div>
      <div class="flow-box">2️⃣ Memorise the Key Formula</div>
      <div class="flow-arrow">↓</div>
      <div class="flow-box">3️⃣ Understand the Derivation</div>
      <div class="flow-arrow">↓</div>
      <div class="flow-box">4️⃣ Solve Numerical Problems</div>
      <div class="flow-arrow">↓</div>
      <div class="flow-box">5️⃣ Revise Real-World Applications</div>
    </div>

    <!-- Topics in this Unit -->
    <div class="aesthetic-header"><h3>🗂️ All Topics in This Unit</h3></div>
    <div class="chip-list" style="margin-bottom:20px;">
      ${unit.topics.map(t => `<div class="chip" style="${t === topic ? 'border-color:var(--accent-cyan);color:var(--accent-cyan);' : ''}">${t === topic ? '📍 ' : ''}${t}</div>`).join('')}
    </div>

    <!-- Bujo Key Points -->
    <div class="aesthetic-header"><h3>⭐ Quick Revision Points</h3></div>
    <ul class="bujo-list">
      <li class="bujo-item"><span class="bujo-symbol">★</span><div class="bujo-text">Define <strong>${topicWords}</strong> in your own words — 2-mark questions always ask for this.</div></li>
      <li class="bujo-item"><span class="bujo-symbol">★</span><div class="bujo-text">Write the standard formula with all variables explained — essential for 6-mark derivation questions.</div></li>
      <li class="bujo-item"><span class="bujo-symbol">○</span><div class="bujo-text">Know the <span class="hl-amber">SI units</span> and <span class="hl-amber">dimensions</span> of all quantities involved.</div></li>
      <li class="bujo-item"><span class="bujo-symbol">○</span><div class="bujo-text">Understand the assumptions and limitations — often asked in advanced/GATE questions.</div></li>
      <li class="bujo-item"><span class="bujo-symbol">▲</span><div class="bujo-text">Solve at least <strong>3 numerical problems</strong> from previous question papers on ${topicWords}.</div></li>
      <li class="bujo-item"><span class="bujo-symbol">▲</span><div class="bujo-text">Connect to real-world applications in <span class="hl-purple">${course.title}</span> industry use cases.</div></li>
      ${isAdvanced ? `
      <li class="bujo-item"><span class="bujo-symbol">★</span><div class="bujo-text">Study special cases, edge conditions, and limiting behaviour for GATE-level preparation.</div></li>
      <li class="bujo-item"><span class="bujo-symbol">★</span><div class="bujo-text">Understand the mathematical rigour: full derivation, proof from first principles.</div></li>
      ` : ''}
    </ul>
  `;
}

// Unused legacy — kept for reference
function _legacyErrorHtml(errorDetails) {
  return `<div class="card" style="padding:16px;color:var(--accent-rose); border: 1px solid var(--accent-rose);">
    <div style="font-weight:bold;margin-bottom:8px;">⚠️ Live Research Generation Failed</div>
    <p style="font-size:0.9rem;opacity:0.9;">All intellectual AI research providers are currently busy. Please try again in 1 minute.</p>
    <div style="font-size:0.75rem; background:rgba(0,0,0,0.1); padding:8px; border-radius:4px; margin-top:10px; font-family:monospace;">
      <strong>Error Trace:</strong><br>
      ${errorDetails.slice(0, 5).join('<br>')}
    </div>
  </div>`;
}

export function renderTopicNotes(container, { allSemesters, selectedCourse, getCourseByCode, getPrerequisites, getCrossConnections, getTextbookRef, setMode }) {
  let innerCourse = selectedCourse;
  let unit = innerCourse?.units?.[0] || null;
  let topic = unit?.topics?.[0] || null;
  let level = 'bsc_level';

  function update() {
    container.innerHTML = `
      <div class="animate-fade">
        <div class="card-premium" style="margin-bottom: 24px; padding: 28px;">
          <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 20px;">
            <div class="card-icon cyan" style="font-size: 1.6rem; width: 52px; height: 52px;">📝</div>
            <div>
              <h1 style="font-size:1.5rem; font-weight: 800; margin: 0 0 4px;">Study Material Index</h1>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin: 0;">University-grade notes, derivations, and practice sets mapped to PSG Tech syllabus.</p>
            </div>
          </div>
          
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">📚 Select Course</label>
              <select id="course-sel" class="form-select">
                <option value="">-- Choose Course --</option>
                ${allSemesters.map(s => `
                  <optgroup label="${s.label}">
                    ${s.courses.map(c => `<option value="${c.code}" ${innerCourse?.code === c.code ? 'selected' : ''}>${c.code} - ${c.title}</option>`).join('')}
                  </optgroup>
                `).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">🎯 Study Depth</label>
              <select id="level-sel" class="form-select">
                <option value="bsc_level" ${level === 'bsc_level' ? 'selected' : ''}>📘 BSc Level (Exam Focus)</option>
                <option value="advanced_level" ${level === 'advanced_level' ? 'selected' : ''}>🚀 Advanced Level (GATE)</option>
              </select>
            </div>
          </div>

          ${innerCourse ? `
            <div class="grid-2" style="margin-top: 4px;">
              <div class="form-group">
                <label class="form-label">📖 Select Unit</label>
                <select id="unit-sel" class="form-select">
                  ${(innerCourse.units || []).map(u => `<option value="${u.num}" ${unit?.num === u.num ? 'selected' : ''}>Unit ${u.num}: ${u.title}</option>`).join('')}
                  ${(!innerCourse.units || innerCourse.units.length === 0) ? '<option value="1">Unit 1: Overview</option>' : ''}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">🔖 Select Topic</label>
                <select id="topic-sel" class="form-select">
                  ${unit ? unit.topics.map(t => `<option value="${t}" ${topic === t ? 'selected' : ''}>${t}</option>`).join('') : '<option>Select unit first</option>'}
                </select>
              </div>
            </div>
              <button class="btn btn-primary" style="width:100%; justify-content:center; margin-top:8px; padding: 14px; font-size: 1rem; border-radius: var(--radius-md); background: linear-gradient(135deg, var(--accent-purple), var(--accent-cyan)); border: none; font-weight: 600;" id="gen-btn">
              ✨ Generate AI Notes & Study Material
            </button>
          ` : '<div class="callout callout-info" style="margin-top: 12px;"><div class="callout-icon">👆</div><div>Select a course above to access study materials.</div></div>'}
        </div>
        <div id="notes-output"></div>
        <div id="notes-action-bar" style="display:none; position: fixed; bottom: 80px; right: 24px; display: flex; flex-direction: column; gap: 10px; z-index: 50;">
          <button id="save-btn" class="btn btn-secondary" style="display:none; box-shadow: var(--shadow-lg); gap: 8px">
            💾 Save to Library
          </button>
          <button id="print-btn" class="btn btn-secondary print-btn" style="display:none; box-shadow: var(--shadow-lg);">
            🖨️ Export PDF
          </button>
        </div>
      </div>
    `;

    // Re-attach listeners after every update
    container.querySelector('#course-sel').addEventListener('change', (e) => {
      innerCourse = getCourseByCode(e.target.value);
      if (innerCourse) {
        // Fallback for electives if units missing
        if (!innerCourse.units || innerCourse.units.length === 0) {
          innerCourse.units = [{ num: 1, title: 'Overview', topics: ['Introduction to ' + innerCourse.title, 'Fundamental Concepts', 'Applications'] }];
        }
        unit = innerCourse.units[0];
        topic = unit.topics[0];
      } else {
        unit = null;
        topic = null;
      }
      update();
    });

    if (innerCourse) {
      container.querySelector('#level-sel').addEventListener('change', (e) => {
        level = e.target.value;
      });
      container.querySelector('#unit-sel').addEventListener('change', (e) => {
        unit = innerCourse.units.find(u => u.num == e.target.value) || innerCourse.units[0];
        topic = unit?.topics?.[0] || null;
        update();
      });
      container.querySelector('#topic-sel').addEventListener('change', (e) => {
        topic = e.target.value;
      });
      container.querySelector('#gen-btn').addEventListener('click', () => {
        const output = container.querySelector('#notes-output');
        generateNotes(output, innerCourse, unit, topic, level, getPrerequisites, getCrossConnections, getTextbookRef, true);
        const printBtn = container.querySelector('#print-btn');
        const saveBtn = container.querySelector('#save-btn');
        if (printBtn) { printBtn.style.display = 'flex'; }
        if (saveBtn) { saveBtn.style.display = 'flex'; }
      });
    }

    container.querySelector('#print-btn')?.addEventListener('click', () => {
      window.print();
    });

    container.querySelector('#save-btn')?.addEventListener('click', () => {
      const notesEl = document.getElementById('printable-notes');
      if (!notesEl) return;
      const key = `note_${Date.now()}`;
      const noteData = {
        id: key,
        course: innerCourse?.code,
        courseTitle: innerCourse?.title,
        unit: unit?.num,
        topic: topic,
        level: level,
        html: notesEl.innerHTML,
        savedAt: new Date().toISOString()
      };
      const saved = JSON.parse(localStorage.getItem('vidyasetu_saved_notes') || '[]');
      saved.unshift(noteData);
      localStorage.setItem('vidyasetu_saved_notes', JSON.stringify(saved.slice(0, 50)));
      const saveBtn = container.querySelector('#save-btn');
      if (saveBtn) {
        saveBtn.innerHTML = '✅ Saved!';
        saveBtn.style.borderColor = 'var(--accent-emerald)';
        saveBtn.style.color = 'var(--accent-emerald)';
        setTimeout(() => { saveBtn.innerHTML = '💾 Save to Library'; saveBtn.style.borderColor = ''; saveBtn.style.color = ''; }, 2500);
      }
    });
  }
  update();
}

async function generateNotes(output, course, unit, topic, level, getPrerequisites, getCrossConnections, getTextbookRef, useAI = false) {
  const prereqs = getPrerequisites(course.code);
  const crossLinks = getCrossConnections(course.code);
  const books = getTextbookRef(course.code);
  const levelLabel = { bsc_level: '📘 BSc Level', advanced_level: '🚀 Advanced Level' }[level] || level;

  // CHECK CACHE FIRST
  const savedNotes = JSON.parse(localStorage.getItem('vidyasetu_saved_notes') || '[]');
  const cachedNote = savedNotes.find(n => n.topic === topic && n.course === course.code && n.level === level);

  if (cachedNote && useAI) {
    console.log("[Topic Notes] Found cached note in library. Reusing.");
    output.innerHTML = `
        <div class="card-premium animate-fade" style="padding:24px; margin-bottom: 20px; border-left: 4px solid var(--accent-emerald);">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div style="display:flex; align-items:center; gap:16px;">
              <div style="width: 48px; height: 48px; background: var(--gradient-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0;">📁</div>
              <div>
                <strong style="color:var(--text-primary); font-size: 1rem;">Restored from Library</strong>
                <div style="font-size:0.82rem; color:var(--text-tertiary); margin-top: 4px;">Using your previously saved notes for <em>${topic}</em></div>
              </div>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="window._regenerateAI()" style="font-size:0.75rem;">🔄 Regenerate AI</button>
          </div>
        </div>`;

    // Define regen globally once
    if (!window._regenerateAI) {
      window._regenerateAI = () => {
        const genBtn = document.getElementById('gen-btn');
        if (genBtn) {
          // Temporarily bypass cache by clearing or using a flag
          window._bypassCache = true;
          genBtn.click();
          setTimeout(() => window._bypassCache = false, 500);
        }
      };
    }

    // Check if we should bypass cache (force regen)
    if (!window._bypassCache) {
      renderFullUI(cachedNote.html, [], null, [], [], [], true);
      return;
    }
  }

  output.innerHTML = `
    <div class="card-premium" style="padding:24px; margin-bottom: 20px;">
      <div style="display:flex; align-items:center; gap:16px;">
        <div style="width: 48px; height: 48px; background: var(--gradient-primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0;">${useAI ? '✨' : '📚'}</div>
        <div>
          <strong style="color:var(--text-primary); font-size: 1rem;">${useAI ? (window._bypassCache ? 'Force Regenerating AI...' : 'Synthesizing AI Research...') : 'Preparing Study Material...'}</strong>
          <div style="font-size:0.82rem; color:var(--text-tertiary); margin-top: 4px;">Assembling notes for <em>${topic}</em></div>
        </div>
      </div>
    </div>`;

  // Track current topic on the container to prevent race conditions
  output.dataset.currentTopic = topic;

  console.log("[Topic Notes] Loading for:", topic, "Use AI:", useAI);
  let notesHTML = "";
  let aiDiagrams = [];        // Array to store multiple AI diagrams
  let aiScientificGraph = null; // Specialized scientific graph
  let aiRealWorldImgUrls = []; // Array to store real-world illustrations
  let wikiDiagrams = [];      // Wikipedia diagram images
  let wikiPhotos = [];        // Wikipedia photo examples
  let wikiImageUrl = null;    // Legacy: Direct Wikipedia reference
  let wikiGalleryUrls = [];   // Legacy: Wikipedia Gallery

  // 1. RENDER SKELETON IMMEDIATELY
  const skeletonNotes = `
    <div class="shimmer" style="height:200px; margin-bottom:16px; border-radius:8px;"></div>
    <div class="shimmer" style="height:150px; margin-bottom:16px; border-radius:8px;"></div>
    <div class="shimmer" style="height:250px; border-radius:8px;"></div>
  `;
  renderFullUI(skeletonNotes, [], null, [], [], [], true);

  if (useAI) {
    try {
      const prompt = `Generate comprehensive academic notes for the topic: "${topic}" in the course "${course.title}". 
          Include:
          - Detailed definition and conceptual overview
          - **Industrial and Real-World Applications** (Provide 3-4 specific examples of where this is used in modern technology or engineering)
          - Key mathematical formulas with thorough variable explanations
          - Core working principles or scientific theories
          - 2-3 step-by-step solved derivation points or logical proofs
          - Common exam questions (2m, 6m, 10m formats)
          Use professional PSG Tech level technical language. Format using standard Markdown (### for headings, ** for bold, - for lists). Do NOT use HTML tags.`;

      // 2. BACKGROUND FETCH: Note Content
      // Run AI & Wikipedia IN PARALLEL — whichever is ready is used first
      const noteFetchPromise = (async () => {
        try {
          // Start both simultaneously
          const aiPromise = generateContent([
            { role: "system", content: "You are a university professor specializing in the PSG Tech curriculum. Provide deep, structured, comprehensive academic notes formatted with Markdown headings, lists, and bold text. Do NOT wrap output in ```markdown or ```html blocks." },
            { role: "user", content: prompt }
          ]).catch(err => { console.error("[Notes] AI error:", err); return null; });

          // Wikipedia fetches in parallel immediately
          const wikiPromise = fetchWikipediaContent(topic).catch(() => null);

          // Wait for AI first (with 30s cap)
          const aiResult = await Promise.race([
            aiPromise,
            new Promise(res => setTimeout(() => res(null), 30000)) // 30s timeout
          ]);

          if (aiResult && aiResult.trim().length > 100) {
            // AI succeeded
            notesHTML = aiResult;
            console.log("[Notes] ✅ AI generated notes successfully.");
          } else {
            // AI failed — use Wikipedia (already being fetched in parallel)
            console.warn("[Notes] AI unavailable or timed out. Switching to Wikipedia...");
            const wikiNotes = await wikiPromise;
            if (wikiNotes) {
              notesHTML = wikiNotes;
              console.log("[Notes] ✅ Wikipedia fallback notes loaded.");
            } else {
              // Final fallback: structured local framework
              console.warn("[Notes] Wikipedia also unavailable. Using local framework.");
              notesHTML = `
                <div class="callout callout-info">
                  <div class="callout-icon">📚</div>
                  <div><strong>Curriculum Study Framework</strong><p style="margin-top:4px; font-size:0.85rem;">AI and Wikipedia are unavailable. Displaying the structured syllabus framework for this topic.</p></div>
                </div>` + generateLocalNotes(course, unit, topic, level);
            }
          }
        } catch (noteErr) {
          console.error("[Notes] Critical failure:", noteErr);
          // Last resort: try Wikipedia synchronously, then local
          const wikiNotes = await fetchWikipediaContent(topic).catch(() => null);
          notesHTML = wikiNotes || generateLocalNotes(course, unit, topic, level);
        }

        // Update UI with notes as soon as they are ready
        if (output.dataset.currentTopic === topic) {
          renderFullUI(notesHTML, [], null, [], [], [], true);
        }
      })();

      // 3. BACKGROUND: Fetch Visuals & Advanced Diagrams

      // 3. BACKGROUND: Fetch Visuals & Advanced Diagrams (Incremental)

      // A. Fetch Wikipedia first for fastest response
      fetchWikipediaResources(topic).then(async (wikiRes) => {
        if (output.dataset.currentTopic !== topic) return;

        // Fast-path: Update UI with Wiki immediately
        wikiDiagrams = (wikiRes.diagrams || []).map(u => getProxiedUrl(u));
        wikiPhotos = (wikiRes.photos || []).map(u => getProxiedUrl(u));

        renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, true);

        // Convert to Blobs in background for security/isolation
        Promise.all([
          Promise.all(wikiDiagrams.map(u => fetchImageAsBlob(u).catch(() => u))),
          Promise.all(wikiPhotos.map(u => fetchImageAsBlob(u).catch(() => u)))
        ]).then(([dBlobs, pBlobs]) => {
          if (output.dataset.currentTopic !== topic) return;
          wikiDiagrams = dBlobs;
          wikiPhotos = pBlobs;
          renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, true);
        });
      }).catch(e => console.warn("Wiki partial failed:", e));

      // B. Fetch AI Visuals
      Promise.all([
        generateMermaid(topic, "Comprehensive Technical Schematic").then(d => {
          // generateMermaid already strips ```mermaid blocks, just clean up
          const code = (d || `graph TD\nA["${topic}"] --> B["Properties & Characteristics"]\nB --> C["Applications"]\nB --> D["Types / Classification"]\nA --> E["Key Equations"]\nA --> F["Industrial Relevance"]`).trim();
          aiDiagrams = [code];
          if (output.dataset.currentTopic === topic) renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, true);
        }).catch(() => {
          // Always show a local fallback diagram
          aiDiagrams = [`graph TD\nA["${topic}"] --> B["Core Concepts"]\nB --> C["Theory"]\nB --> D["Applications"]\nC --> E["Fundamental Principles"]\nD --> F["Industrial Use"]\nD --> G["Research Areas"]`];
          if (output.dataset.currentTopic === topic) renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, true);
        }),
        generateOptimizedImagePrompt(topic, "scientific mathematical graph").then(async (p) => {
          const url = await generateImage(p || `Scientific plot of ${topic}`);
          aiScientificGraph = url; // Use URL immediately
          if (output.dataset.currentTopic === topic) renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, true);

          // Background: fetch as blob (optional refinement)
          fetchImageAsBlob(url).then(blob => {
            if (blob && output.dataset.currentTopic === topic) {
              aiScientificGraph = blob;
              renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, true);
            }
          });
        }),
        Promise.all([
          generateOptimizedImagePrompt(topic, "industrial application"),
          generateOptimizedImagePrompt(topic, "laboratory setup")
        ]).then(async (prompts) => {
          const urls = await Promise.all(prompts.map(p => generateImage(p)));
          aiRealWorldImgUrls = urls; // Use URLs immediately
          if (output.dataset.currentTopic === topic) renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, false);

          // Background: fetch as blobs
          Promise.all(urls.map(u => fetchImageAsBlob(u).catch(() => u))).then(blobs => {
            if (output.dataset.currentTopic === topic) {
              aiRealWorldImgUrls = blobs;
              renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, false);
            }
          });
        })
      ]).catch(err => {
        console.warn("AI visuals partial failure:", err);
        if (output.dataset.currentTopic === topic) renderFullUI(notesHTML, aiDiagrams, aiScientificGraph, aiRealWorldImgUrls, wikiDiagrams, wikiPhotos, false);
      });

      return; // Early return as renderFullUI handles the output
    } catch (criticalError) {
      console.error("Critical Notes System Failure:", criticalError);
      notesHTML = generateLocalNotes(course, unit, topic, level);
    }
  } else {
    notesHTML = generateLocalNotes(course, unit, topic, level);
  }

  // Define the main rendering logic as an internal helper to allow re-rendering
  function renderFullUI(notes, diagrams, graph, realWorld, wikiDiagrams = [], wikiPhotos = [], isLoadingVisuals = false) {
    output.innerHTML = `
      <div class="notes-content animate-slide" id="printable-notes" style="opacity: 1 !important; visibility: visible !important; min-height: 50vh;">
        <div class="syllabus-header" style="flex-wrap: wrap; gap: 8px;">
          <div class="sh-item"><span class="sh-label">Course:</span><span class="sh-value">${course.code} – ${course.title}</span></div>
          <span class="sh-sep">|</span>
          <div class="sh-item"><span class="sh-label">Unit ${unit.num}:</span><span class="sh-value">${unit.title}</span></div>
          <span class="sh-sep">|</span>
          <div class="sh-item"><span class="sh-label">Topic:</span><span class="sh-value">${topic}</span></div>
          <span class="sh-sep">|</span>
          <div class="sh-item"><span class="badge badge-cyan">${levelLabel}</span></div>
          <button id="bookmark-topic-btn" class="btn btn-ghost btn-sm" style="margin-left:auto; font-size: 1rem; padding: 4px 10px;"
            data-bookmarked="${isBookmarked(course.code, unit.num, topic)}">
            ${isBookmarked(course.code, unit.num, topic) ? '★ Bookmarked' : '☆ Bookmark'}
          </button>
        </div>
  
        <div class="callout callout-success" style="margin-bottom: 24px;">
          <div class="callout-icon">📚</div>
          <div>
            <strong>Direct Study Material Links</strong>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;">
              <a href="https://www.google.com/search?q=site:nptel.ac.in+${encodeURIComponent(topic)}" target="_blank" class="btn btn-sm btn-ghost" style="border:1px solid var(--border-color); flex:1; min-width:120px; font-size:0.75rem;">🎓 NPTEL Notes</a>
              <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(topic + ' PSG Tech PSGCT ' + course.title)}" target="_blank" class="btn btn-sm btn-ghost" style="border:1px solid var(--border-color); flex:1; min-width:120px; font-size:0.75rem;">▶ PSGCT Lectures</a>
              <a href="https://www.google.com/search?q=${encodeURIComponent(topic + ' ' + (books.textbooks[0] || ' textbook'))}+pdf" target="_blank" class="btn btn-sm btn-ghost" style="border:1px solid var(--border-color); flex:1; min-width:120px; font-size:0.75rem;">📂 Ref. Material PDF</a>
            </div>
          </div>
        </div>

        ${typeof marked !== 'undefined' ? marked.parse(notes) : notes}
  
        ${(isLoadingVisuals || diagrams.length > 0 || graph || wikiDiagrams.length > 0) ? `
        <h2>📖 Encyclopedic Graphical Analysis</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 24px;">
            ${isLoadingVisuals ? `
              <div class="card-premium shimmer" style="min-height:250px; border:1px solid var(--accent-purple-dim);"></div>
              <div class="card-premium shimmer" style="min-height:250px; border:1px solid var(--accent-amber-dim);"></div>
              <div class="card-premium shimmer" style="min-height:250px; border:1px solid var(--accent-cyan-dim);"></div>
            ` : ''}

            ${diagrams.map((diag) => `
            <div class="card-premium" style="padding:16px; background: #0d1117; display:flex; flex-direction:column; align-items:center; border: 1px solid var(--accent-purple);">
                <strong style="margin-bottom:12px; font-size:0.85rem; color:var(--accent-purple);">Encyclopedic Schematic</strong>
                <div class="mermaid" style="width: 100%; display:flex; justify-content:center;">
                  ${diag}
                </div>
                <a href="https://www.google.com/search?q=${encodeURIComponent(topic + ' diagram schematic')}&tbm=isch" target="_blank" style="font-size:0.7rem; color:var(--text-tertiary); margin-top:8px; text-decoration:none;">🔍 Search Diagrams on Google</a>
            </div>`).join('')}
            
            ${graph ? `
            <div class="card-premium" style="padding:16px; background: #0d1117; display:flex; flex-direction:column; align-items:center; border: 1px solid var(--accent-amber);">
                <strong style="margin-bottom:12px; font-size:0.85rem; color:var(--accent-amber);">Encyclopedic Data Plot</strong>
                <div class="img-container shimmer" style="width:100%; position:relative; aspect-ratio: 16/9; border-radius:8px; overflow:hidden; background: white;">
                  <img src="${graph}" alt="Scientific Graph" style="width:100%; height:100%; display:block; object-fit: contain;"
                    onerror="this.onerror=null; this.src='https://placehold.co/800x450/0d1117/white?text=Image+Unavailable';">
                </div>
                <a href="https://www.google.com/search?q=${encodeURIComponent(topic + ' graph plot data')}&tbm=isch" target="_blank" style="font-size:0.7rem; color:var(--text-tertiary); margin-top:8px; text-decoration:none;">📊 View Scientific Graphs</a>
            </div>` : ''}
  
            ${wikiDiagrams.map((url, idx) => `
            <div class="card-premium" style="padding:16px; background: #0d1117; display:flex; flex-direction:column; align-items:center; border: 1px solid var(--accent-cyan);">
                <strong style="margin-bottom:12px; font-size:0.85rem; color:var(--accent-cyan);">📊 Wikipedia Diagram ${idx + 1}</strong>
                <div class="img-container shimmer" style="width:100%; position:relative; aspect-ratio: 16/9; border-radius:8px; overflow:hidden; background: white;">
                  <img src="${url}" alt="Wikipedia Diagram" style="width:100%; height:100%; display:block; object-fit: contain;"
                    onerror="this.style.display='none'">
                </div>
                <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}" target="_blank" style="font-size:0.7rem; color:var(--text-tertiary); margin-top:8px; text-decoration:none;">🏛️ View Original Wiki Ref</a>
            </div>`).join('')}
        </div>` : ''}
  
        ${(isLoadingVisuals || realWorld.length > 0 || wikiPhotos.length > 0) ? `
        <h2>🌍 Real-World Industrial Lab</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 24px;">
            ${wikiPhotos.map((url, idx) => `
            <div class="card-premium" style="padding:16px; background: #0d1117; display:flex; flex-direction:column; align-items:center; border: 1px solid var(--accent-cyan);">
                <strong style="margin-bottom:12px; font-size:0.85rem; color:var(--accent-cyan);">🌍 Wikipedia Example ${idx + 1}</strong>
                <div class="img-container shimmer" style="width:100%; position:relative; aspect-ratio: 1/1; border-radius:8px; overflow:hidden; background: #1a1a1a;">
                  <img src="${url}" alt="Wikipedia Example" style="width:100%; height:100%; display:block; object-fit: cover; transition: transform 0.3s ease;"
                    onerror="this.style.display='none'">
                </div>
                <a href="https://www.google.com/search?q=${encodeURIComponent(topic + ' real world industrial image')}&tbm=isch" target="_blank" style="font-size:0.7rem; color:var(--text-tertiary); margin-top:8px; text-decoration:none;">🖼️ Search More Examples</a>
            </div>`).join('')}
  
            ${realWorld.map((url, idx) => `
            <div class="card-premium" style="padding:16px; background: #0d1117; display:flex; flex-direction:column; align-items:center; border: 1px solid var(--accent-amber);">
                <strong style="margin-bottom:12px; font-size:0.85rem; color:var(--accent-amber);">AI Industrial Illustration ${idx + 1}</strong>
                <div class="img-container shimmer" style="width:100%; position:relative; aspect-ratio: 1/1; border-radius:8px; overflow:hidden;">
                  <img src="${url}" alt="${topic}" style="width:100%; height:100%; display:block; object-fit: cover; transition: transform 0.3s ease;" 
                    onerror="this.src='https://placehold.co/600x600/0d1117/white?text=Image+Unavailable'; this.classList.add('error-placeholder')">
                </div>
            </div>`).join('')}
        </div>` : ''}
  
        <div class="card-premium" style="padding:16px; background: #0d1117; display:flex; flex-direction:column; align-items:center; border: 1px solid #ff0000; margin-bottom: 24px;">
            <strong style="margin-bottom:12px; font-size:0.85rem; color:#fc8174;">Recommended Video Lecture</strong>
            <div class="visual-slot" data-type="video" data-query="${topic} ${course.title}" style="width:100%;">
              <div style="text-align:center; padding:20px; color:var(--text-tertiary); font-style:italic;">Initializing video link...</div>
            </div>
        </div>
  
        ${crossLinks.length > 0 ? `
          <h2>🔗 Connections to Other Courses</h2>
          <div class="chip-list">
            ${crossLinks.map(cl => `<div class="chip">📎 ${cl}</div>`).join('')}
          </div>` : ''}
  
        <h2>🌐 Interactive Reference Links</h2>
        <div class="chip-list" style="margin-bottom:20px;">
          <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}" target="_blank" class="chip" style="text-decoration:none; background:var(--bg-secondary); border:1px solid var(--border-color); cursor:pointer;">
            🏛️ Wikipedia: ${topic}
          </a>
          <a href="https://www.google.com/search?q=${encodeURIComponent(topic)}+study+material+notes" target="_blank" class="chip" style="text-decoration:none; background:var(--bg-secondary); border:1px solid var(--border-color); cursor:pointer;">
            🔍 Google Search: ${topic}
          </a>
          ${books.textbooks.slice(0, 2).map(b => `
            <a href="https://www.google.com/search?q=${encodeURIComponent(b.split(',')[0] + ' ' + b.split(',')[1] + ' ' + topic)}" target="_blank" class="chip" style="text-decoration:none; background:var(--bg-secondary); border:1px solid var(--border-color); cursor:pointer;">
              📖 Ref: ${b.split(',')[0]}
            </a>
          `).join('')}
        </div>

        <h2>📚 Prescribed Syllabus Textbooks</h2>
        <ul style="font-size:0.9rem; line-height:1.6; color:var(--text-secondary);">
          ${books.textbooks.map(b => `<li><strong>${b.split(',')[0]}</strong> — ${b.split(',').slice(1).join(',').trim()}</li>`).join('')}
        </ul>
        ${books.references.length > 0 ? `
          <div style="margin-top:16px;">
            <strong style="font-size:0.85rem; color:var(--text-tertiary);">Additional References:</strong>
            <ul style="font-size:0.8rem; margin-top:8px; color:var(--text-tertiary);">
              ${books.references.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>` : ''}
      </div>`;

    // Wire bookmark button
    output.querySelector('#bookmark-topic-btn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const added = toggleBookmark(course.code, course.title, unit.num, unit.title, topic);
      btn.dataset.bookmarked = added;
      btn.innerHTML = added ? '\u2605 Bookmarked' : '\u2606 Bookmark';
      btn.style.color = added ? 'var(--accent-amber)' : '';
    });
    if (isBookmarked(course.code, unit.num, topic)) {
      const btn = output.querySelector('#bookmark-topic-btn');
      if (btn) btn.style.color = 'var(--accent-amber)';
    }

    setTimeout(() => {
      if (window.mermaid) {
        try {
          // Force re-run on specific container
          window.mermaid.run({
            querySelector: '.mermaid',
            suppressErrors: true
          });
        } catch (e) {
          console.warn("Mermaid re-render suppressed:", e);
        }
      }
      renderVisuals();
    }, 200);
  }

  // Final render for non-AI mode (local notes)
  if (!useAI) renderFullUI(notesHTML, [], null, [], null, [], false);
}

// Visual generation utilities removed as AI visuals handle this now.



export function renderVisuals() {
  document.querySelectorAll('.visual-slot').forEach(slot => {
    const query = slot.dataset.query;
    const type = slot.dataset.type;

    if (type === 'video') {
      const ytQ = encodeURIComponent(query + ' lecture explanation');
      const ytUrl = `https://www.youtube.com/results?search_query=${ytQ}`;
      slot.innerHTML = `
        <div style="border-radius:12px; overflow:hidden; border:1px solid var(--border-color); background:var(--bg-tertiary);">
          <a href="${ytUrl}" target="_blank"
             style="display:flex; align-items:center; gap:14px; padding:14px 16px; background:linear-gradient(135deg,#ff000022,#ff000011); text-decoration:none; border-bottom:1px solid var(--border-color);">
            <div style="font-size:2.5rem; flex-shrink:0;">▶</div>
            <div>
              <div style="font-weight:700; font-size:0.95rem; color:#fc8174;">Watch on YouTube</div>
              <div style="font-size:0.78rem; color:var(--text-secondary); margin-top:2px;">${query.substring(0, 60)} — educational lecture</div>
            </div>
          </a>
          <div style="display:flex; gap:10px; padding:12px 16px;">
            <a href="${ytUrl}" target="_blank"
               style="flex:1; text-align:center; padding:10px; background:#ff0000; color:#fff; border-radius:8px; text-decoration:none; font-size:0.85rem; font-weight:600;">
              ▶ Search YouTube
            </a>
            <a href="https://www.google.com/search?q=${encodeURIComponent(query)}+site:youtube.com" target="_blank"
               style="flex:1; text-align:center; padding:10px; background:var(--bg-secondary); color:var(--text-primary); border-radius:8px; text-decoration:none; font-size:0.85rem; border:1px solid var(--border-color);">
              🔍 Google Videos
            </a>
          </div>
        </div>`;
    }
  });
}

