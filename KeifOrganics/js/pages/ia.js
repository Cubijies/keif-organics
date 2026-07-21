/* ==========================================================================
   Keif Organics · pages/ia.js — Asistente IA con Z.AI / OpenAI-compatible
   ========================================================================== */

const PagesIA = {
  history: [],

  render(container, params) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-eyebrow">Inteligencia artificial · Z.AI GLM-4.6 + OpenAI-compatible</div>
        <h1 class="page-title">Asistente IA técnico</h1>
        <p class="page-desc">Consulta sobre aditivos, regulación ARCSA/INEN, dosificación, compatibilidades, métodos analíticos. La IA responde con el contexto completo del sistema Keif Organics cargado.</p>
      </div>

      <div id="ia-config-container"></div>

      <div class="card">
        <div class="ia-chat" id="ia-chat">
          <div class="ia-msg ia-msg-system">Asistente técnico Keif Organics. Configura tu API key arriba para iniciar. Pregunta sobre aditivos, regulación Ecuador, cálculos, casos prácticos.</div>
        </div>
        <div class="ia-input-row">
          <textarea id="ia-input" placeholder="Ej: ¿Cuál es la dosis máxima de sorbato de potasio en yogur según INEN 2395? ¿Puedo combinar natamicina con cultivos lácticos? ¿Cómo calculo el costo de un lote de queso fundido?" rows="2"></textarea>
          <button class="btn btn-primary" id="ia-send" onclick="PagesIA.send()">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 8H1M8 1l-7 7 7 7"/></svg>
            Enviar
          </button>
        </div>
        <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:0.7rem;color:var(--ink-4)">Enter para enviar · Shift+Enter para nueva línea</span>
          <div style="display:flex;gap:6px">
            <button class="btn btn-ghost btn-sm" onclick="PagesIA.saveConversation()">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13V3h7l3 3v7H3z"/><path d="M10 3v3h3"/><path d="M5 9h6"/></svg>
              Guardar
            </button>
            <button class="btn btn-ghost btn-sm" onclick="PagesIA.printConversation()">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6V2h8v4"/><rect x="2" y="6" width="12" height="6" rx="1"/><path d="M4 12v2h8v-2"/></svg>
              Imprimir consulta
            </button>
          </div>
        </div>
      </div>

      <!-- Sugerencias -->
      <div class="card" style="margin-top:1rem">
        <div class="card-title">Preguntas sugeridas</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <button class="btn btn-ghost btn-sm" onclick="PagesIA.ask('¿Cuál es la dosis máxima de sorbato de potasio en yogur según INEN 2395?')">¿Cuál es la dosis máxima de sorbato de potasio en yogur según INEN 2395?</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesIA.ask('¿Qué aditivos puedo usar para extender vida útil de queso fresco?')">¿Qué aditivos puedo usar para extender vida útil de queso fresco?</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesIA.ask('¿Cuáles son las incompatibilidades críticas entre estabilizantes lácteos?')">¿Cuáles son las incompatibilidades críticas entre estabilizantes lácteos?</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesIA.ask('Explica el procedimiento de Notificación Sanitaria ARCSA para un yogur')">Explica el procedimiento de Notificación Sanitaria ARCSA para un yogur</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesIA.ask('¿Cómo se calcula la IDA acumulada para un producto con múltiples conservantes?')">¿Cómo se calcula la IDA acumulada para un producto con múltiples conservantes?</button>
        </div>
      </div>
    `;

    this.renderConfig();
    this.bindInput();
  },

  renderConfig() {
    const target = document.getElementById('ia-config-container');
    if (!target) return;

    const cfg = IA.getConfig();
    const provider = cfg.provider || 'zai';
    const provConfig = IA.PROVIDERS[provider];

    let configFields = '';
    if (provider === 'zai') {
      configFields = `
        <label>API Key Z.AI</label>
        <input type="password" id="ia-key" placeholder="${provConfig.keyPlaceholder}" value="${Utils.escapeHtml(cfg.zai_key || '')}">
        <label>Modelo</label>
        <select id="ia-model">
          ${provConfig.models.map(m => `<option value="${m.id}" ${m.id === cfg.zai_model ? 'selected' : ''}>${Utils.escapeHtml(m.label)}</option>`).join('')}
        </select>
        <p class="text-xs text-muted" style="margin-top:4px">${Utils.escapeHtml(provConfig.keyHint)}</p>
      `;
    } else {
      configFields = `
        <label>Endpoint (OpenAI-compatible)</label>
        <input type="text" id="ia-endpoint" placeholder="${provConfig.endpointPlaceholder}" value="${Utils.escapeHtml(cfg.openai_endpoint || '')}">
        <label>API Key</label>
        <input type="password" id="ia-key" placeholder="${provConfig.keyPlaceholder}" value="${Utils.escapeHtml(cfg.openai_key || '')}">
        <label>Modelo</label>
        <input type="text" id="ia-model-text" placeholder="llama-3.3-70b-versatile" value="${Utils.escapeHtml(cfg.openai_model || provConfig.defaultModel)}">
        <p class="text-xs text-muted" style="margin-top:4px">Compatible con: Groq, Together, OpenAI, Anyscale, local (Ollama, LM Studio, vLLM)</p>
      `;
    }

    target.innerHTML = `
      <div class="ia-config">
        <div style="display:flex;gap:1rem;align-items:flex-end;flex-wrap:wrap">
          <div style="flex:1;min-width:200px">
            <label>Proveedor IA</label>
            <select id="ia-provider" onchange="PagesIA.changeProvider()">
              <option value="zai" ${provider === 'zai' ? 'selected' : ''}>Z.AI (GLM-4.6) — recomendado, gratuita</option>
              <option value="openai" ${provider === 'openai' ? 'selected' : ''}>OpenAI-compatible (Groq, Together, etc.)</option>
            </select>
          </div>
          <button class="btn btn-primary btn-sm" onclick="PagesIA.saveConfig()">Guardar</button>
          <button class="btn btn-ghost btn-sm" onclick="PagesIA.testConfig()">Probar</button>
        </div>
        <div style="margin-top:0.75rem">
          ${configFields}
        </div>
      </div>
    `;
  },

  changeProvider() {
    const sel = document.getElementById('ia-provider');
    if (sel) {
      IA.setProvider(sel.value);
      this.renderConfig();
    }
  },

  saveConfig() {
    const cfg = IA.getConfig();
    const provider = cfg.provider;
    const key = document.getElementById('ia-key').value.trim();
    if (provider === 'zai') {
      cfg.zai_key = key;
      const modelSel = document.getElementById('ia-model');
      cfg.zai_model = modelSel ? modelSel.value : 'glm-4.6';
    } else {
      cfg.openai_key = key;
      cfg.openai_endpoint = document.getElementById('ia-endpoint').value.trim();
      const modelInput = document.getElementById('ia-model-text');
      cfg.openai_model = modelInput ? modelInput.value.trim() : 'llama-3.3-70b-versatile';
    }
    IA.setConfig(cfg);
    Utils.toast('Configuración guardada', 'ok', 2000);
  },

  async testConfig() {
    this.saveConfig();
    if (!IA.isConfigured()) {
      Utils.toast('Configura API key y endpoint primero', 'warn', 3000);
      return;
    }
    Utils.toast('Probando conexión…', 'info', 1500);
    try {
      const result = await IA.chat('Responde solo con "OK" si recibiste este mensaje.');
      if (result.ok) {
        Utils.toast(`✓ Conexión OK · ${result.provider} · ${result.model}`, 'ok', 4000);
      } else {
        Utils.toast('Error: ' + result.error, 'danger', 5000);
      }
    } catch (e) {
      Utils.toast('Error: ' + e.message, 'danger', 5000);
    }
  },

  bindInput() {
    const input = document.getElementById('ia-input');
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.send();
        }
      });
    }
  },

  ask(question) {
    const input = document.getElementById('ia-input');
    if (input) {
      input.value = question;
      this.send();
    }
  },

  async send() {
    const input = document.getElementById('ia-input');
    if (!input) return;
    const msg = input.value.trim();
    if (!msg) return;

    if (!IA.isConfigured()) {
      Utils.toast('Configura tu API key primero', 'warn', 3000);
      return;
    }

    // Mostrar mensaje usuario
    this._addMessage('user', msg);
    input.value = '';

    // Mostrar "pensando"
    const thinkingId = 'think-' + Date.now();
    this._addMessage('system', '<span class="spinner"></span> Procesando…', thinkingId);

    // Llamar IA
    const sendBtn = document.getElementById('ia-send');
    sendBtn.disabled = true;
    sendBtn.textContent = 'Procesando…';

    try {
      const result = await IA.chat(msg, this.history);
      // Remover "pensando"
      this._removeMessage(thinkingId);

      if (result.ok) {
        this._addMessage('assistant', result.content);
        this.history.push({ role: 'user', content: msg });
        this.history.push({ role: 'assistant', content: result.content });
      } else {
        this._addMessage('system', '❌ Error: ' + result.error);
      }
    } catch (e) {
      this._removeMessage(thinkingId);
      this._addMessage('system', '❌ Error: ' + e.message);
    } finally {
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 8H1M8 1l-7 7 7 7"/></svg> Enviar';
    }
  },

  _addMessage(role, content, id) {
    const chat = document.getElementById('ia-chat');
    if (!chat) return;
    const div = document.createElement('div');
    div.className = 'ia-msg ia-msg-' + role;
    if (id) div.id = id;
    if (role === 'assistant') {
      // Renderizar markdown
      const tmp = document.createElement('div');
      Markdown.renderInto(tmp, content);
      div.innerHTML = tmp.innerHTML;
    } else {
      div.innerHTML = Utils.escapeHtml(content);
    }
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  },

  _removeMessage(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  },

  /* ── Imprimir conversación IA (consulta + respuesta) ────────── */
  async printConversation() {
    const chat = document.getElementById('ia-chat');
    if (!chat) return;

    const msgs = chat.querySelectorAll('.ia-msg');
    if (msgs.length <= 1) {
      Utils.toast('No hay conversación para imprimir. Haz una consulta primero.', 'warn', 3000);
      return;
    }

    let html = '';
    let hasContent = false;

    msgs.forEach(msg => {
      if (msg.classList.contains('ia-msg-system')) {
        const text = msg.textContent.trim();
        if (text.includes('Procesando') || text.includes('Asistente técnico Keif Organics')) return;
      }
      if (msg.classList.contains('ia-msg-user')) {
        hasContent = true;
        html += `<div class="ia-query"><div class="ia-query-label">Consulta</div><p>${Utils.escapeHtml(msg.textContent)}</p></div>`;
      } else if (msg.classList.contains('ia-msg-assistant')) {
        hasContent = true;
        html += `<div class="ia-response"><div class="ia-response-label">Respuesta Keif Organics IA</div>${msg.innerHTML}</div>`;
      }
    });

    if (!hasContent) {
      Utils.toast('No hay consulta/respuesta para imprimir.', 'warn', 3000);
      return;
    }

    const cfg = IA.getConfig();
    const provider = IA.PROVIDERS[cfg.provider || 'zai'];
    const providerName = provider ? provider.nombre : 'IA';

    return await DocTemplate.print({
      tipo: 'consulta-ia',
      titulo: 'Consulta Técnica Keif Organics IA',
      subtitulo: `Proveedor: ${providerName}`,
      contenido: html,
      metadata: {
        reviso: providerName,
        aprobo: 'Responsable Técnico ARCSA'
      }
    });
  },

  /* ── Guardar conversación IA en disco ────────────────────────── */
  async saveConversation() {
    const chat = document.getElementById('ia-chat');
    if (!chat) return;

    const msgs = chat.querySelectorAll('.ia-msg');
    if (msgs.length <= 1) {
      Utils.toast('No hay conversación para guardar.', 'warn', 3000);
      return;
    }

    let html = '';
    let hasContent = false;

    msgs.forEach(msg => {
      if (msg.classList.contains('ia-msg-system')) {
        const text = msg.textContent.trim();
        if (text.includes('Procesando') || text.includes('Asistente técnico Keif Organics')) return;
      }
      if (msg.classList.contains('ia-msg-user')) {
        hasContent = true;
        html += `<div class="ia-query"><div class="ia-query-label">Consulta</div><p>${Utils.escapeHtml(msg.textContent)}</p></div>`;
      } else if (msg.classList.contains('ia-msg-assistant')) {
        hasContent = true;
        html += `<div class="ia-response"><div class="ia-response-label">Respuesta Keif Organics IA</div>${msg.innerHTML}</div>`;
      }
    });

    if (!hasContent) {
      Utils.toast('No hay consulta/respuesta para guardar.', 'warn', 3000);
      return;
    }

    const cfg = IA.getConfig();
    const provider = IA.PROVIDERS[cfg.provider || 'zai'];
    const providerName = provider ? provider.nombre : 'IA';

    return await DocTemplate.save({
      tipo: 'consulta-ia',
      titulo: 'Consulta Técnica Keif Organics IA',
      subtitulo: `Proveedor: ${providerName}`,
      contenido: html,
      metadata: {
        reviso: providerName,
        aprobo: 'Responsable Técnico ARCSA'
      }
    });
  }
};
