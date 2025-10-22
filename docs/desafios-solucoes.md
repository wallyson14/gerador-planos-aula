# Desafios Encontrados e Soluções

## 1. Integração Gemini API
- Desafio: Erros 401/403 devido a chaves incorretas
- Solução: Conferir GEMINI_API_KEY e permissões no Google AI Studio

## 2. Salvar dados no Supabase
- Desafio: Problemas com RLS e policies
- Solução: Criar policies DEV e PROD separadas, testes no modo DEV

## 3. Renderização do plano de aula
- Desafio: Estruturar JSON para exibir texto e tabelas
- Solução: Criar templates JS para cada seção do plano de aula

## 4. Testes
- Desafio: Garantir que todos os campos são salvos e exibidos
- Solução: Testes com diferentes níveis e disciplinas
