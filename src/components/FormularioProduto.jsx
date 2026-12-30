import { useState } from "react";
import BotaoLimpar from "./BotaoLimpar.jsx";

const formularioInicial = {
    nome: "",
    descricao: "",
    categoria: "",
    preco: "",
    quantidade: ""
};

const FormularioProduto = () => {
    const [formulario, setFormulario] = useState(formularioInicial);

    const handleLimpar = () => {
        setFormulario(formularioInicial);
    };
    
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormulario((formularioAtual) => ({...formularioAtual, [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log(formulario);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Cadastrar produto</h2>
            <div>
                <label htmlFor="nome">Nome</label>
                <input type="text" id="nome" name="nome" placeholder="Ex.:Monitor" value={formulario.nome} onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor="descricao">Descrição</label>
                <textarea id="descricao" 
                    name="descricao" 
                    placeholder="Descreva o produto" 
                    value={formulario.descricao} 
                    onChange={handleChange}/>
            </div>
            <div>
                <label htmlFor="categoria">Categoria</label>
                <select name="categoria" id="categoria" value={formulario.categoria} onChange={handleChange}>
                    <option value="">Selecione uma categoria</option>
                    <option value="Eletrônicos">Eletrônicos</option>
                    <option value="Periféricos">Periféricos</option>
                    <option value="Informática">Informática</option>
                    <option value="Acessórios">Acessórios</option>
                </select>
            </div>
            <div>
                <label htmlForl="preco">Preço (R$)</label>
                <input type="number" 
                    id="preco" 
                    name="preco" 
                    step={0.01} 
                    min={0.01} 
                    value={formulario.preco} 
                    onChange={handleChange} 
                    placeholder="0,00"/>
            </div>
            <div>
                <label htmlFor="quantidade" >Quantidade</label>
                <input type="number" 
                    id="quantidade" 
                    name="quantidade" 
                    step={1} 
                    min={0} 
                    value={formulario.quantidade} 
                    onChange={handleChange} 
                    placeholder="0"/>
            </div>
            <div>
                <BotaoLimpar onLimpar={handleLimpar}>Limpar</BotaoLimpar>
                <button type="submit">Cadastrar produto</button>
            </div>
        </form>
    );
};

export default FormularioProduto;