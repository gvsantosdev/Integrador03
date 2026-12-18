import { useRef, useState } from 'react'
import { App, Form, Input, Select, Spin } from 'antd'

const regioes = {
  Norte: ['AC','AP','AM','PA','RO','RR','TO'],
  Nordeste: ['AL','BA','CE','MA','PB','PE','PI','RN','SE'],
  'Centro-Oeste': ['DF','GO','MS','MT'],
  Sudeste: ['ES','MG','RJ','SP'],
  Sul: ['PR','RS','SC']
}
const estados = Object.values(regioes).flat().sort()
function obterRegiao(uf) {
  return Object.keys(regioes).find(r => regioes[r].includes(uf)) || ''
}
const obrigatorio = [{ required: true, message: 'Informe este campo.' }]

export default function EnderecoFormEX() {
  const { message } = App.useApp()
  const form = Form.useFormInstance()
  const [buscando, setBuscando] = useState(false)
  const requisicao = useRef(0)

  async function buscarCep(event) {
    const cep = event.target.value.replace(/\D/g, '')
    if (cep.length !== 8) return
    const numero = ++requisicao.current
    setBuscando(true)
    try {
      const resposta = await fetch('https://viacep.com.br/ws/' + cep + '/json/')
      if (!resposta.ok) throw new Error('Falha na consulta')
      const dados = await resposta.json()
      if (numero !== requisicao.current || (form.getFieldValue(['endereco','cep']) || '').replace(/\D/g, '') !== cep) return
      if (dados.erro) { message.warning('CEP não encontrado. Preencha o endereço manualmente.'); return }
      form.setFieldsValue({ endereco: {
        ...form.getFieldValue('endereco'), logradouro: dados.logradouro || '',
        bairro: dados.bairro || '', cidade: dados.localidade || '',
        uf: dados.uf || '', regiao: obterRegiao(dados.uf)
      } })
    } catch {
      if (numero === requisicao.current) message.warning('Não foi possível consultar o ViaCEP. Preencha o endereço manualmente.')
    } finally {
      if (numero === requisicao.current) setBuscando(false)
    }
  }

  return <section>
    <h2>Endereço</h2>
    <Spin spinning={buscando} description="Consultando ViaCEP">
      <div className="form-grid">
        <Form.Item label="CEP" name={['endereco','cep']} rules={[...obrigatorio, { pattern: /^\d{5}-?\d{3}$/, message: 'Informe um CEP de 8 dígitos.' }]}>
          <Input placeholder="00000-000" onBlur={buscarCep} maxLength={9} />
        </Form.Item>
        <Form.Item label="Logradouro" name={['endereco','logradouro']} rules={obrigatorio}><Input /></Form.Item>
        <Form.Item label="Bairro" name={['endereco','bairro']} rules={obrigatorio}><Input /></Form.Item>
        <Form.Item label="Cidade" name={['endereco','cidade']} rules={obrigatorio}><Input /></Form.Item>
        <Form.Item label="UF" name={['endereco','uf']} rules={obrigatorio}>
          <Select options={estados.map(uf => ({ value: uf }))} onChange={uf => form.setFieldValue(['endereco','regiao'], obterRegiao(uf))} />
        </Form.Item>
        <Form.Item label="Região" name={['endereco','regiao']} rules={obrigatorio}><Input readOnly /></Form.Item>
      </div>
    </Spin>
  </section>
}



