--Crie Function para total de item.
DELIMITER $$
CREATE FUNCTION calcular_total_item
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER ;


--Crie Function para fidelidade.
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

--Crie Function para desconto por pontos.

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

--Crie Function para situação do estoque.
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

CREATE TABLE LOG_EXCLUSAO_PRODUTO
(
    ID_LOG INT AUTO_INCREMENT,
    ID_PRODUTO INT,
    NOME_PRODUTO VARCHAR(120),
    EXCLUIDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_LOG_EXCLUSAO_PRODUTO PRIMARY KEY (ID_LOG)
);


--Mostre uma operação bloqueada.
UPDATE ESTOQUE
SET QUANTIDADE = -1
WHERE ID_PRODUTO = 1;
--Mostre histórico gerado automaticamente.
UPDATE PRODUTO
SET PRECO = 10.60
WHERE ID_PRODUTO = 1;

SELECT * FROM AUDITORIA_PRECOS
ORDER BY ID_AUDITORIA DESC;

--Use SHOW TRIGGERS e SHOW CREATE TRIGGER.
SHOW TRIGGERS;
SHOW CREATE TRIGGER NOME_TRIGGER;

-- Explique: Function x Procedure x View x Trigger


-- Cite 3 regras em que CHECK/UNIQUE/FK seriam melhores que Trigger


-- DESAFIO: crie uma automação própria e justifique a escolha do recurso.
