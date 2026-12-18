import { Button, Card, Descriptions, Result } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { obterDAO } from '../../objetos/dao/index.mjs'

function data(valor) { return valor ? valor.split('-').reverse().join('/') : '—' }

export default function VisualizaPessoa() {
  const { tipo, id } = useParams()
  const pessoa = obterDAO(tipo)?.listar().find(p => p.id === id)
  if (!pessoa) return <Result status="404" title="Cadastro não encontrado" extra={<Link to="/listar">Voltar à listagem</Link>} />
  const e = pessoa.endereco || {}
  const itens = [
    { key: 'nome', label: 'Nome', children: pessoa.nome },
    { key: 'email', label: 'E-mail', children: pessoa.email },
    ...(tipo === 'PF' ? [
      { key: 'cpf', label: 'CPF', children: pessoa.cpf },
      { key: 'nascimento', label: 'Nascimento', children: data(pessoa.dataNascimento) },
      { key: 'titulo', label: 'Título eleitoral', children: pessoa.titulo ? [pessoa.titulo.numero, 'Zona ' + pessoa.titulo.zona, 'Seção ' + pessoa.titulo.secao].join(' · ') : '—' }
    ] : [
      { key: 'cnpj', label: 'CNPJ', children: pessoa.cnpj },
      { key: 'razao', label: 'Razão social', children: pessoa.razaosocial },
      { key: 'fantasia', label: 'Nome fantasia', children: pessoa.nomeFantasia },
      { key: 'ie', label: 'Inscrição estadual', children: pessoa.ie ? [pessoa.ie.numero, pessoa.ie.estado, data(pessoa.ie.dataRegistro)].join(' · ') : '—' }
    ]),
    { key: 'cep', label: 'CEP', children: e.cep },
    { key: 'logradouro', label: 'Logradouro', children: e.logradouro },
    { key: 'bairro', label: 'Bairro', children: e.bairro },
    { key: 'cidade', label: 'Cidade / UF', children: [e.cidade, e.uf].filter(Boolean).join(' / ') },
    { key: 'regiao', label: 'Região', children: e.regiao },
    { key: 'telefones', label: 'Telefones', children: (pessoa.telefones || []).map(t => '(' + t.ddd + ') ' + t.numero).join(', ') || '—' }
  ]
  return <Card className="page-card">
    <div className="eyebrow">Consulta · {tipo}</div>
    <h1>Detalhes do cadastro</h1>
    <Descriptions bordered column={{ xs: 1, sm: 2 }} items={itens} />
    <div className="form-actions">
      <Link to="/listar" state={{ tipo }}><Button>Voltar à listagem</Button></Link>
      <Link to={'/editar/' + tipo + '/' + id}><Button type="primary">Editar cadastro</Button></Link>
    </div>
  </Card>
}

