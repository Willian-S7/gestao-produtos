import ProdutoCard from "./ProdutoCard.jsx"

const ListaProdutos = ({ produtos })  => {

    const produtosFiltrados = produtos.filter(
        produto => produto.ativo && produto.preco > 20
    );

    if(produtosFiltrados.length === 0){
        return (
         <p>Nenhum produto encontrado</p>   
        )
    }

    const produtosTotal = produtosFiltrados.reduce((total, produto) => {
        return total + produto.quantidade, 0;
    })

    const valorTotal = produtosFiltrados.reduce((total, produto) => {
        return total + (produto.preco * produto.quantidade);}, 0);

    return (
        <section>
            <span>Total de Produtos {produtosTotal}</span>
            {produtosFiltrados.map(produto => (
            <ProdutoCard key={produto.id} produto={produto} />))}
            <span>Valor total: R$ {valorTotal}</span>
        </section>
    )
}
export default ListaProdutos;