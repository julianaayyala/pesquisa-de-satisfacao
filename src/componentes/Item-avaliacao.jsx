import bomDesativado from './imagens/bomDesativado.png'
import neutroDesativado from './imagens/neutroDesativado.png'
import ruimDesativado from './imagens/ruimDesativado.png'

import bomAtivado from './imagens/bomAtivado.png'
import neutroAtivado from './imagens/neutroAtivado.png'
import ruimAtivado from './imagens/ruimAtivado.png'
import { useState } from 'react'

export default function Item(props){
    const [bom, setBom] = useState(bomDesativado)
    const [neutro, setNuetro] = useState(neutroDesativado)  
    const [ruim, setRuim] = useState(ruimDesativado) 
    const [nota, setNota] = useState(0)
    
    const mudarCara=(cara)=>{
        
        if(cara == 'ativarCaraRuim'){
            props.onAvaliou(true, 0)
            setNota(0)
            setRuim(ruimAtivado)
            setBom(bomDesativado)
            setNuetro(neutroDesativado)
        } else if(cara == 'ativarCaraNeutra'){
            props.onAvaliou(true, 3)
            setNota(3)
            setRuim(ruimDesativado)
            setBom(bomDesativado)
            setNuetro(neutroAtivado)
        
        } else if(cara == 'ativarCaraBoa'){
            props.onAvaliou(true, 5)
            setNota(5)
            setRuim(ruimDesativado)
            setBom(bomAtivado)
            setNuetro(neutroDesativado)
      
        }
    }

    return (
        <div>
            <h4>{props.pesquisa}</h4>
            <h5>{nota}</h5>
            <img src={ruim} onClick={()=>mudarCara('ativarCaraRuim')} />
            <img src={neutro} onClick={()=>mudarCara('ativarCaraNeutra')}/>   
            <img src={bom} onClick={()=>mudarCara('ativarCaraBoa')}/>  
        </div>
    )
}