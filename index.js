// 1. Importar Express
const express = require('express');

// 2. Criar aplicação
const app = express();

// 3. Definir porta
const PORT = 3000;

// banco de dados em memória
let livros = [];
let idAtual = 1;

// 4. Middleware para JSON
app.use(express.json());

// 5. Criar primeiro endpoint
app.get('/', (req, res) => {
    res.json({
        mensagem: '🎉 Minha primeira API funcionando!',
        status: 'sucesso',
        timestamp: new Date().toISOString()
    });
});

// 6. Endpoint de informações
app.get('/info', (req, res) => {
    res.json({
        nome: 'Minha API REST',
        versao: '1.0.0',
        autor: 'Davi Azevedo Maistro'
    });
});

app.post('/livros', (req, res) => {

    const { titulo, autor, ano } = req.body;

    if (!titulo || titulo.trim() === '') {
        return res.status(400).json({ erro: 'Titulo é obrigatório' });
    }

    if (!autor || autor.trim() === '') {
        return res.status(400).json({ erro: 'Autor é obrigatório' });
    }

    if (!ano || typeof ano !== 'number') {
        return res.status(400).json({ erro: 'Ano deve ser um número' });
    }

    const novoLivro = {
        id: idAtual++,
        titulo,
        autor,
        ano
    };

    livros.push(novoLivro);

    res.status(201).json(novoLivro);
});

app.get("/livros", (req, res) => {
    res.json(livros);
});

// 7. Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});