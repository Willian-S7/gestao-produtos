import ProdutoCard from "./ProdutoCard.jsx"
import { useState } from "react";

const ListaProdutos = ({ produtos })  => {

    const filtro = 500;

    const [etapa, setEtapa] = useState(0);

    const handleClick = () =>{
        setEtapa((anterior) => (anterior + 1) % 3);
    };

    const precoMinimo = etapa * filtro;

    const produtosFiltrados = produtos.filter(
        produto => produto.ativo && produto.preco > precoMinimo
    );

    const totalUnidades = produtosFiltrados.reduce((total, produto) => {
        return total + produto.quantidade;}, 0);

    const valorTotal = produtosFiltrados.reduce((total, produto) => {
        return total + (produto.preco * produto.quantidade)}, 0);

    return (
        <section>
            <button onClick={handleClick}> Acima de R$ {precoMinimo} </button>
            <span>Total de Produtos {totalUnidades}</span>
            {produtosFiltrados.length === 0 ? (
                <p>Nenhum produto encontrado</p>
            ) : (
                produtosFiltrados.map(produto => (
                    <ProdutoCard key ={produto.id} produto={produto} />
                ))
            )}
            <span>Total: {valorTotal}</span>
        </section>
    )
}
export default ListaProdutos;