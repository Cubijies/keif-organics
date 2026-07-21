/* ==========================================================================
   Keif Organics · markdown.js — Renderer markdown propio con soporte:
   - Encabezados H1-H4
   - Tablas con alineación
   - Listas ordenadas/no ordenadas (anidadas)
   - Blockquotes (multi-línea)
   - Code inline y bloques
   - Bold, italic, strikethrough
   - Links [text](url)
   - Cross-references [TAB-###] [FIG-###] [GLO-35-###] [BIB-37-###]
   - Auto-link E-numbers (E200, E407, etc.)
   - Callouts >! tipo ! contenido
   - Fórmulas LaTeX $...$ y $$...$$ (KaTeX auto-render)
   - HR (---)
   ========================================================================== */

const Markdown = {

  render(md, opts = {}) {
    if (!md) return '';
    let html = String(md);

    // 1. Extraer bloques protegidos (code blocks primero)
    const codeBlocks = [];
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (m, lang, code) => {
      const i = codeBlocks.length;
      codeBlocks.push({ lang, code });
      return `\u0000CODEBLOCK_${i}\u0000`;
    });

    // 2. Escape HTML
    html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // 3. GLOSARIO: detectar entradas [GLO-35-XXX] y formatearlas como tarjetas separadas
    // Patrón: **[GLO-35-001] Término** (English). Definición...
    html = html.replace(/\*\*\[GLO-(\d+-\d+)\]\s+([^*]+)\*\*\s*\(([^)]+)\)\.\s*([^\n]+)/g,
      (m, num, term, eng, def) => {
        return `<div class="glosario-entry"><div class="glosario-term"><span class="code-tag" style="background:var(--proalim-pale);color:var(--proalim)">GLO-${num}</span> ${Utils.escapeHtml(term.trim())} <span class="text-muted text-xs">(${Utils.escapeHtml(eng.trim())})</span></div><div class="glosario-def">${Utils.escapeHtml(def.trim())}</div></div>`;
      });

    // 3b. Cross-references: [TAB-###], [FIG-###], [GLO-35-###], [BIB-37-###], [CALC-##]
    html = html.replace(/\[(TAB-[\w-]+)\]/g, '<a class="xref" data-ref="$1">$1</a>');
    html = html.replace(/\[(FIG-[\w-]+)\]/g, '<a class="xref" data-ref="$1">$1</a>');
    html = html.replace(/\[(GLO-[\w-]+)\]/g, '<a class="xref" data-ref="$1">$1</a>');
    html = html.replace(/\[(BIB-[\w-]+)\]/g, '<a class="xref" data-ref="$1">$1</a>');
    html = html.replace(/\[(CALC-[\w-]+)\]/g, '<a class="xref" data-ref="$1">$1</a>');
    html = html.replace(/\[FT-[\w-]+\]/g, m => `<a class="xref" data-ref="${m.slice(1,-1)}">${m.slice(1,-1)}</a>`);

    // 4. Auto-link E-numbers (E100, E407, E1422, etc.) — solo si no están ya en un enlace
    html = html.replace(/(?<!["\w>])(E\d{3,4})\b/g, (m, e) => {
      return `<a class="e-link" data-e="${e}">${e}</a>`;
    });

    // 5. Tablas GFM (antes que headers para no interferir con |---|)
    html = this._parseTables(html);

    // 6. Encabezados
    html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

    // 7. Línea horizontal
    html = html.replace(/^---+$/gm, '<hr>');
    html = html.replace(/^\*\*\*+$/gm, '<hr>');

    // 8. Callouts especiales: >! tipo ! contenido
    html = html.replace(/^&gt;! (info|pcc|poes|alert|warn|ok) ! (.+)$/gm,
      '<div class="callout callout-$1"><span class="callout-title">$1</span>$2</div>');

    // 9. Blockquotes estándar
    html = this._parseBlockquotes(html);

    // 10. Listas
    html = this._parseLists(html);

    // 11. Bold, italic, strikethrough, code inline
    html = html.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(?<!\w)\*([^*\n]+)\*(?!\w)/g, '<em>$1</em>');
    html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // 12. Links [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    // 13. Párrafos
    html = this._wrapParagraphs(html);

    // 14. Restaurar code blocks
    codeBlocks.forEach((cb, i) => {
      const langClass = cb.lang ? ` class="language-${cb.lang}"` : '';
      const escaped = cb.code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      html = html.replace(`\u0000CODEBLOCK_${i}\u0000`, `<pre><code${langClass}>${escaped}</code></pre>`);
    });

    // 15. Limpiar
    html = html.replace(/<p>\s*<\/p>/g, '');
    html = html.replace(/\n\n+/g, '\n\n');

    return html;
  },

  /* ── Parsear tablas GFM ──────────────────────────────────────── */
  _parseTables(html) {
    return html.replace(/(?:^\|.+?\|\s*\n)+/gm, (table) => {
      const rows = table.trim().split('\n');
      if (rows.length < 2) return table;

      // Detectar fila separadora |---|---| o |:--:|--:|
      let headerRow = rows[0];
      let dataRows = [];
      let alignments = [];

      if (rows[1].match(/^\|[\s:|-]+\|$/)) {
        // Hay fila separadora — extraer alineaciones
        alignments = rows[1].replace(/^\||\|$/g, '').split('|').map(s => {
          s = s.trim();
          if (s.startsWith(':') && s.endsWith(':')) return 'center';
          if (s.endsWith(':')) return 'right';
          return 'left';
        });
        dataRows = rows.slice(2);
      } else {
        dataRows = rows.slice(1);
      }

      const parseRow = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());

      let out = '<div class="tbl-wrap"><table><thead><tr>';
      parseRow(headerRow).forEach((c, i) => {
        const align = alignments[i] ? ` class="${alignments[i]}"` : '';
        out += `<th${align}>${c}</th>`;
      });
      out += '</tr></thead><tbody>';
      dataRows.forEach(r => {
        out += '<tr>';
        parseRow(r).forEach((c, i) => {
          const align = alignments[i] ? ` class="${alignments[i]}"` : '';
          out += `<td${align}>${c}</td>`;
        });
        out += '</tr>';
      });
      out += '</tbody></table></div>';
      return out;
    });
  },

  /* ── Parsear blockquotes (multi-línea contiguas) ─────────────── */
  _parseBlockquotes(html) {
    // Primero restaurar > que escapamos a &gt;
    return html.replace(/(?:^&gt; (.+)$\n?)+/gm, (block) => {
      const lines = block.trim().split('\n').map(l => l.replace(/^&gt; /, ''));
      return '<blockquote>' + lines.join('<br>') + '</blockquote>\n';
    });
  },

  /* ── Parsear listas (ul y ol) ────────────────────────────────── */
  _parseLists(html) {
    // Listas no ordenadas
    html = html.replace(/(?:^- (.+)$\n?)+/gm, (block) => {
      const items = block.trim().split('\n').map(l => l.replace(/^- /, ''));
      return '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>\n';
    });
    // Listas ordenadas
    html = html.replace(/(?:^\d+\. (.+)$\n?)+/gm, (block) => {
      const items = block.trim().split('\n').map(l => l.replace(/^\d+\. /, ''));
      return '<ol>' + items.map(i => `<li>${i}</li>`).join('') + '</ol>\n';
    });
    return html;
  },

  /* ── Envolver líneas sueltas en <p> ──────────────────────────── */
  _wrapParagraphs(html) {
    // No envolver si la línea ya empieza con tag HTML o es whitespace
    return html.replace(/^(?!<[a-z/!])(.+)$/gm, (line) => {
      if (line.trim() === '') return '';
      return '<p>' + line + '</p>';
    });
  },

  /* ── Render con KaTeX diferido ───────────────────────────────── */
  renderInto(element, md, opts = {}) {
    element.innerHTML = this.render(md, opts);
    element.classList.add('md-content');
    // Render KaTeX si está disponible
    if (window.renderMathInElement) {
      try {
        renderMathInElement(element, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        console.warn('KaTeX render error:', e);
      }
    }
    // Vincular cross-references
    element.querySelectorAll('.xref[data-ref]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const ref = a.dataset.ref;
        if (opts.onXref) opts.onXref(ref);
        else Utils.toast('Referencia: ' + ref, 'info', 2000);
      });
    });
    // Vincular e-links
    element.querySelectorAll('.e-link[data-e]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const eCode = a.dataset.e;
        if (opts.onElink) opts.onElink(eCode);
        else if (window.DB && DB.getAditivoByENumber) {
          const ad = DB.getAditivoByENumber(eCode);
          if (ad) navigate('aditivo', ad.id);
          else Utils.toast(eCode + ' no encontrado', 'warn', 2000);
        }
      });
    });
  }
};
