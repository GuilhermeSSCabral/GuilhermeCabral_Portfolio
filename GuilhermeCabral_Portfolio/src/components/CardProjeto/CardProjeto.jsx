import { useState } from 'react'
import Card from '../Card/Card.jsx'
import Badge from '../Badge/Badge.jsx'
import Button from '../Button/Button.jsx'
import Icone from '../Icone/Icone.jsx'
import { coresDasTecnologias } from '../../data/tecnologias.js'

function CardProjeto({
  titulo,
  descricao,
  tecnologias = [],
  imagem,
  repositorio,
}) {
  const [curtido, setCurtido] = useState(false)

  function curtir() {
    setCurtido((atual) => !atual)
  }

  return (
    <Card>
      {imagem && (
        <img className="cartao__imagem" src={imagem} alt={`Banner de ${titulo}`} />
      )}
      <h3>{titulo}</h3>
      <p className="cartao__descricao">{descricao}</p>
      <div className="lista-etiquetas">
        {tecnologias.map((tec) => (
          <Badge key={tec} texto={tec} cor={coresDasTecnologias[tec]} />
        ))}
      </div>
      <div className="cartao__rodape">
        <Button href={repositorio} target="_blank" rel="noreferrer">
          Ver projeto
        </Button>
        <button
          type="button"
          className={curtido ? 'curtir curtir--ativo' : 'curtir'}
          onClick={curtir}
          aria-label={curtido ? `Descurtir ${titulo}` : `Curtir ${titulo}`}
          aria-pressed={curtido}
        >
          <Icone nome="coracao" tamanho={18} />
          {curtido ? 1 : 0}
        </button>
      </div>
    </Card>
  )
}

export default CardProjeto