// Pesquisa a partir de uma palavra ou frase selecionada: dicionário, Wikipédia, internet e Claude.
window.PESQUISA = function({app, el, sinc, pagina, anotar}){
  const E = encodeURIComponent, link = (u, t, c) => { const a = el("a",{class:c || "bot",href:u,target:"_blank",rel:"noopener"}); a.textContent = t; return a; }, par = t => { const p = el("p"); p.textContent = t; return p; };
  const curto = (t, n) => t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t;
  let sel = null, vez = 0;
  const barra = el("div",{class:"psq-b",role:"toolbar","aria-label":"Pesquisar o trecho selecionado"}), folha = el("dialog",{class:"psq","aria-label":"Pesquisa"});
  barra.hidden = true; document.body.append(barra, folha); folha.addEventListener("click", e => { if(e.target === folha) folha.close(); }); folha.addEventListener("close", () => { vez++; });
  const ABAS = [["Dicionário",dicionario],["Wikipédia",wikipedia],["Internet",internet],["Claude",claude]];
  ABAS.forEach(([n]) => { const b = el("button",{type:"button"},n); b.onpointerdown = e => e.preventDefault(); b.onclick = () => abre(n); barra.appendChild(b); });

  function olha(){
    const s = getSelection(), t = s && !s.isCollapsed ? s.toString().replace(/\s+/g," ").trim() : "", no = t && s.getRangeAt(0).commonAncestorContainer, e = no && (no.nodeType === 1 ? no : no.parentElement);
    if(!t || t.length < 2 || !app.contains(e) || e.closest("textarea,input,svg")){ barra.hidden = true; return; }
    const bloco = e.closest("p,li,dd,h1,h2,h3,figcaption,blockquote,.carta") || e;
    sel = {t:t.slice(0,1500), ctx:bloco === app ? "" : bloco.textContent.replace(/\s+/g," ").trim().slice(0,3000), pg:pagina(), conversa:[]}; barra.hidden = false;
  }
  let tm; document.addEventListener("selectionchange", () => { clearTimeout(tm); tm = setTimeout(olha, 200); }); addEventListener("hashchange", () => { barra.hidden = true; if(folha.open) folha.close(); });

  function abre(nome){
    barra.hidden = true; const meu = ++vez, vale = () => meu === vez; folha.textContent = "";
    const fe = el("button",{type:"button",class:"psq-x","aria-label":"Fechar",onclick:() => folha.close()},"×"), h = el("h2"), ab = el("nav",{class:"atalhos","aria-label":"Onde pesquisar"}), z = el("div",{class:"psq-z","aria-live":"polite"});
    h.textContent = "“" + curto(sel.t, 90) + "”"; ABAS.forEach(([n]) => ab.appendChild(el("button",{type:"button","aria-pressed":n === nome,onclick:() => abre(n)},n))); folha.append(fe, h, ab, z);
    if(!folha.open) folha.showModal(); ABAS.find(a => a[0] === nome)[1](z, vale);
  }
  // guarda o achado na anotação da página, que também é sincronizada
  function guardar(z, texto){ if(!sel.pg.id) return; const b = el("button",{class:"bot",type:"button"},"Guardar nas anotações"); b.onclick = () => { const ok = anotar(sel.pg.id, texto); b.textContent = ok ? "Guardado ✓" : "Não foi possível guardar"; b.disabled = ok; }; z.appendChild(b); }
  async function api(site, q){ const c = new AbortController(), r = setTimeout(() => c.abort(), 12000); try{ const x = await fetch(`https://pt.${site}.org/w/api.php?origin=*&format=json&formatversion=2&action=query&${q}`, {signal:c.signal}); if(!x.ok) throw Error(); return await x.json(); }finally{ clearTimeout(r); } }
  const semRede = "Não consegui consultar agora. Confira a internet e tente de novo.";

  // Wikcionário: fica com a parte em português e com as classes de palavra (substantivo, verbo...)
  function verbete(x){
    const out = []; let pt = false, usa = false, nivel = 0;
    for(const l of x.split("\n")){ const m = /^(=+)\s*(.+?)\s*\1$/.exec(l.trim());
      if(m){ const n = m[1].length, t = m[2]; if(/^portugu[eê]s$/i.test(t)){ pt = true; usa = false; nivel = n; } else if(n <= nivel) pt = false; else if(pt){ usa = /^(substantivo|adjetivo|verbo|adv[eé]rbio|pronome|preposi|conjun|numeral|artigo|interjei|locu|express|forma|sigla|prefixo|sufixo|etimologia)/i.test(t); if(usa) out.push(["h3",t]); } }
      else if(pt && usa && l.trim()) out.push(["p",l.trim()]); }
    return out.filter((a,i) => a[0] === "p" || (out[i+1] || [])[0] === "p").slice(0,24);
  }
  async function dicionario(z, vale){
    const p = sel.t.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,""), m = p.toLowerCase();
    if(p.split(" ").length > 3){ z.append(par("O dicionário serve para uma palavra ou expressão curta. Para a frase toda, use Claude ou Internet.")); return; }
    z.append(par("Procurando…"));
    const tent = [...new Set([m, p, m.replace(/ões$/,"ão").replace(/([rz])es$/,"$1").replace(/ais$/,"al").replace(/ns$/,"m").replace(/([aeiou])s$/,"$1")])].filter(Boolean); let v = [], t = "", falhou = false;
    try{ for(t of tent){ const pg = (await api("wiktionary","prop=extracts&explaintext=1&exsectionformat=wiki&redirects=1&titles=" + E(t))).query?.pages?.[0]; if(!vale()) return; v = pg?.extract ? verbete(pg.extract) : []; if(v.length) break; } }catch(e){ falhou = true; }
    if(!vale()) return; z.textContent = "";
    if(v.length){ if(t !== m) z.append(par("Verbete: " + t)); v.forEach(([g,x]) => { const e = el(g); e.textContent = x; z.appendChild(e); }); guardar(z, `${t} (Wikcionário): ${v.filter(x => x[0] === "p").slice(0,4).map(x => x[1]).join(" ")}`); }
    else z.append(par(falhou ? semRede : "Não achei esta palavra no Wikcionário. Tente em outro dicionário."));
    const l = el("div",{class:"linha"}); if(v.length) l.append(link("https://pt.wiktionary.org/wiki/" + E(t),"Wikcionário")); l.append(link("https://dicionario.priberam.org/" + E(m),"Priberam"), link("https://www.google.com/search?q=" + E("significado de " + p),"Google")); z.appendChild(l);
  }
  async function wikipedia(z, vale){
    z.append(par("Procurando…")); let r = null;
    try{ r = ((await api("wikipedia","generator=search&gsrlimit=3&prop=extracts|info&inprop=url&exintro=1&explaintext=1&exlimit=max&gsrsearch=" + E(sel.t.slice(0,250)))).query?.pages || []).sort((a,b) => a.index - b.index); }catch(e){}
    if(!vale()) return; z.textContent = ""; if(!r || !r.length) z.append(par(r ? "Nenhum artigo encontrado. Tente selecionar menos palavras." : semRede));
    (r || []).forEach(a => { const d = el("article",{class:"ideia"}), h = el("h3"), tx = curto((a.extract || "").trim(), 600), l = el("div",{class:"linha"}); h.textContent = a.title; d.append(h, par(tx || "Sem resumo.")); l.append(link("https://pt.wikipedia.org/wiki/" + E(a.title.replace(/ /g,"_")),"Ler o artigo")); if(tx) guardar(l, `${a.title} (Wikipédia): ${tx}`); d.append(l); z.appendChild(d); });
    z.appendChild(link("https://pt.wikipedia.org/w/index.php?search=" + E(sel.t.slice(0,250)),"Mais resultados"));
  }
  function internet(z, vale){
    const q = E(sel.t.slice(0,300)), l = el("div",{class:"linha"}); l.append(link("https://www.google.com/search?q=" + q,"Google"), link("https://scholar.google.com.br/scholar?hl=pt-BR&q=" + q,"Google Acadêmico"), link("https://www.google.com/search?q=" + E("site:mathshistory.st-andrews.ac.uk ") + q,"MacTutor"), link("https://www.google.com/search?tbm=isch&q=" + q,"Imagens")); z.append(l);
    if(sinc.ligado()){ z.append(par("Ou deixe o Claude pesquisar na internet e trazer um resumo com as fontes. Leva até uns dois minutos.")); const b = el("button",{class:"bot p",type:"button"},"Pesquisar com o Claude"); b.onclick = () => { b.remove(); pergunta(z, vale, "Pesquise este trecho na internet e resuma o que as melhores fontes dizem.", true); }; z.append(b); }
  }
  function claude(z, vale){
    if(!sinc.ligado()){ const t = `Estou lendo sobre ${sel.pg.nome || "história da matemática"}. Explique este trecho: “${sel.t}”\n\nContexto: ${sel.ctx.slice(0,800)}`; z.append(par("Este aparelho ainda não está ligado ao seu servidor. Você pode ligar em Sincronização ou abrir a pergunta no Claude."), link("https://claude.ai/new?q=" + E(t),"Abrir no Claude","bot p"), el("a",{class:"bot",href:"#sinc",style:"margin-left:10px"},"Sincronização")); return; }
    sel.conversa.forEach(x => mostra(z, x.p, x.r)); sel.conversa.length ? campo(z, vale) : pergunta(z, vale, "", false);
  }
  function mostra(z, p, r){ if(p){ const q = par(p); q.className = "psq-q"; z.append(q); }
    r.split(/\n{1,}/).filter(x => x.trim()).forEach(x => { const e = el("p"); x.replace(/\*\*/g,"").split(/(https?:\/\/[^\s<>"“”]+[^\s<>"“”.,;:!?)\]])/).forEach((y,i) => e.append(i % 2 ? link(y, curto(y.replace(/^https?:\/\/(www\.)?/,""),50), "psq-l") : y)); z.append(e); }); guardar(z, `${p ? p + "\n" : "“" + curto(sel.t,120) + "”\n"}${r}\n(Resposta do Claude; conferir antes de usar)`); }
  async function pergunta(z, vale, p, web){
    const s = sel, e = par(web ? "O Claude está pesquisando na internet…" : "O Claude está pensando…"); e.className = "nota"; z.append(e); let r;
    try{ r = (await (s.pend = s.pend || sinc.pedir("/claude", {texto:s.t, contexto:s.ctx, pagina:s.pg.nome, conversa:s.conversa, pergunta:p, web}, 180000))).resposta; }catch(x){ s.pend = null; if(!vale()) return; e.textContent = x.message; const b = el("button",{class:"bot",type:"button"},"Tentar de novo"); b.onclick = () => { e.remove(); b.remove(); pergunta(z, vale, p, web); }; z.append(b); return; }
    if(!s.conversa.some(x => x.r === r)) s.conversa.push({p, r}); s.pend = null; if(!vale()) return; e.remove(); mostra(z, p, r); campo(z, vale);
  }
  function campo(z, vale){
    const f = el("form",{class:"psq-f"}), i = el("input",{class:"busca",type:"text",maxlength:500,placeholder:"Pergunte mais sobre isso","aria-label":"Pergunte mais sobre isso",enterkeyhint:"send"}), w = el("label",{},'<input type="checkbox"> Pesquisar na internet'), n = el("p",{class:"nota"},"O Claude pode errar. Confira datas e citações antes de levar para a aula.");
    f.append(i, w, el("button",{class:"bot p",type:"submit"},"Perguntar")); f.onsubmit = e => { e.preventDefault(); const q = i.value.trim(); if(!q) return; const web = w.firstChild.checked; f.remove(); n.remove(); pergunta(z, vale, q, web); }; z.append(f, n);
  }
};
