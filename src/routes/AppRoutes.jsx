import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import PessoaFormOO from '../components/cadastrapessoa/PessoaFormOO'
import ListaPessoas from '../components/listapessoas/ListaPessoas'
import VisualizaPessoa from '../components/visualizapessoa/VisualizaPessoa'

export default function AppRoutes() {
  return <Routes>
    <Route element={<MainLayout />}>
      <Route index element={<Navigate to="/cadastrar" replace />} />
      <Route path="/cadastrar" element={<PessoaFormOO />} />
      <Route path="/listar" element={<ListaPessoas />} />
      <Route path="/visualizar/:tipo/:id" element={<VisualizaPessoa />} />
      <Route path="/editar/:tipo/:id" element={<PessoaFormOO />} />
      <Route path="*" element={<Navigate to="/cadastrar" replace />} />
    </Route>
  </Routes>
}

