
-- Tabela de Professores/Usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    escola VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Tabela de Planos de Aula
CREATE TABLE IF NOT EXISTS planos_aula (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    
    -- Inputs do usuário
    tema VARCHAR(500) NOT NULL,
    ano_escolar VARCHAR(50) NOT NULL,
    disciplina VARCHAR(100) NOT NULL,
    duracao_minutos INTEGER NOT NULL,
    nivel_complexidade VARCHAR(50), -- básico, intermediário, avançado
    recursos_disponiveis TEXT[], -- array de recursos (ex: computador, material impresso)
    
    -- Conteúdo gerado pela IA
    introducao_ludica TEXT NOT NULL,
    objetivo_bncc TEXT NOT NULL,
    codigo_bncc VARCHAR(50), -- ex: EF15LP01
    passo_a_passo JSONB NOT NULL, -- array de passos estruturados
    rubrica_avaliacao JSONB NOT NULL, -- critérios de avaliação estruturados
    
    -- Metadados
    prompt_usado TEXT, -- guardar o prompt para referência
    modelo_ia VARCHAR(100) DEFAULT 'gemini-1.5-flash',
    tempo_geracao_ms INTEGER,
    status VARCHAR(50) DEFAULT 'gerado', -- gerado, editado, arquivado
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Tabela de Histórico de Gerações (para análise)
CREATE TABLE IF NOT EXISTS historico_geracoes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plano_aula_id UUID REFERENCES planos_aula(id) ON DELETE CASCADE,
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    sucesso BOOLEAN NOT NULL,
    mensagem_erro TEXT,
    tokens_usados INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Índices para performance
CREATE INDEX idx_planos_usuario ON planos_aula(usuario_id);
CREATE INDEX idx_planos_disciplina ON planos_aula(disciplina);
CREATE INDEX idx_planos_ano_escolar ON planos_aula(ano_escolar);
CREATE INDEX idx_planos_created ON planos_aula(created_at DESC);
CREATE INDEX idx_historico_usuario ON historico_geracoes(usuario_id);

/* Trigger para atualizar updated_at automaticamente*/
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc', NOW());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_usuarios_updated_at
    BEFORE UPDATE ON usuarios
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_planos_aula_updated_at
    BEFORE UPDATE ON planos_aula
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Políticas Row Level Security (RLS) para segurança
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE planos_aula ENABLE ROW LEVEL SECURITY;
ALTER TABLE historico_geracoes ENABLE ROW LEVEL SECURITY;

-- Política: Usuários podem ver apenas seus próprios dados
CREATE POLICY "Usuários veem apenas seus dados" ON usuarios
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Usuários atualizam apenas seus dados" ON usuarios
    FOR UPDATE USING (auth.uid() = id);

-- Política: Usuários veem apenas seus planos
CREATE POLICY "Usuários veem seus planos" ON planos_aula
    FOR SELECT USING (auth.uid() = usuario_id);

CREATE POLICY "Usuários criam seus planos" ON planos_aula
    FOR INSERT WITH CHECK (auth.uid() = usuario_id);

CREATE POLICY "Usuários atualizam seus planos" ON planos_aula
    FOR UPDATE USING (auth.uid() = usuario_id);

CREATE POLICY "Usuários deletam seus planos" ON planos_aula
    FOR DELETE USING (auth.uid() = usuario_id);

-- Política: Usuários veem apenas seu histórico
CREATE POLICY "Usuários veem seu histórico" ON historico_geracoes
    FOR SELECT USING (auth.uid() = usuario_id);

-- Função para buscar planos com filtros
CREATE OR REPLACE FUNCTION buscar_planos(
    p_usuario_id UUID,
    p_disciplina VARCHAR DEFAULT NULL,
    p_ano_escolar VARCHAR DEFAULT NULL,
    p_limite INTEGER DEFAULT 20
)
RETURNS TABLE (
    id UUID,
    tema VARCHAR,
    disciplina VARCHAR,
    ano_escolar VARCHAR,
    created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        pa.id,
        pa.tema,
        pa.disciplina,
        pa.ano_escolar,
        pa.created_at
    FROM planos_aula pa
    WHERE pa.usuario_id = p_usuario_id
        AND (p_disciplina IS NULL OR pa.disciplina = p_disciplina)
        AND (p_ano_escolar IS NULL OR pa.ano_escolar = p_ano_escolar)
    ORDER BY pa.created_at DESC
    LIMIT p_limite;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;