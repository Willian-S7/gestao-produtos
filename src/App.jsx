import Cabecalho from "./components/Cabecalho.jsx";
import ListaProdutos from "./components/ListaProdutos.jsx";

const produtos = [
    {
        id: 1,
        nome: "Monitor",
        preco: 1500,
        quantidade: 10,
        descricao: "Monitor 27 polegadas",
        categoria: "Eletrônicos",
        ativo: true
    },
    {
        id: 2,
        nome: "Mouse",
        preco: 150,
        quantidade: 20,
        descricao: "Mouse sem fio",
        categoria: "Periféricos",
        ativo: true
    }
];

function App() {
    return (
        <>
            <header>
                <Cabecalho />
            </header>
            <main>
                <ListaProdutos produtos={produtos}/>
            </main>
        </>
    )
}

export default App;