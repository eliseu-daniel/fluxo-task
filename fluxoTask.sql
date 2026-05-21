-- ==============================================================
-- FLUXOTASK - Sistema de Gestão de Tarefas Corporativas
-- Script de criação do banco de dados PostgreSQL
-- ==============================================================

-- ==============================================================
-- 1. DOMAINS / ENUMS
-- ==============================================================

CREATE TYPE tipo_usuario AS ENUM ('gestor', 'funcionario');
CREATE TYPE status_tarefa AS ENUM ('backlog', 'disponiveis', 'em_andamento', 'em_revisao', 'concluidas', 'bloqueadas');
CREATE TYPE prioridade_tarefa AS ENUM ('baixa', 'media', 'alta', 'urgente');
CREATE TYPE status_usuario AS ENUM ('ativo', 'inativo');

-- ==============================================================
-- 2. TABELAS
-- ==============================================================

-- 2.1 Setores / Equipes
CREATE TABLE setores (
    id          SERIAL PRIMARY KEY,
    nome        VARCHAR(100) NOT NULL UNIQUE,
    descricao   TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.2 Usuários
CREATE TABLE usuarios (
    id          SERIAL PRIMARY KEY,
    nome        VARCHAR(150) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    senha       VARCHAR(255) NOT NULL,
    tipo        tipo_usuario NOT NULL DEFAULT 'funcionario',
    cargo       VARCHAR(100),
    setor_id    INTEGER REFERENCES setores(id) ON DELETE SET NULL,
    status      status_usuario NOT NULL DEFAULT 'ativo',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.3 Etiquetas (Labels)
CREATE TABLE etiquetas (
    id          SERIAL PRIMARY KEY,
    nome        VARCHAR(50) NOT NULL UNIQUE,
    cor         VARCHAR(7) DEFAULT '#6b7280'
);

-- 2.4 Tarefas
CREATE TABLE tarefas (
    id              SERIAL PRIMARY KEY,
    titulo          VARCHAR(255) NOT NULL,
    descricao       TEXT,
    status          status_tarefa NOT NULL DEFAULT 'backlog',
    prioridade      prioridade_tarefa NOT NULL DEFAULT 'media',
    prazo           DATE,
    criador_id      INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT,
    responsavel_id  INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    setor_id        INTEGER REFERENCES setores(id) ON DELETE SET NULL,
    percentual      INTEGER NOT NULL DEFAULT 0 CHECK (percentual >= 0 AND percentual <= 100),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.5 Relação Tarefa x Etiqueta (N:N)
CREATE TABLE tarefa_etiquetas (
    tarefa_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    etiqueta_id INTEGER NOT NULL REFERENCES etiquetas(id) ON DELETE CASCADE,
    PRIMARY KEY (tarefa_id, etiqueta_id)
);

-- 2.6 Checklist
CREATE TABLE checklists (
    id          SERIAL PRIMARY KEY,
    tarefa_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    descricao   VARCHAR(255) NOT NULL,
    concluido   BOOLEAN NOT NULL DEFAULT FALSE,
    posicao     INTEGER NOT NULL DEFAULT 0
);

-- 2.7 Comentários
CREATE TABLE comentarios (
    id          SERIAL PRIMARY KEY,
    tarefa_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    usuario_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    mensagem    TEXT NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.8 Menções em comentários
CREATE TABLE comentario_mencoes (
    id           SERIAL PRIMARY KEY,
    comentario_id INTEGER NOT NULL REFERENCES comentarios(id) ON DELETE CASCADE,
    usuario_id   INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    UNIQUE (comentario_id, usuario_id)
);

-- 2.9 Anexos
CREATE TABLE anexos (
    id          SERIAL PRIMARY KEY,
    tarefa_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    nome        VARCHAR(255) NOT NULL,
    caminho     TEXT NOT NULL,
    tipo        VARCHAR(100),
    tamanho     BIGINT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.10 Histórico de alterações (Auditoria)
CREATE TABLE historico (
    id          SERIAL PRIMARY KEY,
    tarefa_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    usuario_id  INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    acao        VARCHAR(255) NOT NULL,
    descricao   TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.11 Dependências entre tarefas
CREATE TABLE dependencias (
    id              SERIAL PRIMARY KEY,
    tarefa_id       INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    depende_de_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    UNIQUE (tarefa_id, depende_de_id),
    CHECK (tarefa_id <> depende_de_id)
);

-- 2.12 Subtarefas
CREATE TABLE subtarefas (
    id              SERIAL PRIMARY KEY,
    tarefa_pai_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    tarefa_filha_id INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    UNIQUE (tarefa_pai_id, tarefa_filha_id),
    CHECK (tarefa_pai_id <> tarefa_filha_id)
);

-- 2.13 Notificações
CREATE TABLE notificacoes (
    id          SERIAL PRIMARY KEY,
    usuario_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    tarefa_id   INTEGER REFERENCES tarefas(id) ON DELETE CASCADE,
    mensagem    TEXT NOT NULL,
    lida        BOOLEAN NOT NULL DEFAULT FALSE,
    tipo        VARCHAR(50),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.14 Registro de horas trabalhadas (Time Tracking)
CREATE TABLE horas_trabalhadas (
    id          SERIAL PRIMARY KEY,
    tarefa_id   INTEGER NOT NULL REFERENCES tarefas(id) ON DELETE CASCADE,
    usuario_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    inicio      TIMESTAMP NOT NULL,
    pausa       TIMESTAMP,
    termino     TIMESTAMP,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.15 Templates de tarefas
CREATE TABLE templates (
    id          SERIAL PRIMARY KEY,
    nome        VARCHAR(150) NOT NULL,
    descricao   TEXT,
    checklist   JSONB,
    criador_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2.16 Logs do Sistema (auditoria completa)
CREATE TABLE logs_sistema (
    id          SERIAL PRIMARY KEY,
    usuario_id  INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    acao        VARCHAR(100) NOT NULL,
    entidade    VARCHAR(100) NOT NULL,
    entidade_id INTEGER,
    descricao   TEXT,
    dados_antes JSONB,
    dados_depois JSONB,
    ip          VARCHAR(45),
    user_agent  TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================
-- 3. ÍNDICES
-- ==============================================================

CREATE INDEX idx_usuarios_setor      ON usuarios(setor_id);
CREATE INDEX idx_usuarios_tipo       ON usuarios(tipo);
CREATE INDEX idx_usuarios_email      ON usuarios(email);
CREATE INDEX idx_usuarios_status     ON usuarios(status);

CREATE INDEX idx_tarefas_status      ON tarefas(status);
CREATE INDEX idx_tarefas_prioridade  ON tarefas(prioridade);
CREATE INDEX idx_tarefas_criador     ON tarefas(criador_id);
CREATE INDEX idx_tarefas_responsavel ON tarefas(responsavel_id);
CREATE INDEX idx_tarefas_setor       ON tarefas(setor_id);
CREATE INDEX idx_tarefas_prazo       ON tarefas(prazo);
CREATE INDEX idx_tarefas_created_at  ON tarefas(created_at);

CREATE INDEX idx_checklists_tarefa   ON checklists(tarefa_id);
CREATE INDEX idx_comentarios_tarefa  ON comentarios(tarefa_id);
CREATE INDEX idx_anexos_tarefa       ON anexos(tarefa_id);
CREATE INDEX idx_historico_tarefa    ON historico(tarefa_id);
CREATE INDEX idx_notificacoes_usuario ON notificacoes(usuario_id);
CREATE INDEX idx_notificacoes_lida   ON notificacoes(lida);
CREATE INDEX idx_horas_tarefa        ON horas_trabalhadas(tarefa_id);
CREATE INDEX idx_horas_usuario       ON horas_trabalhadas(usuario_id);

CREATE INDEX idx_logs_usuario    ON logs_sistema(usuario_id);
CREATE INDEX idx_logs_entidade   ON logs_sistema(entidade, entidade_id);
CREATE INDEX idx_logs_acao       ON logs_sistema(acao);
CREATE INDEX idx_logs_created_at ON logs_sistema(created_at);

-- Índice para busca textual (título e descrição)
CREATE INDEX idx_tarefas_busca ON tarefas USING GIN (
    to_tsvector('portuguese', titulo || ' ' || COALESCE(descricao, ''))
);

-- ==============================================================
-- 4. FUNÇÃO PARA ATUALIZAR updated_at AUTOMATICAMENTE
-- ==============================================================

CREATE OR REPLACE FUNCTION atualizar_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_usuarios_updated_at
    BEFORE UPDATE ON usuarios
    FOR EACH ROW EXECUTE FUNCTION atualizar_updated_at();

CREATE TRIGGER trg_tarefas_updated_at
    BEFORE UPDATE ON tarefas
    FOR EACH ROW EXECUTE FUNCTION atualizar_updated_at();

-- ==============================================================
-- 5. FUNÇÃO PARA REGISTRAR HISTÓRICO DE ALTERAÇÕES EM TAREFAS
-- ==============================================================

CREATE OR REPLACE FUNCTION registrar_historico_tarefa()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO historico (tarefa_id, usuario_id, acao, descricao)
        VALUES (NEW.id, NEW.criador_id, 'criou', 'Tarefa criada');
    ELSIF TG_OP = 'UPDATE' THEN
        IF OLD.status <> NEW.status THEN
            INSERT INTO historico (tarefa_id, usuario_id, acao, descricao)
            VALUES (NEW.id, NEW.responsavel_id, 'alterou_status',
                    'De ' || OLD.status::text || ' para ' || NEW.status::text);
        END IF;
        IF OLD.responsavel_id IS DISTINCT FROM NEW.responsavel_id THEN
            INSERT INTO historico (tarefa_id, usuario_id, acao, descricao)
            VALUES (NEW.id, NEW.responsavel_id, 'alterou_responsavel',
                    'Responsável alterado');
        END IF;
        IF OLD.prioridade <> NEW.prioridade THEN
            INSERT INTO historico (tarefa_id, usuario_id, acao, descricao)
            VALUES (NEW.id, NEW.responsavel_id, 'alterou_prioridade',
                    'Prioridade alterada para ' || NEW.prioridade::text);
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_historico_tarefa
    AFTER INSERT OR UPDATE ON tarefas
    FOR EACH ROW EXECUTE FUNCTION registrar_historico_tarefa();

-- ==============================================================
-- 6. VIEWS
-- ==============================================================

-- 6.1 Dashboard do Gestor
CREATE VIEW vw_dashboard_gestor AS
SELECT
    (SELECT COUNT(*) FROM tarefas WHERE status NOT IN ('concluidas')) AS tarefas_abertas,
    (SELECT COUNT(*) FROM tarefas WHERE status = 'concluidas') AS tarefas_concluidas,
    (SELECT COUNT(*) FROM tarefas WHERE prazo < CURRENT_DATE AND status != 'concluidas') AS tarefas_atrasadas,
    (SELECT COUNT(*) FROM tarefas WHERE prazo = CURRENT_DATE AND status != 'concluidas') AS vencendo_hoje;

-- 6.2 Produtividade por funcionário
CREATE VIEW vw_produtividade_funcionario AS
SELECT
    u.id AS usuario_id,
    u.nome AS usuario_nome,
    COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'concluidas') AS tarefas_concluidas,
    COUNT(DISTINCT t.id) FILTER (WHERE t.prazo < CURRENT_DATE AND t.status != 'concluidas') AS tarefas_atrasadas,
    ROUND(AVG(EXTRACT(EPOCH FROM (t.updated_at - t.created_at)) / 86400) FILTER (WHERE t.status = 'concluidas'), 1) AS tempo_medio_dias
FROM usuarios u
LEFT JOIN tarefas t ON t.responsavel_id = u.id
WHERE u.tipo = 'funcionario'
GROUP BY u.id, u.nome;

-- 6.3 Produtividade por setor
CREATE VIEW vw_produtividade_setor AS
SELECT
    s.id AS setor_id,
    s.nome AS setor_nome,
    COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'concluidas') AS tarefas_concluidas,
    COUNT(DISTINCT t.id) AS total_tarefas
FROM setores s
LEFT JOIN tarefas t ON t.setor_id = s.id
GROUP BY s.id, s.nome;

-- 6.4 Dashboard do Funcionário
CREATE VIEW vw_dashboard_funcionario AS
SELECT
    u.id AS usuario_id,
    (SELECT COUNT(*) FROM tarefas WHERE responsavel_id = u.id AND status NOT IN ('concluidas')) AS minhas_tarefas,
    (SELECT COUNT(*) FROM tarefas WHERE responsavel_id IS NULL AND status IN ('disponiveis', 'backlog')) AS tarefas_disponiveis,
    (SELECT COUNT(*) FROM tarefas WHERE responsavel_id = u.id AND prazo = CURRENT_DATE AND status != 'concluidas') AS vencendo_hoje,
    (SELECT COUNT(*) FROM tarefas WHERE responsavel_id = u.id AND status = 'concluidas') AS concluidas
FROM usuarios u;

-- ==============================================================
-- 7. SEED - DADOS INICIAIS
-- ==============================================================

-- Setores padrão
INSERT INTO setores (nome, descricao) VALUES
    ('Administrativo', 'Setor administrativo e financeiro'),
    ('Desenvolvimento', 'Setor de tecnologia e desenvolvimento'),
    ('Marketing', 'Setor de marketing e comunicação'),
    ('Design', 'Setor de design e UX'),
    ('Suporte', 'Setor de atendimento e suporte');

-- Usuário gestor padrão (senha: 123456 - lembre de trocar em produção)
INSERT INTO usuarios (nome, email, senha, tipo, cargo, setor_id) VALUES
    ('Administrador', 'admin@fluxotask.com', '$2b$10$8K1p/a0dL1LXMIgoEDFrwOfMQkf9Rn6bm1FZwOJK3v0pMl1s/Kqy', 'gestor', 'Gestor Geral', 1);

-- Etiquetas padrão
INSERT INTO etiquetas (nome, cor) VALUES
    ('urgente', '#ef4444'),
    ('bug', '#f97316'),
    ('melhoria', '#3b82f6'),
    ('financeiro', '#10b981'),
    ('marketing', '#ec4899'),
    ('documentação', '#8b5cf6'),
    ('suporte', '#14b8a6'),
    ('backlog', '#6b7280');

COMMENT ON TABLE setores IS 'Setores / equipes da empresa';
COMMENT ON TABLE usuarios IS 'Usuários do sistema (gestores e funcionários)';
COMMENT ON TABLE etiquetas IS 'Etiquetas (labels) para categorizar tarefas';
COMMENT ON TABLE tarefas IS 'Tarefas do quadro Kanban';
COMMENT ON TABLE tarefa_etiquetas IS 'Relacionamento N:N entre tarefas e etiquetas';
COMMENT ON TABLE checklists IS 'Itens de checklist interno da tarefa';
COMMENT ON TABLE comentarios IS 'Comentários / chat interno da tarefa';
COMMENT ON TABLE comentario_mencoes IS 'Menções a usuários em comentários (@nome)';
COMMENT ON TABLE anexos IS 'Arquivos anexados às tarefas';
COMMENT ON TABLE historico IS 'Auditoria de alterações nas tarefas';
COMMENT ON TABLE dependencias IS 'Dependências entre tarefas (B depende de A)';
COMMENT ON TABLE subtarefas IS 'Relação de tarefa pai para tarefas filhas';
COMMENT ON TABLE notificacoes IS 'Notificações do sistema para usuários';
COMMENT ON TABLE horas_trabalhadas IS 'Registro de horas (time tracking)';
COMMENT ON TABLE templates IS 'Modelos/templates de tarefas pré-definidos';
COMMENT ON TABLE logs_sistema IS 'Registro de auditoria completa de todas as ações do sistema';
