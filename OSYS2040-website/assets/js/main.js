'use strict';
const printButton = document.getElementById('print-workplan');
if (printButton) printButton.addEventListener('click', () => window.print());
