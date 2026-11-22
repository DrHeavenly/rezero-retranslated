// Insert these definitions directly into CUA after binding the native Gemini app.
// This file is a reference for the CUA session and is not a standalone UI driver.
var fsp = await import('node:fs/promises');
var { createHash, randomUUID } = await import('node:crypto');
var root = './';
var batchPath = root + 'translations/batches/arc08-spark-20261114/batch.json';
var selector = 'Neon High';
var splitWriterFormat = 'markdown-fence-and-completion-json';
var splitWriterInstruction = 'Return exactly two fenced code blocks in this order.';
var observeGemini = () => gemini.getAXState({ disableDiffing: true, emit: false });
var control = (state, pattern) => Number(state.match(pattern)?.[1]) || null;
var composer = state => control(state, /^\s*(\d+) text entry area[^\n]*Description: Ask questions in a temporary chat/m);
var selectorLine = state => state.split('\n').find(line => /button Description: Neon High, Choose model(?:,|$)/.test(line))?.trim();
var running = state => /button Description: Stop response/.test(state);
var focusedValue = state => state.split('The focused UI element is ').at(-1).match(/\bValue: ([\s\S]*)$/)?.[1];
var sha = value => createHash('sha256').update(value).digest('hex');
var saveJson = (path, value, exclusive = false) =>
  fsp.writeFile(path, JSON.stringify(value, null, 2) + '\n', { flag: exclusive ? 'wx' : 'w' });

var openEmptyTemporaryChat = async () => {
  let state = await observeGemini();
  if (running(state)) throw new Error('Another Gemini generation is active');
  const fresh = control(state, /^\s*(\d+) button(?: \(selected\))? Description: New chat, Help: New chat/m);
  if (!fresh) throw new Error('New chat control missing');
  await gemini.click(fresh);
  state = await observeGemini();
  const temp = control(state, /^\s*(\d+) button Description: Temporary chat, Help: Use temporary chat/m);
  if (temp) {
    await gemini.click(temp);
    state = await observeGemini();
  }
  if (!composer(state) || running(state) || state.includes('Description: Copy response')) {
    throw new Error('Fresh temporary composer not verified');
  }
  return state;
};

var ensureNeonHigh = async state => {
  if (selectorLine(state)) return state;
  const model = control(state, /^\s*(\d+) button Description: [^\n]+, Choose model(?:,|$)/m);
  if (!model) throw new Error('Gemini model selector missing');
  await gemini.click(model);
  state = await observeGemini();
  const neon = state.split('\n').find(line => /^\s*\d+ button(?: \(selected\))? [^\n]*\b4 Neon(?:,|$)/.test(line));
  if (!neon) throw new Error('4 Neon unavailable in Gemini selector');
  if (!neon.includes('button (selected)')) {
    await gemini.click(Number(neon.trim().split(' ')[0]));
    state = await observeGemini();
  }
  if (selectorLine(state) && !state.includes('Description: Thinking level')) return state;
  const level = state.split('\n').find(line => line.includes('Description: Thinking level'));
  if (!level) throw new Error('Gemini thinking-level selector missing');
  if (!/Value: High(?:,|$)/.test(level)) {
    await gemini.click(control(state, /^\s*(\d+) button Description: Thinking level/m));
    state = await observeGemini();
    const high = control(state, /^\s*(\d+) (?:menu item|button|row)(?: \([^\n]+\))?(?: Description:)? High(?:,|$)/m);
    if (!high) throw new Error('High unavailable for 4 Neon');
    await gemini.click(high);
    state = await observeGemini();
  }
  if (state.includes('Description: Thinking level')) {
    await gemini.pressKey('Escape');
    state = await observeGemini();
  }
  if (!selectorLine(state)) throw new Error('Neon High not verified after selecting');
  return state;
};

var dispatchFreshNeonChat = async (chapter, role, state) => {
  const batch = JSON.parse(await fsp.readFile(batchPath, 'utf8'));
  const identity = 'arc08_ch' + String(chapter).padStart(3, '0');
  if (!['writer', 'reviewer'].includes(role) || !batch.active_scope.includes(identity) ||
      chapter > batch.requested_stop_chapter || batch.active_worker || batch.active_selector !== selector ||
      chapter !== batch.next_chapter || role !== batch.next_role) {
    throw new Error('Batch role or boundary mismatch');
  }
  const run = root + batch.runs[identity];
  const promptPath = run + '/chat-' + role + '-prompt.txt';
  const marker = role === 'writer' ? '<END_OF_WRITER_PACKET>' : '<END_OF_REVIEW_PACKET>';
  const bytes = await fsp.readFile(promptPath);
  const prompt = bytes.toString('utf8');
  const splitWriter = role === 'writer' && prompt.split('\n').some(line =>
    line.startsWith('Transport requirement:') && line.includes(splitWriterInstruction));
  state = await ensureNeonHigh(state ?? await openEmptyTemporaryChat());
  const input = composer(state);
  if (!input || running(state) || state.includes('Description: Copy response')) {
    throw new Error('Empty temporary chat required');
  }
  await gemini.click(input);
  await gemini.paste(prompt, { format: 'text' });
  state = await observeGemini();
  const pasted = focusedValue(state);
  if (!pasted || !Buffer.from(pasted, 'utf8').equals(bytes) || !pasted.endsWith(marker + '\n')) {
    throw new Error('Full packet input mismatch');
  }
  const model = selectorLine(state);
  const submit = control(state, /^\s*(\d+) button Description: Submit(?:,|$)/m);
  if (!model || !submit) throw new Error('Neon High or Submit missing before dispatch');
  const id = randomUUID();
  await gemini.click(submit);
  state = await observeGemini();
  await saveJson(run + '/' + role + '-ui-dispatch.json', {
    fresh_temporary_chat: true, exact_input_match_verified: true, byte_exact_utf8_match: true,
    model_ui_at_submission: selector, model_ui_after_submission: selectorLine(state) ? selector : null,
    selector_line_at_submission: model, dispatch_id: id, prompt_file: promptPath,
    prompt_sha256: sha(bytes), prompt_characters: prompt.length, prompt_bytes: bytes.length,
    ...(splitWriter ? { response_format: splitWriterFormat } : {}),
    captured_utc: new Date().toISOString()
  });
  Object.assign(batch, {
    status: role + '-running', current_wave: [identity], updated_utc: new Date().toISOString(),
    blocker: null,
    active_worker: { identity, role, selector, dispatch_id: id, interface: 'fresh temporary native Gemini Chat' }
  });
  await saveJson(batchPath + '.tmp', batch);
  await fsp.rename(batchPath + '.tmp', batchPath);
  nodeRepl.write({ started: true, chapter, role, exactInputMatch: true, selector,
    promptChars: prompt.length, promptBytes: bytes.length, running: running(state) });
  return run;
};

var copyIntoComposer = async (state, copy) => {
  const input = composer(state);
  if (!input) throw new Error('Temporary chat composer missing');
  await copy();
  await gemini.click(input);
  await gemini.pressKey('super+v');
  const raw = focusedValue(await observeGemini());
  if (!raw) throw new Error('Copy did not reach the composer');
  return raw;
};

var clearTemporaryComposer = async () => {
  await gemini.pressKey('super+a');
  await gemini.pressKey('BackSpace');
  return observeGemini();
};

var dispatchFreshNeonSegment = async (chapter, index) => {
  const batch = JSON.parse(await fsp.readFile(batchPath, 'utf8'));
  const identity = 'arc08_ch' + String(chapter).padStart(3, '0');
  if (!batch.active_scope.includes(identity) || batch.active_selector !== selector ||
      batch.active_worker || batch.next_chapter !== chapter || batch.next_role !== 'writer') {
    throw new Error('Batch writer role or boundary mismatch');
  }
  const run = root + batch.runs[identity];
  const plan = JSON.parse(await fsp.readFile(run + '/segment-plan.json', 'utf8'));
  const folder = run + '/segments/' + String(index).padStart(2, '0');
  const promptPath = folder + '/chat-writer-prompt.txt';
  const bytes = await fsp.readFile(promptPath);
  const prompt = bytes.toString('utf8');
  if (plan[index - 1]?.prompt_sha256 !== sha(bytes) || !prompt.endsWith('<END_OF_WRITER_PACKET>\n')) {
    throw new Error('Frozen segment prompt mismatch');
  }
  let state = await ensureNeonHigh(await openEmptyTemporaryChat());
  await gemini.click(composer(state));
  await gemini.paste(prompt, { format: 'text' });
  state = await observeGemini();
  const pasted = focusedValue(state);
  const model = selectorLine(state);
  const submit = control(state, /^\s*(\d+) button Description: Submit(?:,|$)/m);
  if (!pasted || !Buffer.from(pasted, 'utf8').equals(bytes) || !model || !submit) {
    throw new Error('Exact segment input or Neon High submission control missing');
  }
  const id = randomUUID();
  await saveJson(folder + '/writer-ui-dispatch.json', {
    fresh_temporary_chat: true, exact_input_match_verified: true, byte_exact_utf8_match: true,
    model_ui_at_submission: selector, selector_line_at_submission: model,
    dispatch_id: id, prompt_sha256: sha(bytes), prompt_bytes: bytes.length,
    response_format: splitWriterFormat, captured_utc: new Date().toISOString()
  }, true);
  await gemini.click(submit);
  state = await observeGemini();
  Object.assign(batch, {
    status: 'writer-segment-running', current_wave: [identity],
    updated_utc: new Date().toISOString(), blocker: null,
    active_worker: { identity, role: 'writer', segment: index, selector, dispatch_id: id,
      interface: 'fresh temporary native Gemini Chat' }
  });
  await saveJson(batchPath + '.tmp', batch);
  await fsp.rename(batchPath + '.tmp', batchPath);
  nodeRepl.write({ chapter, segment: index, selector, exactInputMatch: true,
    promptBytes: bytes.length, running: running(state) });
  return folder;
};

var saveNeonSegment = async folder => {
  const dispatch = JSON.parse(await fsp.readFile(folder + '/writer-ui-dispatch.json', 'utf8'));
  const state = await observeGemini();
  const model = selectorLine(state);
  if (!model) throw new Error('Neon High missing at segment capture');
  if (running(state)) return { running: true, selector };
  const copies = [...state.matchAll(/^\s*(\d+) button Description: Copy response/gm)].map(match => Number(match[1]));
  const code = control(state, /^\s*(\d+) button Help: Download code,[\s\S]*?ID: code-widget/m);
  const copyMethod = copies.length === 1 ? 'response' : code ? 'code widget' : null;
  const raw = copyMethod ? await copyIntoComposer(state, () => copyMethod === 'response'
    ? gemini.click(copies[0]) : gemini.performSecondaryAction(code, 'Copy')) : null;
  const evidence = {
    model_ui_at_capture: selector, selector_line_at_capture: model, dispatch_id: dispatch.dispatch_id,
    response_format: splitWriterFormat, copy_method: copyMethod, raw_sha256: raw === null ? null : sha(raw),
    interface_error: state.includes('chat.failedTurnErrorView'), captured_utc: new Date().toISOString()
  };
  await fsp.writeFile(folder + '/writer-terminal-ui.txt', state, { flag: 'wx' });
  if (raw !== null) {
    await fsp.writeFile(folder + '/writer-response-raw.txt', raw, { flag: 'wx' });
    await clearTemporaryComposer();
  }
  await saveJson(folder + '/writer-ui-evidence.json', evidence, true);
  const batch = JSON.parse(await fsp.readFile(batchPath, 'utf8'));
  if (batch.active_worker?.dispatch_id !== dispatch.dispatch_id) {
    throw new Error('Terminal segment does not match the active batch worker');
  }
  Object.assign(batch, { status: 'writer-segment-terminal', active_worker: null,
    updated_utc: new Date().toISOString() });
  await saveJson(batchPath + '.tmp', batch);
  await fsp.rename(batchPath + '.tmp', batchPath);
  return { running: false, selector, copyMethod, interfaceError: evidence.interface_error,
    rawBytes: raw === null ? null : Buffer.byteLength(raw), rawSha256: evidence.raw_sha256 };
};

var saveNeonSegmentWidget = async folder => {
  const state = await observeGemini();
  if (running(state) || !selectorLine(state)) throw new Error('Verified terminal Neon High state required');
  const markdownWidget = control(state, /^\s*(\d+) button Help: Download code,[^\n]*Description: ```markdown\b/m);
  if (!markdownWidget) throw new Error('Terminal Markdown code widget unavailable');
  const body = await copyIntoComposer(state, () => gemini.performSecondaryAction(markdownWidget, 'Copy'));
  const full = await fsp.readFile(folder + '/writer-response-raw.txt', 'utf8');
  const prefix = body.replace(/\n+$/, '');
  const evidence = {
    sha256: sha(body), bytes: Buffer.byteLength(body), selector,
    matches_markdown_prefix: full.startsWith(prefix) && /^\n{2,}\{/.test(full.slice(prefix.length)),
    has_completion_keys: body.includes('"assigned_source_read"')
  };
  await fsp.writeFile(folder + '/writer-widget-copy.txt', body, { flag: 'wx' });
  await saveJson(folder + '/writer-widget-copy.json', evidence, true);
  await clearTemporaryComposer();
  return evidence;
};

var parseResponse = raw => JSON.parse(raw.trim().replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, ''));
var parseSplitWriterResponse = raw => {
  const blocks = raw.match(/^```markdown\r?\n([\s\S]*?\n)```[ \t]*\r?\n(?:[ \t]*\r?\n)*```json\r?\n([\s\S]*?)\r?\n```[ \t\r\n]*$/);
  if (!blocks || /^```/m.test(blocks[1])) throw new Error('Expected a Markdown fence followed by a JSON fence');
  const completion = JSON.parse(blocks[2]);
  const flags = ['full_source_read', 'full_references_read', 'complete_translation',
    'full_source_self_comparison', 'english_read'];
  if (!completion || Array.isArray(completion) ||
      !flags.every(key => typeof completion[key] === 'boolean') ||
      !Number.isSafeInteger(completion.unresolved_material_issues) || completion.unresolved_material_issues < 0 ||
      !Array.isArray(completion.reference_proposals) ||
      typeof completion.model !== 'string' || typeof completion.effort !== 'string') {
    throw new Error('Writer completion record is missing required fields');
  }
  return { draft_markdown: blocks[1], completion };
};
var completionMetadata = completion => Object.fromEntries(
  Object.entries(completion).filter(([key, value]) => typeof value === 'boolean' || key === 'unresolved_material_issues'));

var saveSingleChatJson = async (run, role) => {
  const dispatch = JSON.parse(await fsp.readFile(run + '/' + role + '-ui-dispatch.json', 'utf8'));
  const splitWriter = role === 'writer' && dispatch.response_format === splitWriterFormat;
  const state = await observeGemini();
  const model = selectorLine(state);
  if (!model || dispatch.model_ui_at_submission !== selector) throw new Error('Neon High missing at capture');
  if (running(state)) {
    nodeRepl.write({ running: true, role, selector });
    return { running: true };
  }
  const copies = [...state.matchAll(/^\s*(\d+) button Description: Copy response/gm)].map(match => Number(match[1]));
  const code = control(state, /^\s*(\d+) button Help: Download code,[\s\S]*?ID: code-widget/m);
  if (splitWriter && copies.length !== 1) throw new Error('Two-fence writer output requires a full-response Copy action');
  if (copies.length !== 1 && !code) throw new Error('Latest response needs a direct copy action');
  const copyMethod = copies.length === 1 ? 'response' : 'code widget';
  const raw = await copyIntoComposer(state, () => copies.length === 1
    ? gemini.click(copies[0]) : gemini.performSecondaryAction(code, 'Copy'));
  let obj;
  try { obj = splitWriter ? parseSplitWriterResponse(raw) : parseResponse(raw); } catch {}
  const valid = Boolean(obj?.completion && (role === 'writer'
    ? typeof obj.draft_markdown === 'string' && obj.draft_markdown.startsWith('# Chapter ')
    : Array.isArray(obj.replacements) && Array.isArray(obj.insertions)));
  const rawFileBytes = splitWriter ? raw : raw + '\n';
  const meta = {
    interface: 'fresh temporary Gemini Chat', model_ui_at_capture: selector,
    selector_line_at_capture: model, dispatch_id: dispatch.dispatch_id,
    server_model_id: 'not independently exposed', copy_method: copyMethod,
    interface_error: state.includes('chat.failedTurnErrorView'), raw_characters: raw.length,
    raw_sha256: sha(rawFileBytes), captured_utc: new Date().toISOString(),
    ...(splitWriter ? { response_format: splitWriterFormat } : {})
  };
  if (valid) {
    if (splitWriter) {
      meta.draft_sha256 = sha(obj.draft_markdown);
      meta.composition = 'Copy response verbatim; draft_markdown is the Markdown fence payload including its last newline; completion is the parsed JSON fence.';
    }
    await fsp.writeFile(run + '/' + role + '-response-raw.txt', rawFileBytes, { flag: 'wx' });
    await saveJson(run + '/' + role + '-response.json', obj, true);
    if (role === 'writer') {
      const draft = splitWriter ? obj.draft_markdown : obj.draft_markdown.trimEnd() + '\n';
      await fsp.writeFile(run + '/draft.md', draft, { flag: 'wx' });
    }
    await saveJson(run + '/' + role + '-ui-evidence.json', meta, true);
  } else {
    const file = role + '-invalid-response-' + Date.now();
    await fsp.writeFile(run + '/' + file + '.txt', rawFileBytes, { flag: 'wx' });
    await fsp.writeFile(run + '/' + file + '-terminal-ui.txt', state, { flag: 'wx' });
    meta.file = file + '.txt';
    await saveJson(run + '/' + file + '-capture.json', meta, true);
  }
  await clearTemporaryComposer();
  nodeRepl.write({ saved: valid, role, selector, interfaceError: meta.interface_error,
    rawChars: raw.length, rawSha256: meta.raw_sha256, file: meta.file,
    completion: valid ? completionMetadata(obj.completion) : null,
    referenceProposals: obj?.completion?.reference_proposals?.length });
  return { valid, ...meta };
};

var captureLatestCorrection = async (run, role = 'writer') => {
  const state = await observeGemini();
  const model = selectorLine(state);
  if (!model) throw new Error('Neon High missing at correction capture');
  if (running(state)) {
    nodeRepl.write({ running: true, role, selector });
    return false;
  }
  const latestCopy = [...state.matchAll(/^\s*(\d+) button Description: Copy response/gm)].at(-1)?.[1];
  if (!latestCopy) throw new Error('No correction Copy response');
  const raw = await copyIntoComposer(state, () => gemini.click(Number(latestCopy)));
  const response = parseResponse(raw);
  await fsp.writeFile(run + '/' + role + '-correction-response-raw.txt', raw + '\n', { flag: 'wx' });
  await saveJson(run + '/' + role + '-correction-response.json', response, true);
  await saveJson(run + '/' + role + '-correction-ui-evidence.json', {
    model_ui_at_capture: selector, selector_line_at_capture: model,
    raw_sha256: sha(raw + '\n'), captured_utc: new Date().toISOString()
  }, true);
  await clearTemporaryComposer();
  nodeRepl.write({ savedCorrection: true, role, replacements: response.replacements?.length,
    insertions: response.insertions?.length, completion: completionMetadata(response.completion) });
  return true;
};
