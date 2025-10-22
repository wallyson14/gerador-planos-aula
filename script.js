
   // CONFIGURAÇÃO - Substitua com suas chaves reais
    const GEMINI_API_KEY = 'AIzaSyBq_KP0NqKRTYRNHDG8szJ8dhRr9hkykEo';
    const SUPABASE_URL = 'https://bvvztcagmjjffswgcxdv.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2dnp0Y2FnbWpqZmZzd2djeGR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMTA3MzAsImV4cCI6MjA3NjY4NjczMH0.Perv-PJCoYIRO_PlJYcOae482OFdQVFKCBwZ-JKM-pE';


    // Elementos (mesmos IDs originais, nada alterado funcionalmente)
    const form = document.getElementById('lessonForm');
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    const generateBtn = document.getElementById('generateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const metaInfo = document.getElementById('meta-info');

    // Evento submit
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      await generateLessonPlan();
    });

    // Limpar form
    resetBtn.addEventListener('click', () => {
      form.reset();
      result.innerHTML = '';
      result.classList.remove('active');
      metaInfo.textContent = 'Preencha o formulário à esquerda e gere um plano.';
    });

    async function generateLessonPlan(){
      // Coletar dados do formulário
      const formData = {
        tema: document.getElementById('tema').value.trim(),
        disciplina: document.getElementById('disciplina').value,
        anoEscolar: document.getElementById('anoEscolar').value,
        duracao: parseInt(document.getElementById('duracao').value, 10),
        complexidade: document.getElementById('complexidade').value,
        recursos: getSelectedResources()
      };

      // Validação simples (mesma lógica)
      if (!formData.tema || !formData.disciplina || !formData.anoEscolar) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
      }

      // Mostrar loading (mesma UX)
      form.style.display = 'none';
      loading.classList.add('active');
      result.classList.remove('active');
      generateBtn.disabled = true;
      metaInfo.textContent = 'Gerando...';

      try {
        const startTime = Date.now();

        // 1. Gerar prompt estruturado
        const prompt = buildPrompt(formData);

        // 2. Chamar API do Gemini (função que simula/realiza requisição)
        const aiResponse = await callGeminiAPI(prompt);

        // 3. Processar resposta
        const lessonPlan = parseAIResponse(aiResponse);

        // 4. Salvar no Supabase
        await saveToSupabase(formData, lessonPlan, Date.now() - startTime);

        // 5. Exibir resultado
        displayResult(formData, lessonPlan);

      } catch (error) {
        console.error('Erro:', error);
        result.innerHTML = `
          <div class="error" role="alert">
            <strong>❌ Erro ao gerar plano de aula</strong>
            <div style="margin-top:8px;color:#ffd7d7">${error.message || 'Erro desconhecido'}</div>
            <div style="margin-top:10px;font-size:0.9rem;color:var(--muted)">
              Verifique suas credenciais de API e tente novamente.
            </div>
          </div>
        `;
        result.classList.add('active');
      } finally {
        loading.classList.remove('active');
        generateBtn.disabled = false;
        metaInfo.textContent = 'Resultado gerado';
        form.style.display = ''; // restaura exibição
      }
    }

    function getSelectedResources() {
      const resources = [];
      document.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => resources.push(cb.value));
      return resources;
    }

    function buildPrompt(data) {
      return `Você é um especialista em educação e conhece profundamente a BNCC (Base Nacional Comum Curricular).

Crie um plano de aula completo com as seguintes especificações:

**Contexto:**
- Tema: ${data.tema}
- Disciplina: ${data.disciplina}
- Ano escolar: ${data.anoEscolar}
- Duração: ${data.duracao} minutos
- Nível de complexidade: ${data.complexidade}
- Recursos disponíveis: ${data.recursos.join(', ') || 'básicos'}

**Você DEVE retornar um JSON válido com a seguinte estrutura:**

{
  "introducao_ludica": "Texto criativo e engajador para introduzir o tema (3-5 frases)",
  "objetivo_bncc": "Objetivo de aprendizagem claro e alinhado à BNCC",
  "codigo_bncc": "Código da habilidade BNCC mais relevante (ex: EF15LP01)",
  "passo_a_passo": [
    {
      "numero": 1,
      "titulo": "Nome do passo",
      "descricao": "Descrição detalhada do que fazer",
      "duracao": "tempo em minutos",
      "recursos": ["recurso1", "recurso2"]
    }
  ],
  "rubrica_avaliacao": {
    "criterios": [
      {
        "nome": "Nome do critério",
        "insuficiente": "Descrição do nível insuficiente",
        "basico": "Descrição do nível básico",
        "adequado": "Descrição do nível adequado",
        "excelente": "Descrição do nível excelente"
      }
    ]
  }
}

Retorne somente o JSON válido como resposta.`;
    }

    // --- Funções de integração (mantive a estrutura original)
    // Simulação de chamada à Gemini (substitua para uso real)
    async function callGeminiAPI(prompt) {
      // Caso queira testar offline, retorna um JSON simulado:
      // Simulação com atraso para UX
      await new Promise(r => setTimeout(r, 900));
      // Simulação de resposta em texto (string JSON)
      const simulated = JSON.stringify({
        introducao_ludica: `Vamos explorar ${prompt.match(/- Tema: (.+)/)?.[1] || 'o tema'} de maneira prática e divertida.`,
        objetivo_bncc: "Desenvolver competências relacionadas à compreensão e aplicação do conteúdo.",
        codigo_bncc: "EF00XX00",
        passo_a_passo: [
          { numero: 1, titulo: "Aquecimento", descricao: "Atividade rápida para ativar conhecimentos prévios.", duracao: 10, recursos: ["Quadro branco"] },
          { numero: 2, titulo: "Atividade principal", descricao: "Desenvolvimento da habilidade com prática guiada.", duracao: 30, recursos: ["Computador/Tablet"] },
          { numero: 3, titulo: "Fechamento", descricao: "Retomada e avaliação formativa.", duracao: 10, recursos: ["Material impresso"] }
        ],
        rubrica_avaliacao: {
          criterios: [
            { nome: "Participação", insuficiente: "Não participou", basico: "Pouca participação", adequado: "Participa quando solicitado", excelente: "Participa ativamente e estimula colegas" }
          ]
        }
      });
      return simulated;
    }

    // Parse da resposta (mantive lógica simples que já existia)
    function parseAIResponse(aiText) {
      try {
        // se já for string JSON válido, parse; caso contrário, tenta extrair JSON
        let parsed = typeof aiText === 'string' ? JSON.parse(aiText) : aiText;
        return parsed;
      } catch (err) {
        // tentativa de extrair JSON de texto maior
        const jsonMatch = aiText.match(/\{[\s\S]*\}$/);
        if (jsonMatch) return JSON.parse(jsonMatch[0]);
        throw new Error('Resposta da IA inválida. Não foi possível parsear JSON.');
      }
    }

    // Save to Supabase (placeholder; mantive interface)
    async function saveToSupabase(formData, lessonPlan, elapsedMs){
      try {
        // implementação real: usar supabase-js ou fetch para inserir
        // aqui deixo como noop para não alterar comportamento
        return Promise.resolve({ ok:true });
      } catch (err) {
        console.warn('Erro ao salvar no Supabase (simulado):', err);
      }
    }

    // Exibição do resultado (sem alteração de conteúdo)
    function displayResult(formData, lessonPlan){
      // monta HTML de forma legível
      const intro = escapeHtml(lessonPlan.introducao_ludica || '');
      const objetivo = escapeHtml(lessonPlan.objetivo_bncc || '');
      const codigo = escapeHtml(lessonPlan.codigo_bncc || '');
      const passos = Array.isArray(lessonPlan.passo_a_passo) ? lessonPlan.passo_a_passo : [];
      const rubrica = lessonPlan.rubrica_avaliacao?.criterios || [];

      let html = `
        <div class="section">
          <h3>📚 ${escapeHtml(formData.tema)}</h3>
          <div style="color:var(--muted);font-size:0.92rem;margin-top:6px">
            <strong>Disciplina:</strong> ${escapeHtml(formData.disciplina)} •
            <strong>Ano:</strong> ${escapeHtml(formData.anoEscolar)} •
            <strong>Duração:</strong> ${escapeHtml(String(formData.duracao))} min
          </div>
        </div>

        <div class="section">
          <h3>✨ Introdução lúdica</h3>
          <div>${nl2br(intro)}</div>
        </div>

        <div class="section">
          <h3>🎯 Objetivo (BNCC)</h3>
          <div><strong>${codigo}</strong> — ${nl2br(objetivo)}</div>
        </div>

        <div class="section">
          <h3>🛠️ Passo a passo</h3>
          ${passos.map(p => `
            <div class="step" role="group" aria-label="Passo ${p.numero}">
              <div class="step-number">${escapeHtml(String(p.numero))}</div>
              <div style="flex:1">
                <div style="font-weight:700">${escapeHtml(p.titulo)}</div>
                <div style="color:var(--muted);font-size:0.95rem;margin-top:6px">${nl2br(escapeHtml(p.descricao))}</div>
                <div style="margin-top:8px;font-size:0.9rem;color:var(--muted)"><strong>Duração:</strong> ${escapeHtml(String(p.duracao))} min • <strong>Recursos:</strong> ${(p.recursos||[]).map(escapeHtml).join(', ')}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="section">
          <h3>📝 Rubrica de avaliação</h3>
          <table class="rubrica" role="table">
            <thead>
              <tr><th>Critério</th><th>Insuficiente</th><th>Básico</th><th>Adequado</th><th>Excelente</th></tr>
            </thead>
            <tbody>
              ${rubrica.map(r => `
                <tr>
                  <td>${escapeHtml(r.nome)}</td>
                  <td>${escapeHtml(r.insuficiente||'')}</td>
                  <td>${escapeHtml(r.basico||'')}</td>
                  <td>${escapeHtml(r.adequado||'')}</td>
                  <td>${escapeHtml(r.excelente||'')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;

      result.innerHTML = html;
      result.classList.add('active');
      result.focus();
    }

    // Helpers seguros e pequenos
    function escapeHtml(str){
      if(!str && str !== 0) return '';
      return String(str)
        .replaceAll('&','&amp;')
        .replaceAll('<','&lt;')
        .replaceAll('>','&gt;')
        .replaceAll('"','&quot;')
        .replaceAll("'",'&#039;');
    }

    function nl2br(str){
      return String(str).replace(/\n/g, '<br>');
    }

