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

// Copy buttons on code blocks, and the documentation menu folded on narrow screens. Without JavaScript, code blocks
// have no button and the menu stays open: nothing else depends on this file.
(function () {
  'use strict';

  // A shell session (commands after a "$ " prompt, with their output) copies its commands only, without the prompt:
  // the lines after a prompt, and those that continue them (after a line ending with a backslash).
  function textToCopy(code) {
    var text = code.innerText;
    if (code.getAttribute('data-lang') !== 'console') return text;
    var commands = [];
    var continued = false;
    text.split('\n').forEach(function (line) {
      if (line.indexOf('$ ') === 0) line = line.slice(2);
      else if (!continued) return;
      commands.push(line);
      continued = /\\$/.test(line);
    });
    return commands.join('\n') + '\n';
  }

  function addCopyButtons() {
    if (!navigator.clipboard) return;
    document.querySelectorAll(':is(article, .landing) pre > code').forEach(function (code) {
      var pre = code.parentElement;
      if (pre.classList.contains('mermaid')) return;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy';
      button.textContent = 'Copy';
      button.addEventListener('click', function () {
        navigator.clipboard.writeText(textToCopy(code)).then(function () {
          button.textContent = 'Copied';
          setTimeout(function () { button.textContent = 'Copy'; }, 1500);
        });
      });
      pre.classList.add('has-copy');
      pre.appendChild(button);
    });
  }

  function foldMenu() {
    var menu = document.querySelector('details.sidebar-menu');
    if (menu && window.matchMedia('(max-width: 900px)').matches) menu.removeAttribute('open');
  }

  document.addEventListener('DOMContentLoaded', function () {
    addCopyButtons();
    foldMenu();
  });
})();
