import { useState } from 'react'
import { App, Button, Card, Input, Popconfirm, Radio, Space, Table } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import { obterDAO } from '../../objetos/dao/index.mjs'

export default function ListaPessoas() {
  const { message } = App.useApp()
  const location = useLocation()
  const [tipo, setTipo] = useState(location.state?.tipo === 'PJ' ? 'PJ' : 'PF')
  const [filtro, setFiltro] = useState('')
  const [, atualizar] = useState(0)
  const registros = obterDAO(tipo).listar().filter(p => p.nome.toLocaleLowerCase('pt-BR').includes(filtro.trim().toLocaleLowerCase('pt-BR')))

  function excluir(id) {
    obterDAO(tipo).excluir(id)
    atualizar(n => n + 1)
    message.success('Cadastro excluído.')
  }
  const colunas = [
    { title: 'Nome', dataIndex: 'nome' },
    { title: tipo === 'PF' ? 'CPF' : 'CNPJ', dataIndex: tipo === 'PF' ? 'cpf' : 'cnpj' },
    { title: tipo === 'PF' ? 'Nascimento' : 'Nome fantasia', dataIndex: tipo === 'PF' ? 'dataNascimento' : 'nomeFantasia',
      render: valor => tipo === 'PF' && valor ? valor.split('-').reverse().join('/') : valor || '—' },
    { title: 'Ações', key: 'acoes', render: (_, p) => <Space wrap>
      <Link to={'/visualizar/' + tipo + '/' + p.id}>Visualizar</Link>
      <Link to={'/editar/' + tipo + '/' + p.id}>Editar</Link>
      <Popconfirm title="Excluir este cadastro?" description="Esta ação remove o registro local." okText="Excluir" cancelText="Cancelar" onConfirm={() => excluir(p.id)}>
        <Button type="link" danger>Excluir</Button>
      </Popconfirm>
    </Space> }
  ]
  return <Card className="page-card">
    <div className="eyebrow">Consulta</div>
    <h1>Cadastro de pessoas</h1>
    <p className="intro">Consulte e gerencie os registros armazenados neste navegador.</p>
    <div className="list-controls">
      <Radio.Group value={tipo} onChange={e => { setTipo(e.target.value); setFiltro('') }} optionType="button"
        options={[{ label: 'PF', value: 'PF' }, { label: 'PJ', value: 'PJ' }]} />
      <Input.Search placeholder="Filtrar por nome" value={filtro} onChange={e => setFiltro(e.target.value)} allowClear />
      <Link to="/cadastrar"><Button type="primary">Novo cadastro</Button></Link>
    </div>
    <Table rowKey="id" columns={colunas} dataSource={registros} pagination={{ pageSize: 8 }} scroll={{ x: 650 }} />
  </Card>
}


