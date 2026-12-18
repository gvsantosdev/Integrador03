import LocalDAO from './LocalDAO.mjs'

export default class PFDAOLocal extends LocalDAO {
  constructor() { super('pessoasFisicas') }
  toPlain(pf) {
    const t = pf.getTitulo()
    return {
      ...super.toPlain(pf), cpf: pf.getCPF(), dataNascimento: pf.getDataNascimento(),
      profissao: pf.getProfissao(), estadocivil: pf.getEstadocivil(),
      titulo: t ? { numero: t.getNumero(), zona: t.getZona(), secao: t.getSecao() } : null
    }
  }
}

