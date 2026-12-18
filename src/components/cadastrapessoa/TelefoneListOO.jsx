import { Button, Form, Input, Space } from 'antd'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'

export default function TelefoneListOO() {
  return <section>
    <h2>Telefones</h2>
    <Form.List name="telefones">
      {(fields, { add, remove }) => <>
        {fields.map(({ key, name, ...rest }) => <Space key={key} align="baseline" className="phone-row">
          <Form.Item {...rest} label="DDD" name={[name,'ddd']} rules={[{ required: true, pattern: /^\d{2}$/, message: 'Use 2 dígitos.' }]}>
            <Input maxLength={2} />
          </Form.Item>
          <Form.Item {...rest} label="Número" name={[name,'numero']} rules={[{ required: true, pattern: /^\d{8,9}$/, message: 'Use 8 ou 9 dígitos.' }]}>
            <Input maxLength={9} />
          </Form.Item>
          <Button type="text" danger icon={<MinusCircleOutlined />} aria-label="Remover telefone" onClick={() => remove(name)} />
        </Space>)}
        <Button icon={<PlusOutlined />} onClick={() => add()}>Adicionar telefone</Button>
      </>}
    </Form.List>
  </section>
}


