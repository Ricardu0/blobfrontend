import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// 1. IMPORTANDO O SERVIÇO CENTRALIZADO
import { apiFetch } from './api';

const Cliente = () => {
    const [produtos, setProdutos] = useState([]);
    const [carrinho, setCarrinho] = useState([]);
    const [mostrarCarrinho, setMostrarCarrinho] = useState(false);
    const [filtroMarca, setFiltroMarca] = useState('');
    const [filtroPreco, setFiltroPreco] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        setLoading(true);
        try {
            let endpoint = '/api/produtos';
            const params = new URLSearchParams();
            if (filtroMarca) params.append('marca', filtroMarca);
            if (filtroPreco) params.append('preco', filtroPreco);

            const finalEndpoint = params.toString() ? `${endpoint}?${params.toString()}` : endpoint;

            // 2. USANDO O APIFETCH (ele já resolve a URL completa)
            const data = await apiFetch(finalEndpoint);
            setProdutos(data);
        } catch (error) {
            console.error('Erro:', error);
        } finally {
            setLoading(false);
        }
    };

    const adicionarAoCarrinho = (produto) => {
        const itemExistente = carrinho.find(item => item.produtoId === produto.id);
        if (itemExistente) {
            setCarrinho(carrinho.map(item =>
                item.produtoId === produto.id
                    ? { ...item, quantidade: item.quantidade + 1 }
                    : item
            ));
        } else {
            setCarrinho([...carrinho, {
                produtoId: produto.id,
                marca: produto.marca,
                modelo: produto.modelo,
                valor: produto.valor,
                quantidade: 1
            }]);
        }
        setMostrarCarrinho(true);
    };

    const finalizarPedido = async () => {
        const email = prompt('Confirme seu e-mail de cliente:');
        const nome = prompt('Digite seu nome completo:');

        if (!email || !nome || carrinho.length === 0) return;

        const payload = {
            clienteId: email,
            clienteNome: nome,
            itens: carrinho,
            pagamento: "Cartão de Crédito (Simulado)",
            entrega: "Endereço Padrão"
        };

        try {
            // 3. ENVIANDO O PEDIDO PELO SERVIÇO CENTRALIZADO
            const pedidoCriado = await apiFetch('/api/pedidos', {
                method: 'POST',
                body: JSON.stringify(payload)
            });

            alert(`🚀 Pedido #${pedidoCriado.id} realizado com sucesso!`);
            setCarrinho([]);
            setMostrarCarrinho(false);
            carregarProdutos();
        } catch (error) {
            alert(error.message || 'Erro na conexão. Tente novamente.');
        }
    };

    const totalCarrinho = carrinho.reduce((acc, i) => acc + (Number(i.valor) * i.quantidade), 0);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">TechStore</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/admin" className="text-sm font-medium text-gray-500 hover:text-blue-600 px-3 py-2 transition-colors">Admin</Link>
                        <button onClick={() => setMostrarCarrinho(true)} className="relative bg-gray-900 text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-gray-800 transition-all">
                            Carrinho ({carrinho.length})
                        </button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Filtros */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Marca</label>
                        <input type="text" placeholder="Ex: Apple..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" value={filtroMarca} onChange={(e) => setFiltroMarca(e.target.value)} />
                    </div>
                    <div className="w-full md:w-48 space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Preço Máximo</label>
                        <input type="number" placeholder="R$ 0,00" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" value={filtroPreco} onChange={(e) => setFiltroPreco(e.target.value)} />
                    </div>
                    <button onClick={carregarProdutos} className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-xl transition-all">Filtrar</button>
                </div>

                {loading ? (
                    <div className="text-center py-20">Carregando...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {produtos.map((produto) => (
                            <div key={produto.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-all">
                                <img src={produto.fotoUrl || 'https://via.placeholder.com/300'} className="h-48 w-full object-cover" alt={produto.modelo} />
                                <div className="p-6 flex flex-col flex-1">
                                    <span className="text-[10px] font-bold text-blue-600 uppercase">{produto.marca}</span>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{produto.modelo}</h3>
                                    <p className="text-xl font-black text-gray-900 mb-4">R$ {Number(produto.valor).toFixed(2)}</p>
                                    <button
                                        className={`mt-auto w-full py-3 rounded-xl font-bold transition-all ${Number(produto.quantidade) > 0 ? 'bg-gray-900 text-white hover:bg-blue-600' : 'bg-gray-100 text-gray-400'}`}
                                        onClick={() => adicionarAoCarrinho(produto)}
                                        disabled={Number(produto.quantidade) <= 0}
                                    >
                                        {Number(produto.quantidade) > 0 ? 'Adicionar' : 'Esgotado'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Modal Lateral do Carrinho */}
            {mostrarCarrinho && (
                <div className="fixed inset-0 z-[60] flex justify-end">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMostrarCarrinho(false)}></div>
                    <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col">
                        <h2 className="text-2xl font-bold mb-6">Seu Carrinho</h2>
                        <div className="flex-1 overflow-y-auto space-y-4">
                            {carrinho.length === 0 ? <p className="text-gray-400">Vazio...</p> : carrinho.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center border-b pb-4">
                                    <div>
                                        <p className="font-bold">{item.modelo}</p>
                                        <p className="text-sm text-gray-500">{item.quantidade}x R$ {item.valor}</p>
                                    </div>
                                    <button onClick={() => setCarrinho(carrinho.filter((_, i) => i !== idx))} className="text-red-500">Remover</button>
                                </div>
                            ))}
                        </div>
                        <div className="mt-auto pt-6 border-t">
                            <div className="flex justify-between text-xl font-bold mb-6">
                                <span>Total:</span>
                                <span>R$ {totalCarrinho.toFixed(2)}</span>
                            </div>
                            <button onClick={finalizarPedido} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700">Finalizar Pedido</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cliente;