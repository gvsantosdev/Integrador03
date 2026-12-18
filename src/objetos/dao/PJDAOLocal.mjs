import LocalDAO from './LocalDAO.mjs'

export default class PJDAOLocal extends LocalDAO {
  constructor() { super('pessoasJuridicas') }
  toPlain(pj) {
    const ie = pj.getIE()
    return {
      ...super.toPlain(pj), cnpj: pj.getCNPJ(), razaosocial: pj.getRazaosocial(),
      nomeFantasia: pj.getNomeFantasia(),
      ie: ie ? { numero: ie.getNumero(), estado: ie.getEstado(), dataRegistro: ie.getDataRegistro() } : null
    }
  }
}

