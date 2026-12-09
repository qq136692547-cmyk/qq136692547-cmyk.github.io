(() => {
  const MODEL_ID = "gemini-nano-banana-3";
  const PRICING = {
    "1K": { tokens: 1120, std: 0.0336, batch: 0.0168 },
    "2K": { tokens: 1680, std: 0.0504, batch: 0.0252 },
    "4K": { tokens: 3780, std: 0.1134, batch: 0.0567 },
    "8K": { tokens: 11340, std: 0.3402, batch: 0.1701 },
  };

  const MODE_INSTRUCTIONS = {
    svg_layering: {
      task: "svg_layering",
      enSuffix:
        "Output a clean layered vector SVG with grouped <g> layers (background, scene shadow, isolated hero graphic, and live editable <text> nodes).",
      zhSuffix:
        "输出结构化分层矢量 SVG，包含独立 <g> 图层（背景、环境阴影、主体图形与可编辑 <text> 文本节点）。",
    },
    layer_decomposition: {
      task: "layer_decomposition",
      enSuffix:
        "Decompose the scene into 4 full-canvas RGBA PNG layers (inpainted background, midground prop, primary subject, and foreground typography).",
      zhSuffix:
        "将整幅画面拆分为 4 层全画幅透明 PNG 图层（自动补全背景、中景道具、核心主体与前景排版文字）。",
    },
    alpha_cutout: {
      task: "alpha_transparency",
      enSuffix:
        "Render on a native transparent RGBA background with crisp anti-aliased alpha edges, zero halo artifacts, ready for direct overlay.",
      zhSuffix:
        "使用原生 RGBA 透明通道背景直出，边缘清晰无杂色光晕，可直接用于电商贴图或 UI 图标叠加。",
    },
    brand_cjk: {
      task: "brand_typography",
      enSuffix:
        "Enforce exact brand HEX palette fidelity, legible high-contrast CJK/Latin typography without garbled glyphs, and multi-turn subject consistency.",
      zhSuffix:
        "严格锁定品牌 HEX 色值、高清晰度中英文字体排版零乱码，并保持多轮编辑下角色与商品细节一致。",
    },
  };

  let activeMode = "svg_layering";
  let activeFmt = "python";

  const modeButtons = Array.from(document.querySelectorAll("[data-nb3-mode]"));
  const fmtButtons = Array.from(document.querySelectorAll("[data-nb3-fmt]"));
  const aspectEl = document.getElementById("nb3-aspect");
  const resEl = document.getElementById("nb3-res");
  const subjectEl = document.getElementById("nb3-subject");
  const headlineEl = document.getElementById("nb3-headline");
  const paletteEl = document.getElementById("nb3-palette");
  const codeOutEl = document.getElementById("nb3-code-output");

  const calcResEl = document.getElementById("calc-res");
  const calcCountEl = document.getElementById("calc-count");
  const calcTokensEl = document.getElementById("calc-out-tokens");
  const calcStdEl = document.getElementById("calc-out-std");
  const calcBatchEl = document.getElementById("calc-out-batch");
  const calcSaveEl = document.getElementById("calc-out-save");

  const svgStage = document.getElementById("nb3-svg-stage");
  const layerListEl = document.getElementById("nb3-layer-list");
  const svgStatusEl = document.getElementById("nb3-svg-status");
  const editHeadlineEl = document.getElementById("svg-edit-headline");
  const editSubheadEl = document.getElementById("svg-edit-subhead");
  const pasteInputEl = document.getElementById("svg-paste-input");
  const loadSvgBtn = document.getElementById("nb3-load-svg-btn");
  const resetSvgBtn = document.getElementById("nb3-reset-svg-btn");
  const downloadSvgBtn = document.getElementById("nb3-download-svg-btn");

  const byokKeyEl = document.getElementById("nb3-byok-key");
  const byokRunBtn = document.getElementById("nb3-byok-run");
  const byokStatusEl = document.getElementById("nb3-byok-status");
  const byokOutEl = document.getElementById("nb3-byok-output");

  const initialDemoMarkup = svgStage ? svgStage.innerHTML : "";

  function isZh() {
    return document.documentElement.dataset.lang === "zh";
  }

  function escapeJsString(str) {
    return String(str || "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, " ");
  }

  function buildPromptText() {
    const subject = (subjectEl ? subjectEl.value : "").trim() || "Minimalist product showcase";
    const headline = (headlineEl ? headlineEl.value : "").trim();
    const palette = (paletteEl ? paletteEl.value : "").trim();
    const modeInfo = MODE_INSTRUCTIONS[activeMode] || MODE_INSTRUCTIONS.svg_layering;
    const parts = [subject];
    if (headline) parts.push(`Headline text: '${headline}'.`);
    if (palette) parts.push(`Brand HEX palette: ${palette}.`);
    parts.push(modeInfo.enSuffix);
    return parts.join(" ");
  }

  function renderCodeOutput() {
    if (!codeOutEl) return;
    const prompt = buildPromptText();
    const aspect = aspectEl ? aspectEl.value : "3:4";
    const res = resEl ? resEl.value : "2K";
    const modeInfo = MODE_INSTRUCTIONS[activeMode] || MODE_INSTRUCTIONS.svg_layering;
    const safePrompt = escapeJsString(prompt);

    if (activeFmt === "python") {
      codeOutEl.textContent =
`from google import genai
from google.genai import types

client = genai.Client()

response = client.models.generate_content(
    model="${MODEL_ID}",
    contents="${safePrompt}",
    config=types.GenerateContentConfig(
        response_modalities=["TEXT", "IMAGE"],
        image_config={
            "task": "${modeInfo.task}",
            "aspect_ratio": "${aspect}",
            "image_size": "${res}",
        },
    ),
)`;
      return;
    }

    if (activeFmt === "node") {
      codeOutEl.textContent =
`const res = await fetch(
  "https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "${safePrompt}" }] }],
      generationConfig: {
        responseModalities: ["TEXT", "IMAGE"],
        imageConfig: {
          task: "${modeInfo.task}",
          aspectRatio: "${aspect}",
          imageSize: "${res}",
        },
      },
    }),
  }
);
const data = await res.json();`;
      return;
    }

    if (activeFmt === "curl") {
      const curlPayload = JSON.stringify(
        {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseModalities: ["TEXT", "IMAGE"],
            imageConfig: {
              task: modeInfo.task,
              aspectRatio: aspect,
              imageSize: res,
            },
          },
        },
        null,
        2
      ).replace(/'/g, "'\\''");
      codeOutEl.textContent =
`curl -sS -X POST \\
  "https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent" \\
  -H "Content-Type: application/json" \\
  -H "x-goog-api-key: $GEMINI_API_KEY" \\
  -d '${curlPayload}'`;
      return;
    }

    codeOutEl.textContent =
`[Google Flow · Nano Banana 3 · ${aspect} · ${res} · x1]
${prompt}

Flow Guard Checklist:
1. Entry URL: https://flow.google.com/?hl=en
2. Model: Nano Banana 3 (verify live credit readout via flow_policy check-credit)
3. Pacing: 8-15s randomized cooldown, session soft cap <= 12 dispatches`;
  }

  function updateCalculator() {
    if (!calcResEl || !calcCountEl) return;
    const tier = PRICING[calcResEl.value] || PRICING["2K"];
    const rawCount = Number.parseInt(calcCountEl.value, 10);
    const count = Number.isFinite(rawCount) ? Math.min(50000, Math.max(1, rawCount)) : 1;

    const totalTokens = tier.tokens * count;
    const stdCost = tier.std * count;
    const batchCost = tier.batch * count;
    const savings = stdCost - batchCost;

    if (calcTokensEl) calcTokensEl.textContent = totalTokens.toLocaleString("en-US");
    if (calcStdEl) calcStdEl.textContent = `$${stdCost.toFixed(2)}`;
    if (calcBatchEl) calcBatchEl.textContent = `$${batchCost.toFixed(2)}`;
    if (calcSaveEl) calcSaveEl.textContent = `$${savings.toFixed(2)}`;
  }

  let lastStatusPair = null;

  function setSvgStatus(enMsg, zhMsg) {
    lastStatusPair = [enMsg, zhMsg];
    if (!svgStatusEl) return;
    svgStatusEl.textContent = isZh() ? zhMsg : enMsg;
  }

  function rebuildLayerControls() {
    if (!svgStage || !layerListEl) return;
    const svg = svgStage.querySelector("svg");
    if (!svg) return;
    const groups = Array.from(svg.querySelectorAll("g"));
    layerListEl.innerHTML = "";

    if (!groups.length) {
      const row = document.createElement("div");
      row.className = "wb-layer-row";
      row.textContent = isZh()
        ? "当前 SVG 未包含 <g> 图层分组，已直接以单层安全渲染。"
        : "No <g> groups found; rendered safely as a single layer.";
      layerListEl.appendChild(row);
      return;
    }

    groups.forEach((g, idx) => {
      const layerId = g.getAttribute("data-layer") || g.getAttribute("id") || `layer-${idx + 1}`;
      g.setAttribute("data-layer", layerId);
      const labelText = isZh()
        ? g.getAttribute("data-label-zh") || g.getAttribute("data-label") || g.getAttribute("id") || `图层 ${idx + 1}`
        : g.getAttribute("data-label") || g.getAttribute("id") || `Layer ${idx + 1}`;

      const row = document.createElement("div");
      row.className = "wb-layer-row";

      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !g.classList.contains("is-layer-hidden");
      input.setAttribute("data-toggle-layer", layerId);
      input.addEventListener("change", () => {
        g.classList.toggle("is-layer-hidden", !input.checked);
      });

      label.appendChild(input);
      label.appendChild(document.createTextNode(` ${labelText}`));

      const tag = document.createElement("span");
      tag.textContent = g.querySelector("text") ? "<text>" : "<g>";

      row.appendChild(label);
      row.appendChild(tag);
      layerListEl.appendChild(row);
    });
  }

  function syncEditableSvgText() {
    if (!svgStage) return;
    const svg = svgStage.querySelector("svg");
    if (!svg) return;
    const textNodes = Array.from(svg.querySelectorAll("text"));
    const headlineNode = svg.querySelector('text[data-slot="headline"]') || textNodes[0];
    const subheadNode = svg.querySelector('text[data-slot="subhead"]') || textNodes[1];
    if (headlineNode && editHeadlineEl) {
      headlineNode.textContent = editHeadlineEl.value;
    }
    if (subheadNode && editSubheadEl) {
      subheadNode.textContent = editSubheadEl.value;
    }
  }

  const FORBIDDEN_SVG_TAGS = new Set([
    "script",
    "foreignobject",
    "iframe",
    "object",
    "embed",
    "audio",
    "video",
    "link",
    "meta",
    "style",
    "use",
    "set",
    "animate",
    "animatemotion",
    "animatetransform",
    "discard",
  ]);

  function sanitizeSvgMarkup(rawSvg) {
    let strippedCount = 0;
    const preStripped = String(rawSvg || "")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, () => {
        strippedCount += 1;
        return "";
      })
      .replace(/<style\b[^>]*\/>/gi, () => {
        strippedCount += 1;
        return "";
      })
      .replace(/\s+style\s*=\s*(?:"[^"]*"|'[^']*')/gi, () => {
        strippedCount += 1;
        return "";
      });

    const parser = new DOMParser();
    const doc = parser.parseFromString(preStripped, "image/svg+xml");
    const parseErr = doc.querySelector("parsererror");
    const root = doc.documentElement;
    if (parseErr || !root || root.tagName.toLowerCase() !== "svg") {
      return { svg: null, strippedCount: 0 };
    }

    function stripUnsafeAttrs(el) {
      for (const attr of Array.from(el.attributes || [])) {
        const name = (attr.name || "").toLowerCase();
        const local = (attr.localName || "").toLowerCase();
        const val = (attr.value || "").trim();
        const isHref = local === "href" || name === "href" || name.endsWith(":href");
        if (name.startsWith("on") || name === "style" || (isHref && !val.startsWith("#"))) {
          el.removeAttribute(attr.name);
          strippedCount += 1;
        }
      }
    }

    function walk(node) {
      const children = Array.from(node.children || []);
      for (const child of children) {
        const tag = (child.localName || child.tagName || "").toLowerCase();
        if (FORBIDDEN_SVG_TAGS.has(tag)) {
          child.remove();
          strippedCount += 1;
          continue;
        }
        stripUnsafeAttrs(child);
        walk(child);
      }
    }

    stripUnsafeAttrs(root);
    walk(root);
    return { svg: document.importNode(root, true), strippedCount };
  }

  for (const btn of modeButtons) {
    btn.addEventListener("click", () => {
      activeMode = btn.dataset.nb3Mode || "svg_layering";
      for (const b of modeButtons) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      renderCodeOutput();
    });
  }

  for (const btn of fmtButtons) {
    btn.addEventListener("click", () => {
      activeFmt = btn.dataset.nb3Fmt || "python";
      for (const b of fmtButtons) {
        b.setAttribute("aria-pressed", String(b === btn));
      }
      renderCodeOutput();
    });
  }

  for (const el of [aspectEl, resEl, subjectEl, headlineEl, paletteEl]) {
    if (el) {
      el.addEventListener("input", renderCodeOutput);
      el.addEventListener("change", renderCodeOutput);
    }
  }

  if (calcResEl) calcResEl.addEventListener("change", updateCalculator);
  if (calcCountEl) calcCountEl.addEventListener("input", updateCalculator);

  if (editHeadlineEl) editHeadlineEl.addEventListener("input", syncEditableSvgText);
  if (editSubheadEl) editSubheadEl.addEventListener("input", syncEditableSvgText);

  if (loadSvgBtn && pasteInputEl && svgStage) {
    loadSvgBtn.addEventListener("click", () => {
      const raw = pasteInputEl.value.trim();
      if (!raw) {
        setSvgStatus("Paste valid <svg> markup first.", "请先粘贴有效的 <svg> 代码。");
        return;
      }
      const { svg, strippedCount } = sanitizeSvgMarkup(raw);
      if (!svg) {
        setSvgStatus(
          "Invalid SVG XML syntax; nothing was rendered.",
          "SVG XML 语法无效，未执行渲染。"
        );
        return;
      }
      svgStage.innerHTML = "";
      svgStage.appendChild(svg);
      rebuildLayerControls();
      const texts = Array.from(svg.querySelectorAll("text"));
      if (texts[0] && editHeadlineEl) editHeadlineEl.value = texts[0].textContent || "";
      if (texts[1] && editSubheadEl) editSubheadEl.value = texts[1].textContent || "";
      setSvgStatus(
        `Sanitized SVG loaded (${strippedCount} unsafe node/attribute(s) stripped).`,
        `已完成安全清洗并加载 SVG（已剥离 ${strippedCount} 处不安全节点或内联样式）。`
      );
    });
  }

  if (resetSvgBtn && svgStage) {
    resetSvgBtn.addEventListener("click", () => {
      svgStage.innerHTML = initialDemoMarkup;
      if (editHeadlineEl) editHeadlineEl.value = "NANO BANANA 3";
      if (editSubheadEl) editSubheadEl.value = "4 ISOLATED LAYERS · LIVE EDITABLE TEXT";
      if (pasteInputEl) pasteInputEl.value = "";
      rebuildLayerControls();
      setSvgStatus(
        "Demo 4-layer vector poster restored.",
        "已重置为 4 层演示矢量海报。"
      );
    });
  }

  if (downloadSvgBtn && svgStage) {
    downloadSvgBtn.addEventListener("click", () => {
      const svg = svgStage.querySelector("svg");
      if (!svg) return;
      const clone = svg.cloneNode(true);
      for (const hiddenLayer of clone.querySelectorAll(".is-layer-hidden")) {
        hiddenLayer.remove();
      }
      const serialized = new XMLSerializer().serializeToString(clone);
      const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "nano-banana-3-layered.svg";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setSvgStatus(
        "Exported visible layers as nano-banana-3-layered.svg.",
        "已将当前可见图层导出为 nano-banana-3-layered.svg。"
      );
    });
  }

  if (byokRunBtn && byokKeyEl && byokStatusEl && byokOutEl) {
    byokRunBtn.addEventListener("click", async () => {
      const apiKey = byokKeyEl.value.trim();
      if (!apiKey) {
        byokStatusEl.textContent = isZh()
          ? "请输入你的 Google AI Studio API Key（仅保留在当前页面内存中）。"
          : "Enter your Google AI Studio API key (held strictly in page memory).";
        return;
      }

      byokRunBtn.disabled = true;
      byokOutEl.innerHTML = "";
      byokStatusEl.textContent = isZh()
        ? "正在直连 generativelanguage.googleapis.com 调用 gemini-nano-banana-3..."
        : "Calling gemini-nano-banana-3 directly at generativelanguage.googleapis.com...";

      try {
        const prompt = buildPromptText();
        const aspect = aspectEl ? aspectEl.value : "3:4";
        const resSize = resEl ? resEl.value : "2K";
        const modeInfo = MODE_INSTRUCTIONS[activeMode] || MODE_INSTRUCTIONS.svg_layering;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey,
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseModalities: ["TEXT", "IMAGE"],
                imageConfig: {
                  task: modeInfo.task,
                  aspectRatio: aspect,
                  imageSize: resSize,
                },
              },
            }),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          const errMsg = data?.error?.message || `HTTP ${res.status}`;
          byokStatusEl.textContent = isZh()
            ? `API 返回错误：${errMsg}`
            : `API error: ${errMsg}`;
          return;
        }

        const parts = data?.candidates?.[0]?.content?.parts || [];
        let rendered = 0;
        for (const part of parts) {
          if (part?.inlineData?.data && part?.inlineData?.mimeType) {
            const mime = String(part.inlineData.mimeType);
            if (mime.includes("svg")) {
              const bytes = Uint8Array.from(atob(part.inlineData.data), (c) => c.charCodeAt(0));
              const decoded = new TextDecoder("utf-8").decode(bytes);
              const { svg } = sanitizeSvgMarkup(decoded);
              if (svg && svgStage) {
                svgStage.innerHTML = "";
                svgStage.appendChild(svg);
                rebuildLayerControls();
                rendered += 1;
              }
            } else if (mime.startsWith("image/")) {
              const img = document.createElement("img");
              img.src = `data:${mime};base64,${part.inlineData.data}`;
              img.alt = "Nano Banana 3 browser-direct BYOK output";
              byokOutEl.appendChild(img);
              rendered += 1;
            }
          } else if (typeof part?.text === "string" && part.text.trim()) {
            const pre = document.createElement("pre");
            pre.className = "wb-code-pre";
            pre.textContent = part.text.trim();
            byokOutEl.appendChild(pre);
            rendered += 1;
          }
        }
        byokStatusEl.textContent = isZh()
          ? `调用完成，收到 ${rendered} 个输出片段（API Key 未写入任何本地存储）。`
          : `Request succeeded with ${rendered} output part(s). API key was never persisted.`;
      } catch (err) {
        byokStatusEl.textContent = isZh()
          ? `请求失败：${err instanceof Error ? err.message : "网络异常"}`
          : `Request failed: ${err instanceof Error ? err.message : "Network error"}`;
      } finally {
        byokRunBtn.disabled = false;
      }
    });
  }

  if (typeof MutationObserver === "function") {
    new MutationObserver(() => {
      rebuildLayerControls();
      if (lastStatusPair && svgStatusEl) {
        svgStatusEl.textContent = isZh() ? lastStatusPair[1] : lastStatusPair[0];
      }
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"],
    });
  }

  renderCodeOutput();
  updateCalculator();
  rebuildLayerControls();
})();
