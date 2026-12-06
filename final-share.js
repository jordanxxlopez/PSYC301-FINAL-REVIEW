'use strict';
// Shared copy of the PSYC301 Study Studio: Module IV (the cumulative final) only.
// No Goldstein test bank (its files are not in this copy), only Versions 25, 26 and 27 of the notes,
// and a smaller set of tools. Progress is kept in this browser under its own storage keys.
(() => {
 const VERSIONS = ['25', '26', '27'], DEFAULT = '27';
 const VIEWS = new Set(['home', 'module', 'quiz', 'm2first', 'm2bytopic', 'm2guide', 'm2review', 'm2core', 'm2experiments', 'm2videos', 'm2test', 'm2missed', 'm2coreExpanded', 'm2experimentsExpanded']);
 const inFourth = id => Boolean(window.PsycModule4?.has(Number(id)));

 // Every collection starts on Version 27; any other saved choice is moved back to an allowed one.
 const tidyVersions = () => {
  const v = state.explanationVersions && typeof state.explanationVersions === 'object' ? state.explanationVersions : (state.explanationVersions = {});
  for (const m of M) if (inFourth(m.id) && !VERSIONS.includes(String(v[m.id]))) v[m.id] = DEFAULT;
 };

 // After each render: keep only Versions 25 to 27 in every dropdown, and remove links to tools this copy leaves out.
 const tidyPage = () => {
  document.querySelectorAll('select[data-explanation-version]').forEach(select => {
   select.querySelectorAll('option').forEach(o => { if (o.value && !VERSIONS.includes(o.value)) o.remove(); });
  });
  document.querySelectorAll('[data-course-switcher], [data-psyc-open-module], .course-module-buttons, [aria-label="Course modules"]').forEach(el => el.remove());
  document.querySelectorAll('#sidebar [data-view], #content [data-view]').forEach(b => { if (!VIEWS.has(b.dataset.view)) b.remove(); });
  document.querySelectorAll('#content .grid > .card').forEach(card => { if (!card.querySelector('button')) card.remove(); });
  const home = document.querySelector('#workspaceNav [data-view="home"]');
  if (home) home.textContent = 'Overview';
  const label = document.querySelector('#workspaceNav .label');
  if (label) label.textContent = 'Cumulative final';
  const heading = document.querySelector('.topbar > div > small');
  if (heading) heading.textContent = 'PSYC301 / CUMULATIVE FINAL';
 };

 const previousRender = render;
 render = function () {
  if (!VIEWS.has(view) || (view === 'module' && !inFourth(selected))) view = 'home';
  tidyVersions();
  const result = previousRender.apply(this, arguments);
  tidyPage();
  return result;
 };

 document.title = 'PSYC301 · Cumulative final · Study Studio';
 const style = document.createElement('style');
 style.textContent = '[data-course-switcher],.course-module-buttons,[aria-label="Course modules"]{display:none!important}';
 document.head.appendChild(style);
 window.PSYC301_SHARE = {versions: VERSIONS};
 if (window.PsycCourseFocus) window.PsycCourseFocus.open(4); else { view = 'home'; render(); }
})();
