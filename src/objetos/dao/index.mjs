import PFDAOLocal from './PFDAOLocal.mjs'
import PJDAOLocal from './PJDAOLocal.mjs'

export function obterDAO(tipo) {
  if (tipo === 'PF') return new PFDAOLocal()
  if (tipo === 'PJ') return new PJDAOLocal()
  return null
}

