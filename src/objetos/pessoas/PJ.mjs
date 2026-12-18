import Pessoa from './Pessoa.mjs'
import IE from './IE.mjs'

export default class PJ extends Pessoa {
  #cnpj
  #ie
  #razaosocial
  #nomeFantasia

  setCNPJ(valor) { if (!valor || valor.length < 14) return false; this.#cnpj = valor; return true }
  getCNPJ() { return this.#cnpj }
  setIE(valor) {
    if (!(valor instanceof IE)) return false
    this.#ie = valor
    valor.setPJ(this)
    return true
  }
  getIE() { return this.#ie }
  setRazaosocial(valor) { if (!valor) return false; this.#razaosocial = valor; return true }
  getRazaosocial() { return this.#razaosocial }
  setNomeFantasia(valor) {
    if (typeof valor !== 'string' || !valor.trim()) return false
    this.#nomeFantasia = valor.trim()
    return true
  }
  getNomeFantasia() { return this.#nomeFantasia }
}

