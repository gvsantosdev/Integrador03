import { useEffect } from 'react'
import { Button, Card, Form, Input, Radio, Result } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import dayjs from 'dayjs'
import PF from '../../objetos/pessoas/PF.mjs'
import PJ from '../../objetos/pessoas/PJ.mjs'
import Endereco from '../../objetos/pessoas/Endereco.mjs'
import Telefone from '../../objetos/pessoas/Telefone.mjs'
import Titulo from '../../objetos/pessoas/Titulo.mjs'
import IE from '../../objetos/pessoas/IE.mjs'
import { obterDAO } from '../../objetos/dao/index.mjs'
import EnderecoFormEX from './EnderecoFormEX'
import TelefoneListOO from './TelefoneListOO'
import PFForm from './PFForm'
import PJForm from './PJForm'

function criarPessoa(v) {
  const pessoa = v.tipo === 'PF' ? new PF() : new PJ()
  pessoa.setNome(v.nome)
  pessoa.setEmail(v.email)
  const e = new Endereco()
  e.setCep(v.endereco.cep)
  e.setLogradouro(v.endereco.logradouro)
  e.setBairro(v.endereco.bairro)
  e.setCidade(v.endereco.cidade)
  e.setUf(v.endereco.uf)
  e.setRegiao(v.endereco.regiao)
  pessoa.setEndereco(e)
  for (const item of v.telefones || []) {
    const telefone = new Telefone()
    telefone.setDdd(item.ddd)
    telefone.setNumero(item.numero)
    pessoa.addTelefone(telefone)
  }
  if (v.tipo === 'PF') {
    pessoa.setCPF(v.cpf)
    pessoa.setDataNascimento(v.dataNascimento.format('YYYY-MM-DD'))
    const titulo = new Titulo()
    titulo.setNumero(v.titulo.numero)
    titulo.setZona(v.titulo.zona)
    titulo.setSecao(v.titulo.secao)
    pessoa.setTitulo(titulo)
  } else {
    pessoa.setCNPJ(v.cnpj)
    pessoa.setRazaosocial(v.razaosocial)
    pessoa.setNomeFantasia(v.nomeFantasia)
    const ie = new IE()
    ie.setNumero(v.ie.numero)
    ie.setEstado(v.ie.estado)
    ie.setDataRegistro(v.ie.dataRegistro.format('YYYY-MM-DD'))
    pessoa.setIE(ie)
  }
  return pessoa
}

export default function PessoaFormOO() {
  const { tipo: tipoParam, id } = useParams()
  const editando = Boolean(id)
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const tipo = Form.useWatch('tipo', form) || tipoParam || 'PF'

  useEffect(() => {
    form.resetFields()
    if (!id) return
    const pessoa = obterDAO(tipoParam)?.listar().find(p => p.id === id)
    if (!pessoa) return
    form.setFieldsValue({
      ...pessoa, tipo: tipoParam,
      dataNascimento: pessoa.dataNascimento ? dayjs(pessoa.dataNascimento) : null,
      ie: pessoa.ie ? {
        ...pessoa.ie, dataRegistro: pessoa.ie.dataRegistro ? dayjs(pessoa.ie.dataRegistro) : null
      } : undefined
    })
  }, [form, id, tipoParam])

  if (editando && !obterDAO(tipoParam)?.listar().find(p => p.id === id)) {
    return <Result status="404" title="Cadastro não encontrado" extra={<Link to="/listar">Voltar à listagem</Link>} />
  }

  function onFinish(values) {
    const pessoa = criarPessoa(values)
    const dao = obterDAO(values.tipo)
    if (editando) dao.atualizar(id, pessoa)
    else dao.salvar(pessoa)
    navigate('/listar', { state: { tipo: values.tipo } })
  }

  return <Card className="page-card">
    <div className="eyebrow">Cadastro de pessoas</div>
    <h1>{editando ? 'Editar cadastro' : 'Novo cadastro'}</h1>
    <p className="intro">Preencha os dados de identificação, endereço e contato.</p>
    <Form form={form} layout="vertical" initialValues={{ tipo: 'PF', telefones: [{}] }} onFinish={onFinish}>
      <Form.Item name="tipo" label="Tipo de pessoa" rules={[{ required: true }]}>
        <Radio.Group disabled={editando} optionType="button" options={[
          { label: 'Pessoa física', value: 'PF' }, { label: 'Pessoa jurídica', value: 'PJ' }
        ]} />
      </Form.Item>
      <section>
        <h2>Identificação</h2>
        <div className="form-grid">
          <Form.Item name="nome" label={tipo === 'PF' ? 'Nome completo' : 'Nome do responsável / identificação'} rules={[{ required: true, whitespace: true, message: 'Informe o nome.' }]}><Input /></Form.Item>
          <Form.Item name="email" label="E-mail" rules={[{ required: true, type: 'email', message: 'Informe um e-mail válido.' }]}><Input /></Form.Item>
        </div>
      </section>
      {tipo === 'PF' ? <PFForm /> : <PJForm />}
      <EnderecoFormEX />
      <TelefoneListOO />
      <div className="form-actions">
        <Button onClick={() => navigate('/listar', { state: { tipo } })}>Cancelar</Button>
        <Button type="primary" htmlType="submit">Salvar cadastro</Button>
      </div>
    </Form>
  </Card>
}


