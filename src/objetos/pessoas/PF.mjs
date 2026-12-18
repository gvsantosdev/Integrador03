import Pessoa from './Pessoa.mjs'
import Titulo from './Titulo.mjs'

export default class PF extends Pessoa {
  #cpf
  #titulo
  #dataNascimento
  #profissao
  #estadocivil

  setCPF(valor) { if (!valor) return false; this.#cpf = valor; return true }
  getCPF() { return this.#cpf }
  setTitulo(valor) {
    if (!(valor instanceof Titulo)) return false
    this.#titulo = valor
    valor.setPF(this)
    return true
  }
  getTitulo() { return this.#titulo }
  setDataNascimento(valor) {
    if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor) || Number.isNaN(Date.parse(valor))) return false
    this.#dataNascimento = valor
    return true
  }
  getDataNascimento() { return this.#dataNascimento }
  setProfissao(valor) { if (!valor) return false; this.#profissao = valor; return true }
  getProfissao() { return this.#profissao }
  setEstadocivil(valor) { if (!valor) return false; this.#estadocivil = valor; return true }
  getEstadocivil() { return this.#estadocivil }
}

