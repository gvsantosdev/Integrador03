import { DatePicker, Form, Input } from 'antd'
const obrigatorio = [{ required: true, message: 'Informe este campo.' }]

export default function PFForm() {
  return <section>
    <h2>Pessoa física</h2>
    <div className="form-grid">
      <Form.Item name="cpf" label="CPF" rules={[...obrigatorio, { pattern: /^\d{11}$/, message: 'Use 11 dígitos.' }]}><Input maxLength={11} /></Form.Item>
      <Form.Item name="dataNascimento" label="Data de nascimento" rules={obrigatorio}><DatePicker format="DD/MM/YYYY" /></Form.Item>
      <Form.Item name={['titulo','numero']} label="Número do título eleitoral" rules={obrigatorio}><Input /></Form.Item>
      <Form.Item name={['titulo','zona']} label="Zona" rules={obrigatorio}><Input /></Form.Item>
      <Form.Item name={['titulo','secao']} label="Seção" rules={obrigatorio}><Input /></Form.Item>
    </div>
  </section>
}

