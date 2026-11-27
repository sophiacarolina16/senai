-- Active: 1795777084958@@127.0.0.1@3308@smartcoffee_procedures_sophia
-- Function: Armazena uma rotina criada dentro do MYSQL que recebe parâmetros, executa uma lógica e devolve um valor com RETURN
-- Exemplos de utilização:
-- - Calculo de frete (valor do frete)
-- - Escola (classificar médias com aprovado e reprovado)
-- - Financeiro (calcular juros - valor corrigido)
-- - Estoque (situação estoque - opções de checagem)

-- EX 1: Estrutura básica
DELIMITER $$
CREATE FUNCTION nome_funcao(parametro TIPO)
RETURNS TIPO_DE_RETORNO
DETERMINISTIC
BEGIN
    -- PROCESSAMENTO
    RETURN VALOR;
END $$
DELIMITER ;

--Obs:RETURN:informa qual tipo sera devolvido. RETURN informa o resultado devolvido

--EX 1: Total de Item


DELIMITER $$
CREATE FUNCTION calcular_total_item
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER ;

-- OBS: Agora a função pode ser usada como se fosse uma função nativa
-- Apresentar o resultado da FUNCTION
SELECT nome, preco, calcular_total_item(preco, 3) AS Total_3_Unidades
FROM produto;


--EX 2: COM DECISÃO - BASE EM FIDELIDADE
DELIMITER $$
CREATE FUNCTION classificar_fidelidade
(p_pontos INT) 
RETURNS varchar(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 500 THEN 
        RETURN 'OURO';
    ELSEIF p_pontos >= 200 THEN 
        RETURN 'PRATA';
    ELSE 
        RETURN 'BRONZE';
    END IF;
END $$

DELIMITER;

SELECT nome, pontos_fidelidade,classificar_fidelidade(pontos_fidelidade) AS Nivel 
from cliente;

-- EX 3: EXEMPLO COM VARIAVEL LOCAL

DELIMITER $$

CREATE FUNCTION calcular_desconto
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL(5,2);
    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;
    ELSE
        SET v_percentual = 0;
    END IF;
    RETURN p_valor * v_percentual;
END $$

DELIMITER ;

--OBS: DETERMINISTIC?
--UMA FUNÇÃO MARCADA COMO DETERMINISTIC DECLARA QUE, PARA OS MESMOS VALORES DE ENTRADA, O RESULTADO SERA O MESMO.

--COMPARACÕES ENTRE FUNCTION X PROCEDURE x VIEW
--VIEW:SELECT ... FROM view - processo com varias etapas - registrar_pedido
--FUNCTION:dentro da expressão / SELECT - calculo ou classificação - calcular desconto


--ATIVIDADE AMPLIADA - AULAS 14 E 15

--1 FUNCTION calcular_total_item
DELIMITER $$
CREATE FUNCTION calcular_total_itemm
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER ;



--2 FUNCTION classificar_fidelidade

DELIMITER $$
CREATE FUNCTION classificar_fidelidadee
(p_pontos INT) 
RETURNS varchar(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 500 THEN 
        RETURN 'OURO';
    ELSEIF p_pontos >= 200 THEN 
        RETURN 'PRATA';
    ELSE 
        RETURN 'BRONZE';
    END IF;
END $$

DELIMITER;

--3 FUNCTION calcular_desconto

DELIMITER $$

CREATE FUNCTION calcular_descontoo
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL(5,2);
    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;
    ELSE
        SET v_percentual = 0;
    END IF;
    RETURN p_valor * v_percentual;
END $$

DELIMITER ;


--4 FUNCTION situacao_estoque

DELIMITER $$

CREATE FUNCTION situacao_estoque(p_id_estoque INT)
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    DECLARE qtnd_produto INT;
    DECLARE p_mensagem VARCHAR(20);

    SELECT quantidade
    INTO qtnd_produto
    FROM estoque
    WHERE id_estoque = p_id_estoque; 

    IF qtnd_produto <= 0 THEN
        SET p_mensagem = 'SEM ESTOQUE';
    ELSEIF qtnd_produto <= 5 THEN
        SET p_mensagem = 'ESTOQUE BAIXO';
    ELSE
        SET p_mensagem = 'ESTOQUE NORMAL';
    END IF;

    RETURN p_mensagem;
END $$

DELIMITER ;



--5 Testar todas e, SELECT

SELECT nome,preco, calcular_total_itemm(preco,5) from produto;

select nome, pontos_finalidade, classificar_fidelidadee(pontos_fidelidade) as nivel from cliente;

select calcular_descontoo(100,500);

select pr.nome as produto, es.qualidade, situacao_estoquee(pr.id_produto) as from produto as pr inner join estoque as es on es.id_produto = pr.id_produto;



-- TRIGGERS
-- TRIGGER É UMA ROTINA ASSOCIADA A UMA TABELA QUE É EXECUTADA
-- AUTOMATICAMENTE QUANDO OCORRE UM INSERT, UPDATE, DELETE
-- APLICAÇÕES NO DIA-A-DIA
-- AUDITORIA: REGISTRAR PREÇO ANTIGO E NOVO SEMPRE QUE UM PRODUTO MUDA
-- SEGURANÇA: REGISTRAR EXCLUSÕES IMPORTANTES
-- ESTOQUE: IMPEDIR QUANTIDADE NEGATIVA
-- HOSPITAL: REGISTRAR ALTERAÇÕES EM DADOS CRÍTICOS
-- FINANCEIRA: CRIAR HISTÓRICO DE MUDANÇA DE STATUS DE PAGAMENTO

-- EX 1: AUDITORIA DE PREÇO

CREATE TABLE AUDITORIA_PRECO (
    ID_AUDITORIA INT AUTO_INCREMENT,
    ID_PRODUTO INT NOT NULL,
    PRECO_ANTERIOR DECIMAL(10,2),
    PRECO_NOVO DECIMAL(10,2),
    ALTERADO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_AUDITORIA PRIMARY KEY (ID_AUDITORIA),
    CONSTRAINT FK_PRODUTO FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTOS(ID) 
);

DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_PRECO_UPDATE
AFTER UPDATE ON PRODUTO FOR EACH ROW BEGIN IF OLD.PRECO <> NEW.PRECO THEN INSERT INTO AUDITORIA_PRECO (ID_PRODUTO,PRECO_ANTERIOR,PRECO_NOVO) VALUES (NEW.ID_PRODUTO,OLD.PRECO,NEW.PRECO);

END IF;

END $$

DELIMITER ;


SELECT ID_PRODUTO ,NOME,PRECO FROM PRODUTO WHERE ID_PRODUTO=1;

UPDATE PRODUTO SET PRECO= 10.50 WHERE ID_PRODUTO=1;

SELECT *FROM AUDITORIA_PRECO ORDER BY ID_AUDITORIA DESC;

--obs: noa pratica - sempre mostre o estado antes (before), execute a mudança e depois consulte o estado depois(after)
-- before antes de gravar validar estoque negativo
--after depois de gravar registrar historico/auditoria
--insert(old nao) (new sim)
--update(old sim) (new nao)
--delete(old sim)(new nao)

--EX 2 - VALIDAÇÃO AUTOMATICA COM SIGNAL

CRETAE TRIGGER TRG_ESTOQUE_BEFORE_UPDATE BEFORE UPDATE ON ESTOQUE FOR EACH ROW BEGIN IF NEW.QUANTIDADE < 0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'ESTOQUE NAO PODE FICAR NEGATIVO';
END IF;

END $$

DELIMITER ;

--EX 3: BEFORE INSERT - ANTES DE INSERIR DADOS

DELIMITER $$
CREATE TRIGGER TRG_PRODUTO_BEFORE_INSERT BEFORE INSERT ON PRODUTO
FOR EACH ROW BEGIN IF NEW.PRECO <= 0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'PRECO DEVE SER MAIOR QUE ZERO';
END IF;
END $$

DELIMITER;

SELECT * FROM produto;

INSERT INTO PRODUTO (ID_CATEGORIA, NOME, PRECO, ATIVO) VALUES(1,'CAFE AMERICANO', -2.00,TRUE);


EX 4: EXCLUSÃO DE REGISTRO - AFTER DELETE


CREATE TABLE LOG_EXCLUSAO_PRODUTO
(ID_LOG INT AUTO_INCREMENT,
ID_PRODUTO INT,
NOME_PRODUTO VARCHAR(120),
EXCLUIDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
CONSTRAINT PK_ID_LOG PRIMARY KEY(ID_LOG)
);

DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE AFTER DELETE ON PRODUTO FOR EACH ROW BEGIN INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO)VALUES (OLD.ID_PRODUTO,OLD.NOME);
END $$
DELIMITER;

--TESTANDO

INSERT INTO LOG_EXCLUSAO_PRODUTO(ID,PRODUTO,NOME_PRODUTO) VALUES(1,'TESTE');

SELECT * FROM LOG_EXCLUSAO_PRODUTO;

DELETE FROM LOG_EXCLUSAO_PRODUTO WHERE ID_LOG= 1;



--COMO GERENCIAR

SHOW TRIGGERS;
SHOW CREATE TRIGGER NOME_TRIGGER;

DROP TRIGGER IF EXISTS NOME_TRIGGER;



--Crie Function para total de item.
DELIMITER $$
CREATE FUNCTION calcular_total_itemmm
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER ;


--Crie Function para fidelidade.
DELIMITER $$
CREATE FUNCTION classificar_fidelidadeee
(p_pontos INT) 
RETURNS varchar(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 500 THEN 
        RETURN 'OURO';
    ELSEIF p_pontos >= 200 THEN 
        RETURN 'PRATA';
    ELSE 
        RETURN 'BRONZE';
    END IF;
END $$

DELIMITER;

--Crie Function para desconto por pontos.

DELIMITER $$

CREATE FUNCTION calcular_descontooo
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL(5,2);
    IF p_pontos >= 500 THEN
        SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;
    ELSE
        SET v_percentual = 0;
    END IF;
    RETURN p_valor * v_percentual;
END $$

DELIMITER ;

--Crie Function para situação do estoque.
DELIMITER $$

CREATE FUNCTION situacao_estoqueee(p_id_estoque INT)
RETURNS VARCHAR(20)
DETERMINISTIC
BEGIN
    DECLARE qtnd_produto INT;
    DECLARE p_mensagem VARCHAR(20);

    SELECT quantidade
    INTO qtnd_produto
    FROM estoque
    WHERE id_estoque = p_id_estoque; 

    IF qtnd_produto <= 0 THEN
        SET p_mensagem = 'SEM ESTOQUE';
    ELSEIF qtnd_produto <= 5 THEN
        SET p_mensagem = 'ESTOQUE BAIXO';
    ELSE
        SET p_mensagem = 'ESTOQUE NORMAL';
    END IF;

    RETURN p_mensagem;
END $$

DELIMITER ;

--Use as Functions em consultas reais.

--Crie tabela de auditoria de preço.
CREATE TABLE AUDITORIA_PRECO (
    ID_AUDITORIA INT AUTO_INCREMENT,
    ID_PRODUTO INT NOT NULL,
    PRECO_ANTERIOR DECIMAL(10,2),
    PRECO_NOVO DECIMAL(10,2),
    ALTERADO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_AUDITORIA PRIMARY KEY (ID_AUDITORIA),
    CONSTRAINT FK_PRODUTO FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTOS(ID) 
);

--Crie Trigger AFTER UPDATE para preço.
DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_PRECO_UPDATE
AFTER UPDATE ON PRODUTO FOR EACH ROW BEGIN IF OLD.PRECO <> NEW.PRECO THEN INSERT INTO AUDITORIA_PRECO (ID_PRODUTO,PRECO_ANTERIOR,PRECO_NOVO) VALUES (NEW.ID_PRODUTO,OLD.PRECO,NEW.PRECO);

END IF;

END $$

DELIMITER ;
--Crie Trigger BEFORE UPDATE bloqueando estoque negativo.
CREATE TRIGGER TRG_ESTOQUE_BEFORE_UPDATE BEFORE UPDATE ON ESTOQUE FOR EACH ROW BEGIN IF NEW.QUANTIDADE < 0 THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'ESTOQUE NAO PODE FICAR NEGATIVO';
END IF;

END $$

DELIMITER ;
--Crie log de exclusão e Trigger AFTER DELETE.

--Mostre uma operação bloqueada.

--Mostre histórico gerado automaticamente.

--Use SHOW TRIGGERS e SHOW CREATE TRIGGER.
SHOW TRIGGERS;
SHOW CREATE TRIGGER NOME_TRIGGER;
--Explique três situações em que Constraint seria melhor que Trigger.

--Explique quando usar Function, Procedure, View e Trigger.
