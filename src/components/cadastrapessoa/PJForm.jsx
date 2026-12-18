import { DatePicker, Form, Input, Select } from 'antd'
const obrigatorio = [{ required: true, message: 'Informe este campo.' }]
const ufs = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')

export default function PJForm() {
  return <section>
    <h2>Pessoa jurídica</h2>
    <div className="form-grid">
      <Form.Item name="cnpj" label="CNPJ" rules={[...obrigatorio, { pattern: /^\d{14}$/, message: 'Use 14 dígitos.' }]}><Input maxLength={14} /></Form.Item>
      <Form.Item name="razaosocial" label="Razão social" rules={obrigatorio}><Input /></Form.Item>
      <Form.Item name="nomeFantasia" label="Nome fantasia" rules={[{ required: true, whitespace: true, message: 'Informe o nome fantasia.' }]}><Input /></Form.Item>
      <Form.Item name={['ie','numero']} label="Inscrição estadual" rules={obrigatorio}><Input /></Form.Item>
      <Form.Item name={['ie','estado']} label="UF da inscrição" rules={obrigatorio}><Select options={ufs.map(value => ({ value }))} /></Form.Item>
      <Form.Item name={['ie','dataRegistro']} label="Data de registro da IE" rules={obrigatorio}><DatePicker format="DD/MM/YYYY" /></Form.Item>
    </div>
  </section>
}

