// Os objetos de domínio são convertidos em dados simples antes da gravação.
export default class LocalDAO {
  constructor(chave) { this.chave = chave }
  listar() { return JSON.parse(localStorage.getItem(this.chave) || '[]') }
  gerarId() { return crypto.randomUUID() }
  gravar(lista) { localStorage.setItem(this.chave, JSON.stringify(lista)) }
  toPlain(pessoa) {
    const e = pessoa.getEndereco()
    return {
      nome: pessoa.getNome(), email: pessoa.getEmail(),
      endereco: e ? {
        cep: e.getCep(), logradouro: e.getLogradouro(), bairro: e.getBairro(),
        cidade: e.getCidade(), uf: e.getUf(), regiao: e.getRegiao()
      } : null,
      telefones: pessoa.getTelefones().map(t => ({ ddd: t.getDdd(), numero: t.getNumero() }))
    }
  }
  salvar(pessoa) {
    const lista = this.listar()
    const registro = { ...this.toPlain(pessoa), id: this.gerarId() }
    this.gravar([...lista, registro])
    return registro
  }
  atualizar(id, pessoa) {
    const lista = this.listar()
    if (!lista.some(p => p.id === id)) return false
    this.gravar(lista.map(p => p.id === id ? { ...this.toPlain(pessoa), id } : p))
    return true
  }
  excluir(id) { this.gravar(this.listar().filter(p => p.id !== id)) }
}

