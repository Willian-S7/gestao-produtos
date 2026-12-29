const ProdutoCard = ({dados}) => {
    return(
        <div>
            <h3>{dados.nome}</h3>
            <p>{dados.preco}</p>
            <span>{dados.id}</span>
            <p>{dados.descricao}</p>
            <p>{dados.quantidade}</p>
            <span>{dados.ativo ? 'Ativo' : 'Inativo'}</span>
        </div>
    )
}

export default ProdutoCard;