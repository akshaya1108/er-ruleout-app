import { escHtml, iconHtml } from './icons.js';

function renderSeverityBadge(severity) {
  if (severity === 'CRITICAL') {
    return `<span class="sev-badge is-critical">${iconHtml('shield-alert', 'icon-xs')} CRITICAL</span>`;
  }
  if (severity === 'URGENT') {
    return `<span class="sev-badge is-urgent">${iconHtml('triangle-alert', 'icon-xs')} URGENT</span>`;
  }
  return `<span class="sev-badge is-standard">STANDARD</span>`;
}

export function renderDDPane({ patient, evalResult, sortBy, aiState, uiState }) {
  const { results, ruledOutResults = [], counts, phys } = evalResult;
  const hasCC = Boolean(patient.chiefComplaint);
  const showRuledOut = Boolean(uiState?.showRuledOut);

  return `
    <div class="pane-scroll">
      <!-- Top Control & Summary Bar -->
      <section class="dd-summary-bar card">
        <div class="dd-counts-row">
          <div class="dd-count-chip is-crit">
            <strong>${counts.critical}</strong>
            <span>Critical</span>
          </div>
          <div class="dd-count-chip is-urg">
            <strong>${counts.urgent}</strong>
            <span>Urgent</span>
          </div>
          <div class="dd-count-chip is-high">
            <strong>${counts.high}</strong>
            <span>High Match</span>
          </div>
        </div>

        <div class="dd-toolbar">
          <div class="sort-seg" role="group" aria-label="Sort differentials">
            <button type="button" class="sort-btn ${sortBy === 'severity' ? 'is-active' : ''}" data-action="set-sort" data-sort="severity">
              Worst-First (Severity)
            </button>
            <button type="button" class="sort-btn ${sortBy === 'likelihood' ? 'is-active' : ''}" data-action="set-sort" data-sort="likelihood">
              Best Match First
            </button>
          </div>

          <button type="button" class="ai-consult-btn ${aiState.loading ? 'is-loading' : ''}" data-action="run-ai-consult" ${aiState.loading ? 'disabled' : ''}>
            ${iconHtml('sparkles', 'icon-sm')}
            <span>${aiState.loading ? 'Consulting...' : 'AI Consult'}</span>
          </button>
        </div>

        <div class="likelihood-legend">
          <span class="legend-item"><i class="dot dot-high"></i> High Likelihood</span>
          <span class="legend-item"><i class="dot dot-moderate"></i> Moderate / Possible</span>
          <span class="legend-item"><i class="dot dot-low"></i> Low — Must Rule Out</span>
        </div>
      </section>

      ${
        phys.abgSummary
          ? `<div class="abg-banner-card">
               ${iconHtml('flask-conical', 'icon-sm')}
               <span><strong>VBG/ABG:</strong> ${escHtml(phys.abgSummary)}</span>
             </div>`
          : ''
      }

      <!-- Hybrid Gemini AI Consult Result Panel -->
      ${
        aiState.error
          ? `<div class="ai-card is-error">
               <div class="ai-card-head">
                 <span>${iconHtml('triangle-alert', 'icon-sm')} AI Consult Unavailable</span>
                 <button type="button" class="link-btn" data-action="clear-ai">Dismiss</button>
               </div>
               <p class="ai-err-text">${escHtml(aiState.error)}</p>
             </div>`
          : ''
      }

      ${
        patient.aiConsult
          ? `<section class="ai-card">
               <div class="ai-card-head">
                 <div class="ai-title">${iconHtml('sparkles', 'icon-sm')} Gemini Second Opinion <span class="ai-badge">Online Hybrid</span></div>
                 <button type="button" class="link-btn" data-action="clear-ai">Hide</button>
               </div>
               <p class="ai-summary">${escHtml(patient.aiConsult.clinical_summary)}</p>

               ${
                 patient.aiConsult.critical_alerts?.length
                   ? `<div class="ai-sub">
                        <strong>Critical Alerts:</strong>
                        <ul>${patient.aiConsult.critical_alerts.map((a) => `<li>${escHtml(a)}</li>`).join('')}</ul>
                      </div>`
                   : ''
               }

               <div class="ai-dd-list">
                 ${(patient.aiConsult.differentials || [])
                   .map((d) => {
                     const likCls = d.likelihood === 'HIGH' ? 'high' : d.likelihood === 'MODERATE' ? 'moderate' : 'low';
                     return `
                       <div class="ai-dd-item likelihood-${likCls}">
                         <div class="ai-dd-top">
                           <strong>${escHtml(d.name)}</strong>
                           <div class="ai-dd-badges">
                             ${renderSeverityBadge(d.severity)}
                             <span class="lik-pill is-${likCls}">${escHtml(d.likelihood)}</span>
                           </div>
                         </div>
                         <p>${escHtml(d.rationale)}</p>
                         ${
                           d.key_tests?.length
                             ? `<div class="ai-tests">Check: ${d.key_tests.map((t) => `<span>${escHtml(t)}</span>`).join('')}</div>`
                             : ''
                         }
                       </div>
                     `;
                   })
                   .join('')}
               </div>

               ${
                 patient.aiConsult.blind_spots?.length
                   ? `<div class="ai-blindspots">
                        <strong>High-Yield Blind Spots to Check:</strong>
                        <ul>${patient.aiConsult.blind_spots.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>
                      </div>`
                   : ''
               }
             </section>`
          : ''
      }

      <!-- Deterministic Horses-Only Differentials List -->
      ${
        results.length === 0
          ? `<section class="empty-dd-card card">
               ${iconHtml('stethoscope', 'icon-lg')}
               <h3>${
                 ruledOutResults.length > 0
                   ? 'All Active Differentials Ruled Out'
                   : hasCC
                   ? 'No Active Matches Yet'
                   : 'Select a Chief Complaint or Abnormal Vital'
               }</h3>
               <p>${
                 ruledOutResults.length > 0
                   ? `You have ruled out ${ruledOutResults.length} differential(s). Expand Ruled Out below to restore any diagnosis, or update inputs on Pane 1.`
                   : 'Swipe left or tap <strong>1. Clinical Input</strong> to select a chief complaint, abnormal vitals, ECG, or VBG/ABG values. High-acuity adult ER differentials will populate live as you tap.'
               }</p>
               <button type="button" class="primary-btn" data-action="switch-pane" data-pane="0">Go to Clinical Input</button>
             </section>`
          : `<div class="dd-list">
               ${results
                 .map((dd) => {
                   const likCls = dd.likelihoodTier.toLowerCase();
                   const checkedCount = (patient.checkedWorkups?.[dd.id] || []).length;
                   const totalTests = (dd.tests?.physical?.length || 0) + (dd.tests?.ancillary?.length || 0);
                   return `
                     <article class="dd-card likelihood-${likCls}">
                       <button type="button" class="dd-card-main" data-action="open-disease" data-disease-id="${escHtml(dd.id)}">
                         <div class="dd-card-top">
                           <div class="dd-badges-row">
                             ${renderSeverityBadge(dd.severity)}
                             <span class="lik-pill is-${likCls}">${escHtml(dd.likelihoodLabel)}</span>
                             ${dd.crossTriggered ? '<span class="cross-badge">Cross-Trigger</span>' : ''}
                           </div>
                           <span class="dd-score-num">${dd.score}%</span>
                         </div>

                         <h3 class="dd-name">${escHtml(dd.name)}</h3>
                         <p class="dd-short-desc">${escHtml(dd.summary)}</p>

                         ${
                           dd.matchedReasons.length
                             ? `<div class="dd-match-chips">
                                  ${dd.matchedReasons
                                    .map(
                                      (m) => `<span class="match-tag ${m.redFlag ? 'is-rf' : ''}">+${escHtml(m.label)}</span>`
                                    )
                                    .join('')}
                                </div>`
                             : '<div class="dd-match-empty">Anchored by chief complaint — rule out early</div>'
                         }
                       </button>

                       <div class="dd-card-footer">
                         <button type="button" class="workup-link-btn" data-action="open-disease" data-disease-id="${escHtml(dd.id)}">
                           <span class="workup-progress">
                             ${iconHtml('circle-check', 'icon-xs')}
                             ${checkedCount > 0 ? `${checkedCount}/${totalTests} checks done` : `${totalTests} tests & red flags`}
                           </span>
                         </button>
                         <button type="button" class="rule-out-btn" data-action="rule-out-dd" data-disease-id="${escHtml(dd.id)}" title="Mark this diagnosis as ruled out">
                           ${iconHtml('x', 'icon-xs')}
                           <span>Rule Out</span>
                         </button>
                       </div>
                     </article>
                   `;
                 })
                 .join('')}
             </div>`
      }

      ${
        ruledOutResults.length > 0
          ? `<section class="ruled-out-card card">
               <button type="button" class="ruled-out-toggle" data-action="toggle-ruled-out-list" aria-expanded="${showRuledOut}">
                 <span>${iconHtml('circle-check', 'icon-sm')} Ruled Out (${ruledOutResults.length})</span>
                 ${iconHtml(showRuledOut ? 'chevron-down' : 'chevron-right', 'icon-sm')}
               </button>
               ${
                 showRuledOut
                   ? `<div class="ruled-out-list">
                        ${ruledOutResults
                          .map(
                            (dd) => `
                              <div class="ruled-out-row">
                                <button type="button" class="ruled-out-name-btn" data-action="open-disease" data-disease-id="${escHtml(dd.id)}">
                                  <span class="sev-badge is-${dd.severity.toLowerCase()}">${escHtml(dd.severity)}</span>
                                  <span>${escHtml(dd.name)}</span>
                                </button>
                                <button type="button" class="restore-dd-btn" data-action="restore-dd" data-disease-id="${escHtml(dd.id)}">
                                  ${iconHtml('rotate-ccw', 'icon-xs')}
                                  <span>Restore</span>
                                </button>
                              </div>
                            `
                          )
                          .join('')}
                      </div>`
                   : ''
               }
             </section>`
          : ''
      }
    </div>
  `;
}
