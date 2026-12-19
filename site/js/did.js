/* Piloto 02 · Identidad descentralizada (W3C DID + Verifiable Credentials).
   Demo in the browser: real ECDSA P-256 signatures with WebCrypto; the blockchain registry is simulated.
   Opens from any link to #piloto-did. Nothing leaves the browser. */
{
  const $ = id => document.getElementById(id);
  const dlg = $('did');
  if (dlg) {
    const enc = new TextEncoder();
    const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    const b58 = bytes => {
      let n = 0n; for (const x of bytes) n = n * 256n + BigInt(x);
      let out = ''; while (n > 0n) { out = B58[Number(n % 58n)] + out; n /= 58n; }
      for (const x of bytes) { if (x) break; out = '1' + out; }
      return out;
    };
    const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
    // Canonical JSON (sorted keys) so issuer and verifier sign the same bytes
    const canon = v => Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
      : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
      : JSON.stringify(v);
    const ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SIG = { name: 'ECDSA', hash: 'SHA-256' };
    // did:key for a P-256 key: multicodec 0x1200 (varint 80 24) + compressed point, base58btc with "z"
    const didKey = async pub => {
      const raw = new Uint8Array(await crypto.subtle.exportKey('raw', pub));
      const comp = new Uint8Array(33); comp[0] = (raw[64] & 1) ? 3 : 2; comp.set(raw.slice(1, 33), 1);
      const mc = new Uint8Array(35); mc.set([0x80, 0x24]); mc.set(comp, 2);
      return 'did:key:z' + b58(mc);
    };
    const short = d => d.slice(0, 18) + '…' + d.slice(-6);
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    let issuer = null, holderDid = '', vc = null, tampered = false;
    const ready = (id, on) => { $(id).setAttribute('aria-disabled', String(!on)); };

    const setup = async () => {
      if (issuer) return;
      const kp = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']);
      issuer = { kp, did: await didKey(kp.publicKey) };
      const hk = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']);
      holderDid = await didKey(hk.publicKey);
      $('did-issuer').innerHTML = `DID del emisor: <code title="${esc(issuer.did)}">${esc(short(issuer.did))}</code>`;
    };

    const showCard = () => {
      const c = vc.credentialSubject;
      $('did-card').innerHTML = `<p class="did__ck">Credencial verificable</p><b>${esc(c.achievement)}</b>
        <span>Titular: ${esc(c.name)}</span><span>Emitida: ${esc(vc.validFrom.slice(0, 10))}</span>
        <span>Titular (DID): <code title="${esc(c.id)}">${esc(short(c.id))}</code></span>`;
      $('did-json').textContent = JSON.stringify(vc, null, 2);
    };

    $('did-issue').addEventListener('click', async () => {
      if (!crypto.subtle) { $('did-res').textContent = 'Tu navegador no permite firmar en esta página.'; return; }
      await setup();
      const body = {
        '@context': ['https://www.w3.org/ns/credentials/v2'],
        type: ['VerifiableCredential', 'CertificadoWAIQ'],
        issuer: { id: issuer.did, name: 'Madrid Territorio WAIQ' },
        validFrom: new Date().toISOString(),
        credentialSubject: { id: holderDid, name: $('did-name').value.trim() || 'Titular', achievement: $('did-course').value }
      };
      const sig = await crypto.subtle.sign(SIG, issuer.kp.privateKey, enc.encode(canon(body)));
      vc = { ...body, proof: { type: 'DataIntegrityProof', cryptosuite: 'ecdsa-jcs-2019', created: body.validFrom, verificationMethod: issuer.did + '#' + issuer.did.slice(8), proofPurpose: 'assertionMethod', proofValue: 'z' + b58(new Uint8Array(sig)) } };
      tampered = false;
      const h = hex(await crypto.subtle.digest('SHA-256', enc.encode(canon(vc)))).slice(0, 24);
      $('did-ledger').innerHTML = `Huella anotada en el registro (simulado): <code>0x${h}…</code>`;
      showCard();
      ready('did-s2', true); ready('did-s3', true);
      $('did-verify').disabled = false; $('did-tamper').disabled = false;
      $('did-res').className = 'did__res'; $('did-res').textContent = 'Certificado emitido. Ahora verifícalo.';
    });

    const b58dec = s => {
      let n = 0n; for (const ch of s) n = n * 58n + BigInt(B58.indexOf(ch));
      const out = []; while (n > 0n) { out.unshift(Number(n % 256n)); n /= 256n; }
      return new Uint8Array(out);
    };
    $('did-verify').addEventListener('click', async () => {
      if (!vc) return;
      const { proof, ...body } = vc;
      let ok = false;
      try {
        let sig = b58dec(proof.proofValue.slice(1));
        if (sig.length < 64) { const p = new Uint8Array(64); p.set(sig, 64 - sig.length); sig = p; }
        ok = proof.verificationMethod.startsWith(body.issuer.id) && await crypto.subtle.verify(SIG, issuer.kp.publicKey, sig, enc.encode(canon(body)));
      } catch (e) { ok = false; }
      const r = $('did-res');
      r.className = 'did__res ' + (ok ? 'is-ok' : 'is-bad');
      r.innerHTML = ok
        ? '<b>✓ Auténtico.</b> La firma coincide con el DID de Madrid Territorio WAIQ y el contenido no se ha modificado.'
        : '<b>✕ No válido.</b> El contenido no coincide con la firma del emisor: alguien lo ha modificado.';
    });

    $('did-tamper').addEventListener('click', () => {
      if (!vc) return;
      tampered = !tampered;
      vc.credentialSubject.name = tampered ? vc.credentialSubject.name + ' (copia alterada)' : vc.credentialSubject.name.replace(' (copia alterada)', '');
      $('did-tamper').textContent = tampered ? 'Deshacer el cambio' : 'Intentar falsificarlo';
      showCard();
      $('did-res').className = 'did__res';
      $('did-res').textContent = tampered ? 'Has cambiado el nombre del titular. Verifica de nuevo.' : 'Cambio deshecho. Verifica de nuevo.';
    });

    /* Open / close: direct link #piloto-did */
    const open = () => { if (!dlg.open) { dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); } };
    const close = () => { if (dlg.open) dlg.close(); };
    dlg.addEventListener('close', () => { if (location.hash === '#piloto-did') history.replaceState(null, '', '#pilotos'); });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    $('did-x').addEventListener('click', close);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href="#piloto-did"]'); if (!a) return;
      e.preventDefault(); history.pushState(null, '', '#piloto-did'); open();
    });
    const fromHash = () => { if (location.hash === '#piloto-did') open(); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
}
