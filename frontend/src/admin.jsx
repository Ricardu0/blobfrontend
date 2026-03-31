import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// 1. IMPORTANDO A FUNÇÃO CENTRALIZADA
import { apiFetch } from './api';

const Admin = () => {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [novoCliente, setNovoCliente] = useState({
        nome: '', email: '', senha: '', telefone: '', endereco: '',
    });
    const [editandoId, setEditandoId] = useState(null);
    const [editForm, setEditForm] = useState({
        nome: '', telefone: '', endereco: '', novaSenha: '',
    });
    const [historicoPedidos, setHistoricoPedidos] = useState(null);
    const [historicoClienteNome, setHistoricoClienteNome] = useState('');

    useEffect(() => {
        carregarClientes();
    }, []);

    const carregarClientes = async () => {
        setLoading(true);
        try {
            // Agora basta passar o endpoint, o apiFetch cuida da URL do Render
            const data = await apiFetch('/api/clientes');
            setClientes(data);
        } catch (error) {
            console.error('Erro ao carregar clientes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleNovoClienteChange = (e) => {
        const { name, value } = e.target;
        setNovoCliente((prev) => ({ ...prev, [name]: value }));
    };

    const cadastrarCliente = async (e) => {
        e.preventDefault();
        try {
            await apiFetch('/api/clientes', {
                method: 'POST',
                body: JSON.stringify(novoCliente),
            });
            setNovoCliente({ nome: '', email: '', senha: '', telefone: '', endereco: '' });
            carregarClientes();
        } catch (error) {
            alert(error.message);
        }
    };

    const iniciarEdicao = (cliente) => {
        setEditandoId(cliente.id);
        setEditForm({
            nome: cliente.nome,
            telefone: cliente.telefone || '',
            endereco: cliente.endereco || '',
            novaSenha: ''
        });
    };

    const salvarEdicao = async (id) => {
        try {
            await apiFetch(`/api/clientes/${id}`, {
                method: 'PUT',
                body: JSON.stringify(editForm),
            });
            setEditandoId(null);
            carregarClientes();
        } catch (error) {
            alert(error.message);
        }
    };

    const excluirCliente = async (id) => {
        if (!window.confirm('Excluir este cliente?')) return;
        try {
            await apiFetch(`/api/clientes/${id}`, { method: 'DELETE' });
            carregarClientes();
        } catch (error) {
            alert(error.message);
        }
    };

    const verHistorico = async (cliente) => {
        try {
            const identificador = cliente.email;
            const pedidos = await apiFetch(`/api/clientes/${identificador}/pedidos`);
            setHistoricoPedidos(pedidos);
            setHistoricoClienteNome(cliente.nome);
        } catch (error) {
            console.error('Erro ao buscar histórico:', error);
            alert("Erro ao carregar pedidos.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-bold text-gray-900">TechStore <span className="font-normal text-gray-500">| Admin</span></h1>
                        <nav className="hidden md:flex gap-4 ml-8">
                            <Link to="/admin" className="text-blue-600 font-medium border-b-2 border-blue-600 px-1 py-5">Clientes</Link>
                            <Link to="/admin/produtos" className="text-gray-500 hover:text-gray-700 px-1 py-5 transition-colors">Produtos</Link>
                        </nav>
                    </div>
                    <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 flex items-center gap-2">
                        ← Voltar para Loja
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 mt-8 space-y-8">
                {/* Formulário de Cadastro */}
                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-semibold text-gray-800">Cadastrar Novo Cliente</h2>
                    </div>
                    <form onSubmit={cadastrarCliente} className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Nome Completo</label>
                                <input type="text" name="nome" value={novoCliente.nome} onChange={handleNovoClienteChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" required />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">E-mail</label>
                                <input type="email" name="email" value={novoCliente.email} onChange={handleNovoClienteChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" required />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Senha</label>
                                <input type="password" name="senha" value={novoCliente.senha} onChange={handleNovoClienteChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" required />
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button type="submit" className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-xl hover:bg-blue-700 transition-colors">
                                Criar Conta
                            </button>
                        </div>
                    </form>
                </section>

                {/* Tabela de Clientes */}
                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-800">Base de Clientes</h2>
                        <span className="text-xs font-medium px-2 py-1 bg-gray-200 text-gray-600 rounded-md">{clientes.length} usuários</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                <th className="px-6 py-4">Usuário</th>
                                <th className="px-6 py-4">Contato</th>
                                <th className="px-6 py-4 text-center">Ações</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                            {loading ? (
                                <tr><td colSpan="3" className="text-center py-12">Carregando...</td></tr>
                            ) : clientes.map(cliente => (
                                <tr key={cliente.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 font-semibold">{cliente.nome}</td>
                                    <td className="px-6 py-4">{cliente.email}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center gap-2">
                                            <button onClick={() => iniciarEdicao(cliente)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg">✏️</button>
                                            <button onClick={() => verHistorico(cliente)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">📊</button>
                                            <button onClick={() => excluirCliente(cliente.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>

            {/* Modal de Histórico */}
            {historicoPedidos && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold">Histórico: <span className="text-blue-600">{historicoClienteNome}</span></h3>
                            <button onClick={() => setHistoricoPedidos(null)} className="text-2xl">&times;</button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
                            {historicoPedidos.length === 0 ? (
                                <p className="text-center text-gray-400 italic">Nenhum pedido encontrado.</p>
                            ) : (
                                historicoPedidos.map((p) => (
                                    <div key={p.id} className="border rounded-xl p-4 bg-gray-50/30">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase">Pedido #{p.id}</p>
                                                <p className="text-sm font-medium">{new Date(p.data).toLocaleDateString('pt-BR')}</p>
                                            </div>
                                            <p className="text-lg font-bold text-blue-700">R$ {Number(p.total).toFixed(2)}</p>
                                        </div>
                                        <div className="text-xs text-gray-600 mt-2 border-t pt-2">
                                            <span className="font-semibold">Itens:</span> {
                                            (() => {
                                                const itensArr = typeof p.itens === 'string' ? JSON.parse(p.itens) : p.itens;
                                                return itensArr?.map(i => `${i.modelo} (${i.quantidade}x)`).join(', ') || 'Nenhum item';
                                            })()
                                        }
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="px-6 py-4 border-t flex justify-end">
                            <button onClick={() => setHistoricoPedidos(null)} className="bg-gray-100 px-6 py-2 rounded-xl font-bold">Fechar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;