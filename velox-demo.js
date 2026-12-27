/* ═══════════════════════════════════════════════════════════════
   LIVE DEMO PANEL — velox-serve, OpenAI-compatible, stream=true.
   Public demo keys for the live Modal endpoint; rate limit 30/min/key.
   Falls back to a saved replay when the live API is down or slow.
   Replay mode works with no network connection.
   ═══════════════════════════════════════════════════════════════ */
(function(){

  var DEMO = {
    url: "https://iam-dev-adarsh--velox-serve-serve.us-east.modal.run",
    model: "Qwen2.5-3B-Instruct",
    keys: [
      "sk-velox-2aa3b1bfc2a7a3646f02af95fbb633ef",
      "sk-velox-c3cc63011430c1be9a6ab74967107054"
    ],
    keyIndex: 0,
    coldStartMsg: "Waking the GPU — first request can take up to 30 s.",
    replay: "Hello! I am a small, fast language model served by velox-serve. I answered from a saved replay so this demo still works without the live API."
  };
  var REPLAY_BADGE = "Replay";

  function setBadge(text){
    var badgeEl = document.getElementById("velox-badge");
    if(!badgeEl) return;
    badgeEl.textContent = text;
  }

  function setTokens(n){
    var tokenEl = document.getElementById("velox-tokens");
    if(!tokenEl) return;
    tokenEl.textContent = String(n);
  }

  function setMs(ms){
    var msEl = document.getElementById("velox-ms");
    if(!msEl) return;
    msEl.textContent = (ms < 0 ? "—" : ms + " ms");
  }

  function setOutput(html){
    var outputEl = document.getElementById("velox-output");
    if(!outputEl) return;
    outputEl.innerHTML = html;
  }

  function showReplay(){
    setBadge(REPLAY_BADGE);
    setOutput("<p>" + escapeHTML(DEMO.replay) + "</p>");
    setTokens(countTokens(DEMO.replay));
    setMs(-1);
    var promptEl = document.getElementById("velox-prompt");
    var sendBtn = document.getElementById("velox-send");
    var copyBtn = document.getElementById("velox-copy");
    if (promptEl) promptEl.disabled = false;
    if (sendBtn) sendBtn.disabled = false;
    if (copyBtn) copyBtn.disabled = false;
  }

  function countTokens(text){
    if(!text) return 0;
    var segs = text.match(/[^\s]+/g);
    if(!segs) return 0;
    var n = segs.length;
    if (text.indexOf("\n") !== -1) n += text.split("\n").length - 1;
    return n;
  }

  function escapeHTML(s){
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }

  function curlSnippet(prompt){
    var key = DEMO.keys[DEMO.keyIndex % DEMO.keys.length];
    var body = JSON.stringify({
      model: DEMO.model,
      messages: [{role:"user", content: prompt || "hello in three words"}],
      stream: true,
      max_tokens: 120
    });
    return "curl -s -X POST " + DEMO.url + "/v1/chat/completions \\\n  -H 'Authorization: Bearer " + key + "' \\\n  -H 'Content-Type: application/json' \\\n  -d '" + body.replace(/'/g, "'\\''") + "'";
  }

  function showCurl(prompt){
    var curlBox = document.getElementById("velox-curl-box");
    if(!curlBox) return;
    curlBox.textContent = curlSnippet(prompt);
  }

  function copyCurl(){
    var copyBtn = document.getElementById("velox-copy");
    var curlBox = document.getElementById("velox-curl-box");
    if(!copyBtn || !curlBox) return;
    try {
      var sel = window.getSelection();
      var range = document.createRange();
      range.selectNodeContents(curlBox);
      sel.removeAllRanges();
      sel.addRange(range);
      var ok = document.execCommand("copy");
      sel.removeAllRanges();
      if(ok){
        var old = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        setTimeout(function(){ copyBtn.textContent = old; }, 1400);
      }
    } catch(e){}
  }

  function apiFetch(key, body){
    var start = Date.now();
    var controller = new AbortController();
    var timeout = setTimeout(function(){ controller.abort(); }, 45000);
    return fetch(DEMO.url + "/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + key,
        "Content-Type": "application/json"
      },
      body: body,
      signal: controller.signal
    }).then(function(res){
      clearTimeout(timeout);
      if(!res.ok){
        throw new Error("HTTP " + res.status);
      }
      return res;
    }).then(function(res){
      var text = "";
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var buffer = "";
      var lastYield = 0;
      return reader.read().then(function loop(r){
        if(r.done){
          if(buffer.trim().length){
            text += buffer;
          }
          var ms = Date.now() - start;
          setTokens(countTokens(text || "ok"));
          setMs(ms);
          return text;
        }
        buffer += decoder.decode(r.value, {stream:true});
        var lineStart = 0;
        var i = 0;
        var chunk = buffer;
        buffer = "";
        while(i < chunk.length){
          var nl = chunk.indexOf("\n", i);
          if(nl === -1){
            buffer = chunk.slice(i);
            break;
          }
          var line = chunk.slice(i, nl).trim();
          i = nl + 1;
          if(line.indexOf("data: [DONE]") === 0){
            continue;
          }
          if(line.indexOf("data:") === 0){
            var payload = line.slice(5).trim();
            if(!payload) continue;
            try {
              var obj = JSON.parse(payload);
              var delta = obj.choices && obj.choices[0] && obj.choices[0].delta && obj.choices[0].delta.content;
              if(delta){
                text += delta;
                if((Date.now() - lastYield) > 40 || delta.indexOf("\n") !== -1){
                  setOutput("<p>" + escapeHTML(text) + "</p>");
                  setTokens(countTokens(text));
                  lastYield = Date.now();
                }
              }
            } catch(e){
              // skip malformed SSE lines
            }
          }
        }
        return reader.read().then(loop);
      });
    });
  }

  function send(){
    var api = document.getElementById("velox-api");
    var promptEl = document.getElementById("velox-prompt");
    var sendBtn = document.getElementById("velox-send");
    if(!api || !promptEl || !sendBtn) return;
    var prompt = promptEl.value;
    if(!prompt || !prompt.trim()) prompt = "hello in three words";
    promptEl.disabled = true;
    sendBtn.disabled = true;
    var copyBtn = document.getElementById("velox-copy");
    if(copyBtn) copyBtn.disabled = true;
    setBadge("Live");
    setOutput('<p class="velox-wait">' + escapeHTML(DEMO.coldStartMsg) + "</p>");
    setTokens(0);
    setMs(0);
    showCurl(prompt);

    var key = DEMO.keys[DEMO.keyIndex % DEMO.keys.length];
    DEMO.keyIndex = (DEMO.keyIndex + 1) % DEMO.keys.length;

    var body = JSON.stringify({
      model: DEMO.model,
      messages: [{role:"user", content: prompt}],
      stream: true,
      max_tokens: 120
    });

    var started = Date.now();
    apiFetch(key, body).then(function(text){
      if(text){
        setOutput("<p>" + escapeHTML(text) + "</p>");
        setTokens(countTokens(text));
      } else {
        showReplay();
      }
      setMs(Date.now() - started);
      promptEl.disabled = false;
      sendBtn.disabled = false;
      if(copyBtn) copyBtn.disabled = false;
      promptEl.focus();
    }).catch(function(err){
      showReplay();
      promptEl.disabled = false;
      sendBtn.disabled = false;
      if(copyBtn) copyBtn.disabled = false;
      promptEl.focus();
    });
  }

  function wire(){
    var sendBtn = document.getElementById("velox-send");
    var promptEl = document.getElementById("velox-prompt");
    if(sendBtn && promptEl){
      sendBtn.addEventListener("click", send);
      promptEl.addEventListener("keydown", function(e){
        if(e.key === "Enter" && !e.shiftKey){
          e.preventDefault();
          send();
        }
      });
    }
    var curlBtn = document.getElementById("velox-curl");
    var curlBox = document.getElementById("velox-curl-box");
    if(curlBtn && curlBox){
      curlBtn.addEventListener("click", function(){
        showCurl(promptEl ? promptEl.value : "");
        curlBox.scrollIntoView({behavior:"smooth", block:"nearest"});
      });
    }
    var copyBtn = document.getElementById("velox-copy");
    if(copyBtn){
      copyBtn.addEventListener("click", copyCurl);
    }
    showCurl("");
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", wire, {once:true});
  } else {
    wire();
  }
})();
