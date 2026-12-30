// Sincronização com o servidor de casa. Guarda, por item, a última versão que veio do servidor; só envia o que mudou desde então.
window.SINC = function({ler, aplicar, descarregar, aviso}){
  const CL = "origens-servidor-v1", CB = "origens-base-v1", S = JSON.stringify;
  const pega = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
  let cfg = pega(CL), tm, rodando = null, denovo = false;
  const estado = {txt:"", erro:false}, diz = (t, erro) => { estado.txt = t; estado.erro = !!erro; aviso(estado); };
  async function pedir(rota, corpo, prazo){
    if(!cfg) throw Error("Este aparelho ainda não está ligado ao servidor.");
    const c = new AbortController(), r = setTimeout(() => c.abort(), prazo || 20000); let resp;
    try{ resp = await fetch(cfg.url + rota, {method:"POST", headers:{"content-type":"application/json", authorization:"Bearer " + cfg.chave}, body:S(corpo), signal:c.signal});
      const o = await resp.json().catch(() => ({})); if(!resp.ok) throw Object.assign(Error(o.erro || "O servidor respondeu com erro " + resp.status + "."), {doServidor:true}); return o;
    }catch(e){ if(e.doServidor) throw e; throw Error("Sem contato com o servidor. Confira se o computador e o Tailscale estão ligados."); }finally{ clearTimeout(r); }
  }
  async function uma(){
    descarregar(); const base = pega(CB) || {}, antes = ler(), mud = {}, agora = Date.now();
    for(const k of new Set(Object.keys(antes).concat(Object.keys(base)))){ const v = antes[k] ?? null, b = base[k]; if(b ? S(b.v) === S(v) : v === null) continue;
      // sem versão anterior, usa a data do próprio item, para um aparelho antigo não passar por cima de um novo
      mud[k] = {v, t: b ? agora : k[0] === "n" ? v.d : k[0] === "l" ? v : 1, base: b ? b.t : 0}; }
    const {dados} = await pedir("/sincronizar", {mudancas:mud});
    descarregar(); const hoje = ler(), nova = {}, troca = {}; let falta = false;
    for(const k in dados){ const d = dados[k]; if(S(hoje[k] ?? null) !== S(antes[k] ?? null)){ if(base[k]) nova[k] = base[k]; falta = true; continue; } // mudou durante o envio: vai na próxima
      nova[k] = d; if(S(d.v) !== S(hoje[k] ?? null)) troca[k] = d.v; }
    for(const k in hoje) if(!(k in dados)) falta = true;
    if(Object.keys(troca).length) aplicar(troca);
    localStorage.setItem(CB, S(nova)); return falta;
  }
  function agora(){
    if(!cfg) return Promise.resolve(); if(rodando){ denovo = true; return rodando; } clearTimeout(tm); diz("Sincronizando…");
    return rodando = uma().then(f => { denovo = denovo || f; diz("Sincronizado às " + new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) + "."); }, e => { denovo = false; diz(e.message, true); }).finally(() => { rodando = null; if(denovo){ denovo = false; mudou(); } });
  }
  const mudou = () => { if(!cfg) return; clearTimeout(tm); tm = setTimeout(agora, 3000); };
  async function ligar(endereco, chave){
    const url = "https://" + endereco.trim().replace(/^https?:\/\//,"").replace(/\/+$/,"").replace(/\/origens$/,"") + "/origens";
    const antiga = cfg; cfg = {url, chave:chave.toUpperCase().replace(/[^A-Z0-9]/g,"")};
    try{ new URL(url); await pedir("/sincronizar", {mudancas:{}}); }catch(e){ cfg = antiga; throw e; }
    localStorage.setItem(CL, S(cfg)); localStorage.removeItem(CB); await agora();
  }
  const desligar = () => { cfg = null; clearTimeout(tm); localStorage.removeItem(CL); localStorage.removeItem(CB); diz(""); };
  addEventListener("online", agora); document.addEventListener("visibilitychange", () => { if(!document.hidden) agora(); });
  return {agora, mudou, ligar, desligar, pedir, estado, ligado:() => !!cfg, endereco:() => cfg ? cfg.url.slice(8).replace(/\/origens$/,"") : ""};
};
