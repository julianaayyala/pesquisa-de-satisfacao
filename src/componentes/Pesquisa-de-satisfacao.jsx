import Item from "./Item-avaliacao";
import { useState } from "react";

export default function Pesquisa(props){
    const [listaPesquisa, setListaPesquisa] = useState(props.listaPesquisa)
    const [notaPesquisa, setNotaPesquisa] = useState(0)
    const [showElement, setShowElement] = useState(false)
    const showOrHide = () => setShowElement(true)
    const naoRespondidas = listaPesquisa.filter(pesquisa => pesquisa.avaliacao === null).length
    
    
    const avaliou=(id, marcou, nota)=>{
        const novaListaPesquisa = listaPesquisa.map(pesquisa=>{
            if(id==pesquisa.id){
                const novoObjetoPesquisa={...pesquisa, avaliacao:marcou, nota:nota}
                console.log(novoObjetoPesquisa);
                
                return novoObjetoPesquisa
            } else {
                return pesquisa
            }
        })
        setListaPesquisa(novaListaPesquisa)
        
        let novoValorNotaPesquisa = novaListaPesquisa.reduce((acumulador, atual) => acumulador + atual.nota,0) / novaListaPesquisa.length
        console.log(novaListaPesquisa);
        console.log(novoValorNotaPesquisa);
        
        setNotaPesquisa(novoValorNotaPesquisa)
    }

    const finalizar=(todasMarcadas)=>{
        if(todasMarcadas){
            alert("Obrigada por Responder!")
            showOrHide()
        } else {
            alert("Preencha todos os itens")
        }
    }

    return <>
            <h2>Pesquisa de Satisfação</h2>
            <br/>
            {listaPesquisa.map(pesquisa=><>
                <Item 
                    pesquisa={pesquisa.pesquisa}
                    avaliacao={pesquisa.avaliacao}
                    nota={pesquisa.nota}
                    onAvaliou={(marcou, nota)=>avaliou(pesquisa.id, marcou, nota)
                    }
                />
            </>)}
            
            { !showElement ? <h4>Você não respondeu {naoRespondidas} das avaliações</h4> : null }
            { !showElement ? <button onClick={()=>finalizar(naoRespondidas > 0 ? false : true)}>Finalizar</button> : null }
            
            { showElement ? <h3>Obrigado por Responder</h3> : null }
            { showElement ? <h4>Média da avaliação {Number(notaPesquisa)}</h4> : null }
            { showElement ? <button>Nova Pesquisa</button> : null }
       
    </>
}