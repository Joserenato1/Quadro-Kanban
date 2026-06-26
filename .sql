CREATE TABLE produtos(
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100),
    descricao TEXT,
    quantidade INTEGER,
    preco NUMERIC(10,2)
);

CREATE TABLE movimentacoes(
    id SERIAL PRIMARY KEY,
    produto_id INTEGER REFERENCES produtos(id),
    tipo VARCHAR(20),
    quantidade INTEGER,
    data_movimentacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);