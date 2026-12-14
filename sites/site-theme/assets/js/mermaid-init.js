/*
 * =========================================================================
 *
 *   Copyright (c) 2026 Arxila OSS (https://arxila.io)
 *
 *   Licensed under the Apache License, Version 2.0 (the "License");
 *   you may not use this file except in compliance with the License.
 *   You may obtain a copy of the License at
 *
 *       http://www.apache.org/licenses/LICENSE-2.0
 *
 *   Unless required by applicable law or agreed to in writing, software
 *   distributed under the License is distributed on an "AS IS" BASIS,
 *   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
 *   implied. See the License for the specific language governing
 *   permissions and limitations under the License.
 *
 * =========================================================================
 */

// Draws the page's Mermaid diagrams (pre.mermaid) with the theme's colours, read from the CSS variables. Mermaid
// itself is static/site-theme/mermaid/mermaid.min.js (see README.md, "Mermaid").
document.addEventListener('DOMContentLoaded', function () {
  'use strict';
  if (!window.mermaid) return;
  var css = getComputedStyle(document.documentElement);
  function v(name) { return css.getPropertyValue(name).trim(); }
  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    fontFamily: getComputedStyle(document.body).fontFamily,
    // Labels wrap at 320 pixels, not Mermaid's 120: paths such as ~/.claude/agents/acme-reviewer.md stay on one line,
    // and a diagram's own <br> decide where they break.
    flowchart: { wrappingWidth: 320 },
    themeVariables: {
      darkMode: true,
      background: v('--bg'),
      mainBkg: v('--surface'),
      primaryColor: v('--surface'),
      primaryTextColor: v('--text'),
      primaryBorderColor: v('--accent'),
      secondaryColor: v('--border'),
      tertiaryColor: v('--bg'),
      lineColor: v('--muted'),
      textColor: v('--text'),
      nodeBorder: v('--accent'),
      clusterBkg: v('--bg'),
      clusterBorder: v('--border'),
      edgeLabelBackground: v('--bg'),
      titleColor: v('--text')
    }
  });
  // Each diagram can shrink to fit the column, but only down to 70% of its size, so that labels stay readable; below
  // that, it keeps this minimum width and its box scrolls sideways (pre.mermaid in site-theme.css), starting at its
  // middle, where diagrams drawn from top to bottom have their first box.
  window.mermaid.run({ querySelector: 'pre.mermaid' }).then(function () {
    document.querySelectorAll('pre.mermaid svg').forEach(function (svg) {
      var box = svg.viewBox && svg.viewBox.baseVal;
      if (!box || !box.width) return;
      svg.style.minWidth = Math.round(box.width * 0.7) + 'px';
      var pre = svg.closest('pre.mermaid');
      if (pre.scrollWidth > pre.clientWidth) pre.scrollLeft = (pre.scrollWidth - pre.clientWidth) / 2;
    });
  });
});
