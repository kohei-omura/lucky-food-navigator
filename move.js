/* MOVE-BEGIN ---------- 引き継ぎコード（ヒキツギ） ----------
   ホーム画面アプリを入れ直す時に、端末の保存データ（食べた記録・占いの履歴・設定）を、
   端末内のクリップボードだけで新しいアプリへ丸ごと運ぶ。ファイルにも外部にも出さない。
   使い方: window.Move = createMove({appName, codePrefix, keyPrefixes, isFresh, notify}); Move.renderBar('movebar'); */
(function(root){
  'use strict';
  function b64e(s){ return btoa(unescape(encodeURIComponent(s))); }
  function b64d(s){ return decodeURIComponent(escape(atob(s))); }
  function createMove(o){
    o = o || {};
    var P = o.codePrefix || 'APP-MOVE1:', KP = o.keyPrefixes || [], name = o.appName || 'アプリ';
    var note = o.notify || function(m){ try{ alert(m); }catch(e){} };
    var ls = o.storage || root.localStorage;
    function ours(k){ return !!k && KP.some(function(p){ return k.indexOf(p) === 0; }); }
    function snapshot(){ var st = {}; for (var i = 0; i < ls.length; i++){ var k = ls.key(i); if (ours(k)) st[k] = ls.getItem(k); } return st; }
    function code(){ return P + b64e(JSON.stringify({ at: new Date().toISOString(), store: snapshot() })); }
    function parse(raw){
      raw = String(raw || ''); var i = raw.indexOf(P); if (i < 0) return null;
      try{ var d = JSON.parse(b64d(raw.slice(i + P.length).replace(/\s/g, '')));
           return d && d.store && typeof d.store === 'object' ? d : null; }catch(e){ return null; }
    }
    function apply(raw){
      var d = parse(raw); if (!d) return 0; var n = 0;
      Object.keys(d.store).forEach(function(k){
        if (!ours(k) || typeof d.store[k] !== 'string') return;
        // o.merge[k] があれば、上書きせず今の値と合わせる（新しいアプリで先に付けた記録を消さないため）
        try{ ls.setItem(k, o.merge && o.merge[k] ? o.merge[k](ls.getItem(k), d.store[k]) : d.store[k]); n++; }catch(e){}
      });
      return n;
    }
    function copyFallback(t){
      try{ var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', '');
           ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta);
           ta.select(); ta.setSelectionRange(0, t.length); var ok = document.execCommand('copy'); ta.remove(); return ok; }
      catch(e){ return false; }
    }
    function copy(){
      var c = code(), n = Object.keys(parse(c).store).length;
      var done = function(ok){ note(ok ? ('引き継ぎコードをコピーしました（' + n + '項目）。新しいアプリで「貼り付けて引き継ぐ」を押してください') : 'コピーできませんでした'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(function(){ done(true); }, function(){ done(copyFallback(c)); });
      else done(copyFallback(c));
    }
    function paste(taId){
      var ta = taId && document.getElementById(taId), typed = ta && ta.value.trim();
      var read = typed ? Promise.resolve(typed)
        : (navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText().catch(function(){ return ''; }) : Promise.resolve(''));
      return read.then(function(raw){
        var n = apply(raw);
        if (!n){ if (ta){ ta.style.display = ''; ta.focus(); } note('引き継ぎコードが見つかりません。下の欄に長押しで貼り付けてから、もう一度押してください'); return 0; }
        var clear = (navigator.clipboard && navigator.clipboard.writeText) ? navigator.clipboard.writeText('').catch(function(){}) : Promise.resolve();
        return clear.then(function(){ note('引き継ぎました（' + n + '項目）。読み込み直します'); setTimeout(function(){ location.reload(); }, 1200); return n; });
      });
    }
    function renderBar(elId){
      var el = document.getElementById(elId || 'movebar'); if (!el) return;
      var fresh = false; try{ fresh = (o.isFresh ? o.isFresh() : !Object.keys(snapshot()).length) && !sessionStorage.getItem(P + 'off'); }catch(e){}
      if (!fresh){ el.innerHTML = ''; return; }
      var id = (elId || 'movebar') + '_ta';
      el.innerHTML = '<div class="movecard">'
        + '<div class="move-title">📲 前のアプリから引き継ぎますか？</div>'
        + '<div class="move-text">前の' + name + 'の「📖 食べた記録」→「📲 アプリの入れ直し」→「📦 引き継ぎコードをコピー」を押してから、ここで貼り付けると、食べた記録や占いの履歴がそのまま戻ります。</div>'
        + '<div class="move-btns"><button type="button" class="main" data-move="paste">📥 貼り付けて引き継ぐ</button>'
        + '<button type="button" data-move="close">閉じる</button></div>'
        + '<textarea id="' + id + '" rows="3" placeholder="自動で読めない時は、ここに長押しで貼り付け" class="move-ta" aria-label="引き継ぎコード" style="display:none"></textarea></div>';
      el.querySelector('[data-move=paste]').onclick = function(){ paste(id); };
      el.querySelector('[data-move=close]').onclick = function(){ try{ sessionStorage.setItem(P + 'off', '1'); }catch(e){} renderBar(elId); };
    }
    return { code: code, parse: parse, apply: apply, copy: copy, paste: paste, renderBar: renderBar, snapshot: snapshot };
  }
  root.createMove = createMove;
})(typeof window !== 'undefined' ? window : globalThis);
/* MOVE-END */
