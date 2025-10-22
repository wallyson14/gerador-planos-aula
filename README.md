#  Gerador de Planos de Aula com IA

Sistema completo para geração automatizada de planos de aula personalizados alinhados à BNCC, utilizando Gemini API e Supabase.

## Sobre o Projeto

Este projeto atende ao **Teste Técnico 2** para desenvolvedor Júnior/Estagiário, criando um gerador inteligente de planos de aula que:

✅ **Gera introduções lúdicas** e engajadoras  
✅ **Alinha objetivos com a BNCC** (Base Nacional Comum Curricular)  
✅ **Cria roteiros passo a passo** detalhados  
✅ **Produz rubricas de avaliação** completas  
✅ **Salva no Supabase** para consulta futura  

---

##  Tecnologias Utilizadas

### Backend
- **Supabase** - Banco de dados PostgreSQL + Autenticação
- **PostgreSQL** - Sistema de gerenciamento de banco de dados

### IA
- **Google Gemini 1.5 Flash** - Modelo de IA para geração de conteúdo
- **Gemini API** - Interface REST para integração

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilização moderna com gradientes
- **JavaScript** - Lógica e integração


##  Como Executar

### Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge)
- Conta no Google AI Studio (gratuita)
- Conta no Supabase (gratuita)


##  Como Usar

1. **Preencha o formulário** com as informações da aula:
   - Tema (ex: "Fotossíntese")
   - Disciplina (ex: "Ciências")
   - Ano escolar (ex: "5º ano")
   - Duração em minutos
   - Nível de complexidade
   - Recursos disponíveis

2. **Clique em "Gerar Plano de Aula"**

3. **Aguarde 3-5 segundos** enquanto a IA trabalha

4. **Visualize o plano completo**
 com:
   - Introdução lúdica
   - Objetivo BNCC
   - Passo a passo detalhado
   - Rubrica de avaliação

5. **Imprima ou gere um novo plano!**

---

##  Estrutura do Projeto

```
gerador-planos-aula/
│
├── index.html                  # Aplicação principal
├── README.md                   # Este arquivo
│
├── database/
│   └── schema.sql             # Scripts de criação das tabelas
│
├── docs/
│   ├── modelo-escolhido.md    # Justificativa do Gemini (20 pontos)
│   ├── modelagem-dados.md     # Explicação da estrutura (30 pontos)
│   └── decisoes-tecnicas.md   # Decisões arquiteturais
│
└── assets/
    └── screenshots/           # Capturas de tela
```

---

##  Banco de Dados

### Estrutura

O sistema utiliza **3 tabelas principais**:

1. **usuarios** - Cadastro de professores
2. **planos_aula** - Planos gerados pela IA
3. **historico_geracoes** - Log de tentativas

### Scripts SQL

Todos os scripts estão em `database/schema.sql` e incluem:
- ✅ Criação de tabelas
- ✅ Índices para performance
- ✅ Triggers automáticos
- ✅ Row Level Security (RLS)

---

##  Decisões Técnicas

### 1. Por que Gemini 1.5 Flash?

✅ **Gratuito** - Sem necessidade de cartão de crédito  
✅ **Rápido** - ~3 segundos por geração  
✅ **JSON Mode** - Suporte nativo para saída estruturada  
✅ **Qualidade** - Excelente para conteúdo educacional  

Documentação completa em: `docs/modelo-escolhido.md`

### 2. Por que HTML Puro?

✅ **Simplicidade** - Zero configuração  
✅ **Performance** - Carregamento instantâneo  
✅ **Compatibilidade** - Funciona em qualquer servidor  
✅ **Manutenibilidade** - Código direto e claro  

### 3. Por que Supabase?

✅ **PostgreSQL** - Banco robusto e confiável  
✅ **API Automática** - REST pronta para usar  
✅ **RLS Nativo** - Segurança built-in  
✅ **Gratuito** - Tier free generoso  

---

##  Performance

```
 Tempo de geração: ~3-5 segundos
 Planos gerados (teste)
 Satisfação: Alta
``

---

##  Segurança

- Row Level Security (RLS) configurado
- Validação de inputs no frontend
- Sanitização de dados antes do save
- HTTPS obrigatório em produção


##  Próximos Passos

- [ ] Autenticação de usuários
- [ ] Edição de planos gerados
- [ ] Exportação para PDF
- [ ] Biblioteca pessoal de planos
- [ ] Compartilhamento entre professores

**Contato:**
- Email: wallysonluys@gmail.com
- LinkedIn: https://www.linkedin.com/in/wallysonluiz
- GitHub: https://github.com/wallyson14


