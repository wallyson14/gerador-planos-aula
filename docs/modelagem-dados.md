# Modelagem de Dados

## Tabela `usuarios`
- id: UUID PK
- email: string único
- nome: string
- criado_em: timestamp

## Tabela `planos_aula`
- id: UUID PK
- usuario_id: FK para usuarios
- tema: string
- disciplina: string
- ano_escolar: integer
- duracao: integer (minutos)
- nivel_complexidade: string
- recursos: array de strings
- plano_json: JSON (conteúdo do plano)
- criado_em: timestamp

## Tabela `historico_geracoes`
- id: UUID PK
- plano_id: FK para planos_aula
- usuario_id: FK para usuarios
- gerado_em: timestamp
