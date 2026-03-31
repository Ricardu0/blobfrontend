import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// 1. IMPORTANDO O SERVIÇO CENTRALIZADO
import { apiFetch } from './api.js';

const ProdutosAdmin = () => {
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtroMarca, setFiltroMarca] = useState('');
    const [filtroPreco, setFiltroPreco] = useState('');

    const [form, setForm] = useState({
        id: null, marca: '', modelo: '', valor: '', quantidade: '', descricao: '', foto: null,
    });
    const [editando, setEditando] = useState(false);

    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        setLoading(true);
        try {
            let endpoint = '/api/produtos';
            const params = new URLSearchParams();
            if (filtroMarca) params.append('marca', filtroMarca);
            if (filtroPreco) params.append('precoMax', filtroPreco);

            const finalEndpoint = params.toString() ? `${endpoint}?${params.toString()}` : endpoint;

            // 2. USANDO O APIFETCH CENTRALIZADO
            const data = await apiFetch(finalEndpoint);
            setProdutos(data);
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFormChange = (e) => {
        const { name, value, files } = e.target;
        setForm({ ...form, [name]: files ? files[0] : value });
    };

    const resetForm = () => {
        setForm({ id: null, marca: '', modelo: '', valor: '', quantidade: '', descricao: '', foto: null });
        setEditando(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Criando o FormData para suportar o upload da foto
        const formData = new FormData();
        Object.keys(form).forEach(key => {
            if (form[key] !== null) formData.append(key, form[key]);
        });

        try {
            const method = editando ? 'PUT' : 'POST';
            const endpoint = editando ? `/api/produtos/${form.id}` : '/api/produtos';

            // 3. ENVIANDO O FORMDATA
            // O apiFetch ignora o 'Content-Type' automático quando vê um FormData,
            // o que é essencial para o navegador definir o boundary do arquivo.
            await apiFetch(endpoint, {
                method,
                body: formData,
                headers: {} // Passamos headers vazio para não forçar o JSON aqui
            });

            alert(editando ? 'Produto atualizado!' : 'Produto cadastrado!');
            resetForm();
            carregarProdutos();
        } catch (error) {
            alert(`Erro: ${error.message}`);
        }
    };

    const editarProduto = (p) => {
        setForm({ ...p, foto: null });
        setEditando(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const excluirProduto = async (id) => {
        if (!confirm('Excluir este produto?')) return;
        try {
            await apiFetch(`/api/produtos/${id}`, { method: 'DELETE' });
            carregarProdutos();
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-12">
            <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-bold text-gray-900">TechStore <span className="font-normal text-gray-500">| Admin</span></h1>
                        <nav className="hidden md:flex gap-4 ml-8">
                            <Link to="/admin" className="text-gray-500 hover:text-gray-700 px-1 py-5 transition-colors">Clientes</Link>
                            <Link to="/admin/produtos" className="text-blue-600 font-medium border-b-2 border-blue-600 px-1 py-5">Produtos</Link>
                        </nav>
                    </div>
                    <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 flex items-center gap-2">
                        ← Voltar para Loja
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 mt-8 space-y-8">
                {/* Formulário de Cadastro/Edição */}
                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-semibold text-gray-800">
                            {editando ? '📝 Editar Produto' : '📦 Novo Produto'}
                        </h2>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Marca</label>
                                <input type="text" name="marca" required value={form.marca} onChange={handleFormChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="md:col-span-2 space-y-1">
                                <label className="text-sm font-medium text-gray-700">Modelo</label>
                                <input type="text" name="modelo" required value={form.modelo} onChange={handleFormChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Valor (R$)</label>
                                <input type="number" step="0.01" name="valor" required value={form.valor} onChange={handleFormChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">Estoque</label>
                                <input type="number" name="quantidade" required value={form.quantidade} onChange={handleFormChange} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="md:col-span-2 space-y-1">
                                <label className="text-sm font-medium text-gray-700">Descrição</label>
                                <textarea name="descricao" value={form.descricao} onChange={handleFormChange} rows="1" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="md:col-span-1 space-y-1">
                                <label className="text-sm font-medium text-gray-700">Imagem</label>
                                <input type="file" name="foto" accept="image/*" onChange={handleFormChange} className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                            </div>
                            <div className="flex items-end gap-2">
                                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl transition-all shadow-md shadow-blue-100">
                                    {editando ? 'Atualizar' : 'Cadastrar'}
                                </button>
                                {editando && (
                                    <button type="button" onClick={resetForm} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-2 px-4 rounded-xl transition-all">
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </section>

                {/* Filtros de Busca */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Filtrar por Marca</label>
                        <input type="text" placeholder="Ex: Samsung..." className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" value={filtroMarca} onChange={(e) => setFiltroMarca(e.target.value)} />
                    </div>
                    <div className="w-full md:w-48 space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Até R$</label>
                        <input type="number" placeholder="Preço máximo" className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" value={filtroPreco} onChange={(e) => setFiltroPreco(e.target.value)} />
                    </div>
                    <button onClick={carregarProdutos} className="bg-gray-900 hover:bg-black text-white font-bold px-8 py-2 rounded-xl transition-all">Buscar</button>
                </div>

                {/* Tabela de Produtos */}
                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-800">Inventário</h2>
                        <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-600 rounded-md">{produtos.length} produtos</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                <th className="px-6 py-4">Produto</th>
                                <th className="px-6 py-4">Valor</th>
                                <th className="px-6 py-4 text-center">Estoque</th>
                                <th className="px-6 py-4 text-center">Ações</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                            {loading ? (
                                <tr><td colSpan="4" className="text-center py-12 text-gray-400 italic">Buscando produtos...</td></tr>
                            ) : produtos.map(p => (
                                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900">{p.modelo}</span>
                                            <span className="text-[10px] text-blue-600 font-bold uppercase">{p.marca}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-gray-700">R$ {Number(p.valor).toFixed(2)}</td>
                                    <td className="px-6 py-4 text-center">
                                            <span className={`px-2 py-1 rounded-lg font-bold text-xs ${p.quantidade > 5 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                                {p.quantidade} un
                                            </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center gap-2">
                                            <button onClick={() => editarProduto(p)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">✏️</button>
                                            <button onClick={() => excluirProduto(p.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default ProdutosAdmin;