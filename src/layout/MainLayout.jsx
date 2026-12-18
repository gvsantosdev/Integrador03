import { useState } from 'react'
import { Button, Drawer, Layout, Menu } from 'antd'
import { AppstoreOutlined, MenuOutlined, PlusCircleOutlined, TeamOutlined } from '@ant-design/icons'
import { Link, Outlet, useLocation } from 'react-router-dom'

const itens = [
  { key: '/cadastrar', icon: <PlusCircleOutlined />, label: <Link to="/cadastrar">Cadastrar</Link> },
  { key: '/listar', icon: <TeamOutlined />, label: <Link to="/listar">Listar pessoas</Link> }
]

export default function MainLayout() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()
  const selecionado = pathname === '/cadastrar' ? '/cadastrar' : '/listar'
  return <Layout className="shell">
    <Layout.Header className="topbar">
      <Link className="brand" to="/cadastrar"><span className="brand-icon"><AppstoreOutlined /></span><span>Cadastro<span className="brand-light">Aqui</span></span></Link>
      <nav className="desktop-menu" aria-label="Navegação principal">
        <Menu theme="dark" mode="horizontal" selectedKeys={[selecionado]} items={itens} />
      </nav>
      <Button className="mobile-menu" type="text" icon={<MenuOutlined />} aria-label="Abrir menu" onClick={() => setAberto(true)} />
    </Layout.Header>
    <Drawer title="Navegação" placement="right" open={aberto} onClose={() => setAberto(false)}>
      <Menu mode="inline" selectedKeys={[selecionado]} items={itens} onClick={() => setAberto(false)} />
    </Drawer>
    <Layout.Content className="content"><Outlet /></Layout.Content>
    <Layout.Footer className="footer">CadastroWeb · Exercício Integrador 03</Layout.Footer>
  </Layout>
}

