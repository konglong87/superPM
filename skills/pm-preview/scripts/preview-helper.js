(function() {
  const WS_URL = 'ws://' + window.location.host;
  let ws = null;
  let eventQueue = [];
  let currentDoc = null;
  let docTree = [];
  let renderTurn = 0;
  let diagramId = 0;
  let mermaidReady = null;

  // ========== WebSocket ==========

  function connect() {
    ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      eventQueue.forEach(e => ws.send(JSON.stringify(e)));
      eventQueue = [];
    };

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.type === 'reload') {
        // Refresh the document tree and re-render current doc
        refreshDocTree().then(() => {
          if (currentDoc) {
            loadDocument(currentDoc, false);
          }
        });
      }
    };

    ws.onclose = () => {
      setTimeout(connect, 1000);
    };
  }

  // ========== Document Tree ==========

  async function refreshDocTree() {
    try {
      const resp = await fetch('/api/docs');
      docTree = await resp.json();
      renderDocTree(docTree);
      updateDocCount(docTree);
    } catch (e) {
      document.getElementById('doc-tree').innerHTML =
        '<div class="sidebar-empty">Failed to load documents</div>';
    }
  }

  function countDocs(nodes) {
    let count = 0;
    for (const node of nodes) {
      if (node.children) {
        count += countDocs(node.children);
      } else {
        count++;
      }
    }
    return count;
  }

  function updateDocCount(tree) {
    const count = countDocs(tree);
    const el = document.getElementById('doc-count');
    if (el) el.textContent = '(' + count + ')';
  }

  function renderDocTree(tree) {
    const container = document.getElementById('doc-tree');
    if (!tree || tree.length === 0) {
      container.innerHTML = '<div class="sidebar-empty">No documents found in docs/</div>';
      return;
    }

    container.innerHTML = '';
    for (const node of tree) {
      renderTreeNode(node, container, 0);
    }
  }

  function renderTreeNode(node, parent, depth) {
    if (node.children) {
      // Directory group
      const group = document.createElement('div');
      group.className = 'dir-group';

      const toggle = document.createElement('button');
      toggle.className = 'dir-toggle';
      toggle.innerHTML = '<span class="arrow">▼</span>' + escapeHtml(node.name);
      toggle.onclick = () => {
        toggle.classList.toggle('collapsed');
        children.classList.toggle('collapsed');
      };

      const children = document.createElement('div');
      children.className = 'dir-children';

      for (const child of node.children) {
        renderTreeNode(child, children, depth + 1);
      }

      group.appendChild(toggle);
      group.appendChild(children);
      parent.appendChild(group);
    } else {
      // Document file
      const item = document.createElement('a');
      item.className = 'doc-item';
      item.textContent = node.name.replace(/\.md$/, '');
      item.title = node.path;
      item.href = '#';
      item.dataset.path = node.path;
      item.onclick = (e) => {
        e.preventDefault();
        loadDocument(node.path, true);
      };
      parent.appendChild(item);
    }
  }

  // ========== Document Loading ==========

  async function loadDocument(docPath, scrollToTop) {
    try {
      const resp = await fetch('/api/doc?path=' + encodeURIComponent(docPath));
      if (!resp.ok) {
        throw new Error('Document not found');
      }
      const doc = await resp.json();

      // Render Markdown
      await renderDoc(doc, scrollToTop);
    } catch (e) {
      document.getElementById('content-area').innerHTML =
        '<div class="welcome"><h2>Failed to load document</h2><p>' + escapeHtml(e.message) + '</p></div>';
    }
  }

  async function renderDoc(doc, scrollToTop) {
    currentDoc = doc.path;
    const turn = ++renderTurn;

    // Update sidebar active state
    document.querySelectorAll('.doc-item.active').forEach(el => el.classList.remove('active'));
    const activeItem = document.querySelector('[data-path="' + CSS.escape(doc.path) + '"]');
    if (activeItem) activeItem.classList.add('active');

    // Render content
    const area = document.getElementById('content-area');
    // Fail closed if either local renderer is unavailable; never inject unsanitized HTML.
    if (typeof marked === 'undefined' || typeof DOMPurify === 'undefined') {
      area.textContent = doc.content;
      return;
    }
    const page = document.createElement('div');
    page.className = 'rendered-markdown';
    page.innerHTML = DOMPurify.sanitize(marked.parse(doc.content));
    // Draw diagrams before swapping the page in, so a live reload neither flickers nor jumps.
    await renderDiagrams(page);
    if (turn !== renderTurn) return; // a newer document or save has taken over
    area.replaceChildren(page);

    if (scrollToTop) {
      document.querySelector('.main').scrollTop = 0;
    }
  }

  // ========== Diagrams ==========

  // Mermaid is large, so it is only loaded for documents that contain a diagram.
  function loadMermaid() {
    if (!mermaidReady) {
      mermaidReady = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '/vendor/mermaid.min.js';
        script.onload = () => resolve(window.mermaid);
        script.onerror = () => reject(new Error('mermaid failed to load'));
        document.head.appendChild(script);
      });
      mermaidReady.catch(() => { mermaidReady = null; });
    }
    return mermaidReady;
  }

  async function renderDiagrams(page) {
    const blocks = page.querySelectorAll('pre > code.language-mermaid');
    if (blocks.length === 0) return;
    let mermaid;
    try {
      mermaid = await loadMermaid();
    } catch {
      return; // the diagram source stays readable as a code block
    }
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict', // documents are untrusted: no scripts or click handlers in diagrams
      suppressErrorRendering: true,
      theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'default'
    });
    for (const code of blocks) {
      const box = document.createElement('div');
      try {
        const { svg } = await mermaid.render('diagram-' + (++diagramId), code.textContent);
        box.className = 'diagram';
        box.innerHTML = svg;
        code.parentElement.replaceWith(box);
      } catch {
        box.className = 'diagram-error';
        box.textContent = '这张流程图的写法有误，画不出来，先显示原文：';
        code.parentElement.before(box);
      }
    }
  }

  // ========== Utilities ==========

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ========== Expose API ==========

  window.superpm = {
    refresh: refreshDocTree,
    loadDoc: loadDocument,
    getTree: () => docTree
  };

  // ========== Init ==========

  // Use pre-loaded tree for instant first render (no fetch needed)
  if (typeof DOC_TREE !== 'undefined' && DOC_TREE.length > 0) {
    docTree = DOC_TREE;
    renderDocTree(docTree);
    updateDocCount(docTree);
  }

  connect();
})();