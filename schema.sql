-- Criar o banco de dados
CREATE DATABASE IF NOT EXISTS db_geekstore;
USE db_geekstore;

-- Criar a tabela de discos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE NULL,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, destaque, imagem_url, condicao) VALUES
('Funko Pop Joel - The Last of Us', 'Funko Pop Colecionável', 'Figura colecionável do Joel, protagonista de The Last of Us, com detalhes inspirados no visual do jogo.', 'Funko (Licença Oficial Naughty Dog)', 4.9, 65, 1, 'https://awsli.com.br', 'Novo'),
('Funko Pop Ellie - The Last of Us', 'Funko Pop Colecionável', 'Figura colecionável da Ellie, protagonista de The Last of Us, com detalhes inspirados no visual do jogo.', 'Funko (Licença Oficial Naughty Dog)', 4.9, 65, 1, 'https://m.media-amazon.com/images/I/51VN48517zL.jpg', 'Novo'),
('Camiseta The Last of Us - Vagalumes', 'Camiseta Estampada', 'Camiseta preta de algodão com estampa inspirada no símbolo dos Vagalumes, grupo presente no universo de The Last of Us.', 'Firefly Club (Coleção The Last of Us)', 89.90, 30, 1, 'https://www.veinerd.com/uploads/products/large/lastofus-masc.jpg', 'Novo'),
('Camiseta The Last of Us - Ellie', 'Camiseta Estampada', 'Camiseta cinza com estampa da Ellie em estilo ilustrativo, inspirada na protagonista de The Last of Us.', 'Firefly Club (Coleção The Last of Us)', 79.90, 25, 1, 'https://acdn-us.mitiendanube.com/stores/002/096/788/products/camiseta-ellies-revenge-1a6cc925d84d4c2a5317901999656698-1024-1024.webp', 'Novo'),
('The Last of Us Part I', 'Jogo para PlayStation 5', 'Jogo de ação e sobrevivência que acompanha Joel e Ellie em uma jornada por um mundo pós-apocalíptico, enfrentando desafios e buscando sobreviver.', 'Naughty Dog (PlayStation)', 249.90, 15, 1, 'https://m.media-amazon.com/images/I/81KoGd-98cL.jpg', 'Novo'),
('The Last of Us Part II Remastered', 'Jogo para PlayStation 5', 'Continuação da história de The Last of Us, acompanhando Ellie em uma jornada marcada por conflitos, escolhas difíceis e consequências em um mundo pós-apocalíptico.', 'Naughty Dog (PlayStation)', 299.90, 12, 1, 'https://m.media-amazon.com/images/I/719sg-aUqaL._AC_UF1000,1000_QL80_.jpg', 'Novo');
