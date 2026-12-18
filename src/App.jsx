import { BrowserRouter } from 'react-router-dom'
import { App as AntApp, ConfigProvider } from 'antd'
import ptBR from 'antd/locale/pt_BR'
import AppRoutes from './routes/AppRoutes'
import './App.css'

export default function App() {
  return <ConfigProvider locale={ptBR} theme={{ token: { colorPrimary: '#176b62', borderRadius: 8, fontFamily: 'Inter, system-ui, Segoe UI, sans-serif' } }}>
    <AntApp><BrowserRouter><AppRoutes /></BrowserRouter></AntApp>
  </ConfigProvider>
}


