const express = require('express');
const app = express();
const PORTA = 3001;

// Middleware para parsing de JSON
app.use(express.json());

// Middleware de log de requisições (colocado no início para registrar todas as requisições)
app.use((req, res, next) => {
    const agora = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${agora}] ${req.method} ${req.url}`);
    next();
});

// Array de produtos em memória
const produtos = [
    { id: 1, nome: 'Livro: Clean Code', preco: 89.90 },
    { id: 2, nome: 'Livro: Padrões de Projeto', preco: 120.00 },
    { id: 3, nome: 'Livro: JavaScript Assertivo', preco: 65.50 }
];

// Rotas existentes
app.get('/', (req, res) => {
    res.send('Bem-vindo ao Sistema de Gerenciamento de Biblioteca!');
});

app.get('/sobre', (req, res) => {
    res.json({
        projeto: 'Sistema de Gerenciamento de Biblioteca',
        versao: '1.0.0',
        autor: 'Turma de Node.js',
    });
});

app.get('/contato', (req, res) => {
    res.send('Fale com a biblioteca pelo e-mail: contato@biblioteca.com');
});

// --- Novas Rotas de Produtos ---

// GET /produtos - Lista todos os produtos
app.get('/produtos', (req, res) => {
    res.status(200).json(produtos);
});

// GET /produtos/:id - Retorna um produto pelo ID
app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado' });
    }

    res.json(produto);
});

// Inicialização do servidor
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
