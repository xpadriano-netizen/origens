// node --test servidor/servidor.test.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { criar, juntar, lerChave, montarPergunta } from './servidor.mjs'

const O = 'https://xpadriano-netizen.github.io'
async function ligado(corpo, op) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'or-')), s = criar(dir, op); await new Promise(r => s.listen(0, '127.0.0.1', r))
  const url = `http://127.0.0.1:${s.address().port}`, chave = lerChave(dir)
  const post = (rota, b, k = chave) => fetch(url + rota, { method: 'POST', headers: { authorization: 'Bearer ' + k, origin: O }, body: typeof b === 'string' ? b : JSON.stringify(b) })
  try { await corpo({ dir, url, post }) } finally { s.closeAllConnections(); s.close() }
}
const nota = (t, d = 1) => ({ t, d })

test('mudança sobre a versão atual vale, mesmo com relógio atrasado', () => {
  const d = juntar({}, { 'n:tales': { v: nota('a'), t: 100, base: 0 } }, 1000)
  juntar(d, { 'n:tales': { v: nota('b'), t: 5, base: d['n:tales'].t } }, 1000)
  assert.equal(d['n:tales'].v.t, 'b'); assert.ok(d['n:tales'].t > 100)
})
test('anotação mudada em dois aparelhos não perde texto, e repetir o envio não duplica', () => {
  const d = juntar({}, { 'n:tales': { v: nota('do celular'), t: 100, base: 0 } }, 1000), m = { 'n:tales': { v: nota('do laptop'), t: 200, base: 0 } }
  juntar(d, m, 1000); juntar(d, m, 1000)
  assert.equal(d['n:tales'].v.t, 'do celular\n\n[De outro aparelho]\ndo laptop')
  juntar(d, { 'n:tales': { v: null, t: 900, base: 1 } }, 1000); assert.ok(d['n:tales'].v)
})
test('desmarcar vence marca antiga; melhor resultado só sobe; relógio adiantado é cortado', () => {
  const d = juntar({}, { 'l:gauss': { v: null, t: 500, base: 0 }, melhor: { v: 7, t: 1, base: 0 } }, 1000)
  juntar(d, { 'l:gauss': { v: 50, t: 50, base: 0 }, melhor: { v: 4, t: 9, base: 0 }, 'c:gauss1': { v: 2, t: 9e15, base: 0 } }, 1000)
  assert.equal(d['l:gauss'].v, null); assert.equal(d.melhor.v, 7); assert.equal(d['c:gauss1'].t, 1000)
})
test('exige a chave, recusa formato estranho e não muda nada', () => ligado(async ({ dir, url, post }) => {
  assert.equal((await post('/sincronizar', { mudancas: {} }, 'ERRADA')).status, 403); assert.equal((await post('/claude', { texto: 'x' }, '')).status, 403)
  for (const m of [{ '__proto__x': { v: 1 } }, { 'n:a': { v: 'texto' } }, { 'l:a': { v: 'x' } }, { 'l:../a': { v: 1 } }]) assert.equal((await post('/sincronizar', { mudancas: m })).status, 400)
  assert.equal((await post('/sincronizar', 'oi')).status, 400); assert.equal((await post('/sincronizar', 'null')).status, 400)
  assert.equal((await fetch(url + '/dados.json')).status, 404); assert.ok(!fs.existsSync(path.join(dir, 'dados.json')))
}))
test('guarda no disco, com e sem o prefixo, e só o app recebe permissão do navegador', () => ligado(async ({ dir, url, post }) => {
  assert.equal((await post('/origens/sincronizar', { mudancas: { 'l:tales': { v: 5, t: 5, base: 0 } } })).status, 200)
  assert.deepEqual((await (await post('/sincronizar', {})).json()).dados, { 'l:tales': { v: 5, t: 5 } })
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'dados.json'), 'utf8'))['l:tales'].v, 5)
  const pre = o => fetch(url + '/sincronizar', { method: 'OPTIONS', headers: { origin: o } })
  assert.equal((await pre(O)).headers.get('access-control-allow-origin'), O); assert.equal((await pre('https://outro.com')).headers.get('access-control-allow-origin'), null)
}))
test('pergunta ao Claude: monta o contexto, respeita o limite e exige trecho', async () => {
  const vistos = []
  await ligado(async ({ post }) => {
    const r = await post('/claude', { texto: 'gnômon', pagina: 'Tales', contexto: 'c', conversa: [{ p: 'antes', r: 'sim' }], pergunta: 'E depois?', web: true })
    assert.equal((await r.json()).resposta, 'ok'); assert.match(vistos[0][0], /Tales[\s\S]*gnômon[\s\S]*antes[\s\S]*sim[\s\S]*E depois\?/); assert.equal(vistos[0][1], true)
    assert.equal((await post('/claude', {})).status, 400); assert.equal((await post('/claude', { texto: 'x' })).status, 429)
  }, { porDia: 1, perguntar: async (...a) => { vistos.push(a); return 'ok' } })
  assert.throws(() => montarPergunta({ texto: ' ' }))
})
