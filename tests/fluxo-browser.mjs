import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const browser = await chromium.launch({
  headless: true,
  channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome'
})
const page = await browser.newPage({ ignoreHTTPSErrors: true })
page.setDefaultTimeout(8000)
const erros = []
page.on('pageerror', e => erros.push(e.message))
const base = process.env.APP_URL || 'http://127.0.0.1:5173'
const preencher = async (id, valor) => page.locator('#' + id).fill(valor)
const data = async (id, valor) => {
  await preencher(id, valor)
  await page.locator('#' + id).press('Enter')
}

async function cadastrar(tipo, n) {
  await page.goto(base + '/cadastrar')
  if (tipo === 'PJ') await page.getByText('Pessoa jurídica', { exact: true }).click()
  await preencher('nome', tipo + ' Exemplo ' + n)
  await preencher('email', tipo.toLowerCase() + n + '@example.com')
  if (tipo === 'PF') {
    await preencher('cpf', '1234567890' + n)
    await data('dataNascimento', '15/03/1995')
    await preencher('titulo_numero', '123456789012')
    await preencher('titulo_zona', '123')
    await preencher('titulo_secao', '456')
  } else {
    await preencher('cnpj', '1234567800010' + n)
    await preencher('razaosocial', 'Empresa Exemplo ' + n)
    await preencher('nomeFantasia', 'Fantasia ' + n)
    await preencher('ie_numero', '123456789')
    await page.locator('#ie_estado').click()
    await page.keyboard.type('SP'); await page.keyboard.press('Enter')
    await data('ie_dataRegistro', '10/04/2020')
  }
  await preencher('endereco_cep', '01001000')
  await page.locator('#endereco_cep').press('Tab')
  try {
    await page.waitForFunction(() => document.querySelector('#endereco_cidade')?.value, { timeout: 10000 })
  } catch {
    console.log('ViaCEP indisponível nesta execução. Preenchimento manual utilizado.')
    await preencher('endereco_logradouro', 'Praça da Sé')
    await preencher('endereco_bairro', 'Sé')
    await preencher('endereco_cidade', 'São Paulo')
    await page.locator('#endereco_uf').click()
    await page.keyboard.type('SP'); await page.keyboard.press('Enter')
  }
  await preencher('telefones_0_ddd', '11')
  await preencher('telefones_0_numero', '987654321')
  await page.getByRole('button', { name: 'Adicionar telefone' }).click()
  await preencher('telefones_1_ddd', '21')
  await preencher('telefones_1_numero', '987654322')
  await page.getByRole('button', { name: 'Salvar cadastro' }).evaluate(el => el.click())
  await page.waitForURL('**/listar')
}

try {
  await cadastrar('PF', 1)
  await cadastrar('PF', 2)
  await cadastrar('PJ', 1)
  await cadastrar('PJ', 2)
  const dados = await page.evaluate(() => ({
    PF: JSON.parse(localStorage.getItem('pessoasFisicas')),
    PJ: JSON.parse(localStorage.getItem('pessoasJuridicas'))
  }))
  assert.equal(dados.PF.length, 2)
  assert.equal(dados.PJ.length, 2)
  assert.ok(dados.PF.every(p => p.id && p.dataNascimento && p.telefones.length === 2))
  assert.ok(dados.PJ.every(p => p.id && p.nomeFantasia && p.ie.numero))
  for (const tipo of ['PF', 'PJ']) {
    await page.goto(base + '/listar')
    await page.getByText(tipo, { exact: true }).click()
    await page.getByPlaceholder('Filtrar por nome').fill(tipo + ' Exemplo 1')
    await page.waitForFunction(() => document.querySelectorAll('tbody tr[data-row-key]').length === 1)
    assert.equal(await page.locator('tbody tr[data-row-key]').count(), 1)
    await page.getByRole('link', { name: 'Visualizar' }).click()
    await page.getByText(tipo === 'PF' ? '15/03/1995' : 'Fantasia 1', { exact: true }).waitFor()
    await page.getByRole('link', { name: 'Editar cadastro' }).click()
    if (tipo === 'PF') await data('dataNascimento', '20/05/1996')
    else await preencher('nomeFantasia', 'Fantasia Atualizada')
    await page.getByRole('button', { name: 'Salvar cadastro' }).evaluate(el => el.click())
    await page.waitForURL('**/listar')
    await page.getByRole('link', { name: 'Visualizar' }).first().click()
    await page.getByText(tipo === 'PF' ? '20/05/1996' : 'Fantasia Atualizada', { exact: true }).waitFor()
    await page.getByRole('link', { name: 'Voltar à listagem' }).click()
    await page.getByRole('button', { name: 'Excluir' }).first().click()
    await page.getByRole('button', { name: 'Cancelar', exact: true }).click()
    await page.getByRole('button', { name: 'Excluir' }).first().click()
    await page.getByRole('button', { name: 'Excluir', exact: true }).last().click()
    await page.waitForFunction(chave => JSON.parse(localStorage.getItem(chave)).length === 1,
      tipo === 'PF' ? 'pessoasFisicas' : 'pessoasJuridicas')
  }
  assert.deepEqual(erros, [])
  console.log('CRUD validado para PF e PJ.')
} catch (erro) {
  console.log('URL:', page.url(), 'Erros:', erros, 'Campos:', await page.locator('input').evaluateAll(els => els.map(e => [e.id, e.value])), 'Página:', await page.locator('body').innerText())
  throw erro
} finally {
  await browser.close()
}










