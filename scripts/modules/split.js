// Wraps every word of a heading in an overflow mask so it can rise into place.
// Runs only after the text is already in the HTML, so the copy never depends on JS.
const STAGGER = 70; // ms between words

function initSplit() {
  document.querySelectorAll('[data-rise]').forEach((el) => {
    if (el.dataset.split === 'done') return;
    let i = 0;
    const wrapWords = (node) => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
        const mask = document.createElement('span');
        mask.className = 'w-mask';
        const word = document.createElement('span');
        word.className = 'w';
        word.textContent = part;
        word.style.transitionDelay = `${i * STAGGER}ms`;
        i += 1;
        mask.appendChild(word);
        frag.appendChild(mask);
      });
      node.textContent = '';
      node.appendChild(frag);
    };
    [...el.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        if (!node.textContent.trim()) return;
        const span = document.createElement('span');
        span.textContent = node.textContent;
        el.replaceChild(span, node);
        wrapWords(span);
      } else if (node.nodeType === 1 && node.nodeName !== 'BR') {
        wrapWords(node);
      }
    });
    el.dataset.split = 'done';
  });
}
