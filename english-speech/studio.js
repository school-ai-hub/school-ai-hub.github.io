"use strict";
const $ = id => document.getElementById(id);
const val = id => $(id).value.trim();
const draft = $("draft");
draft.addEventListener("input", () => {
  const words = draft.value.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || [];
  $("words").textContent = words.length + "語（目安）";
  $("draftNotice").textContent = "";
});
$("outlineBuild").addEventListener("click", () => {
  const content = ["テーマ：" + (val("title") || val("topic") || "自分で決める"),
    "① はじめ　" + (val("message") || "話したいことを一つにしぼろう。") + "\n　表現：Have you ever …? / Today, I want to talk about …",
    "② 体験　" + (val("story") || "いつ・何をしたか、具体的な場面を選ぼう。") + "\n　表現：One day, I … / For example, …",
    "③ 気づき　" + (val("change") || "前と後で何が変わったか書こう。") + "\n　表現：At first, … But later, … / I learned that …",
    "④ むすび　" + (val("end") || "聞く人に覚えてほしいことを伝えよう。") + "\n　表現：What I want you to remember is … / Let’s try …"];
  $("planText").textContent = content.join("\n\n");
  $("plan").hidden = false;
});
$("draftStarter").addEventListener("click", () => {
  if (val("draft")) { $("draftNotice").textContent = "原稿があるので上書きしません。表現は構成メモや見本から選べます。"; return; }
  draft.value = "Have you ever …?\n\nOne day, I …\n\nAt first, I … But later, I …\n\nI learned that …\n\nWhat about you?";
  draft.dispatchEvent(new Event("input"));
  draft.focus();
});
$("exportDraft").addEventListener("click", () => {
  if (!val("draft")) { $("draftNotice").textContent = "先に英語原稿を書こう。"; draft.focus(); return; }
  const contents = [val("title"), val("draft")].filter(Boolean).join("\n\n");
  const url = URL.createObjectURL(new Blob([contents], {type:"text/plain;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "english-speech.txt";
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  $("draftNotice").textContent = "保存するファイルを用意しました。";
});

let tick = null, startedAt = 0, carry = 0, reached = false;
function clamp(n, min, max){ return Math.min(max, Math.max(min, Math.trunc(Number(n) || 0))); }
function target(){ return Math.max(1, clamp($("mins").value,0,30)*60 + clamp($("secs").value,0,59)); }
function paint(){
  const elapsed = Math.floor((carry + (tick !== null ? performance.now() - startedAt : 0))/1000);
  const label = [Math.floor(elapsed/60),elapsed%60].map(t => String(t).padStart(2,"0")).join(":");
  // A timer should not announce every second to screen readers.
  if ($("timer").textContent !== label) $("timer").textContent = label;
  const goal = target();
  $("pace").max = goal; $("pace").value = Math.min(elapsed, goal);
  if (elapsed >= goal && !reached) {
    $("timerNotice").textContent = "目標時間に達しました。";
    reached = true;
  }
}
$("timerToggle").addEventListener("click", () => {
  if (tick === null) {
    if (!carry) $("timerNotice").textContent = "";
    startedAt = performance.now();
    tick = setInterval(paint, 160);
    $("timerToggle").textContent = "一時停止";
  } else {
    carry += performance.now() - startedAt;
    clearInterval(tick); tick = null;
    $("timerToggle").textContent = "計測を続ける";
  }
  paint();
});
$("timerReset").addEventListener("click", () => {
  clearInterval(tick); tick = null; carry = 0; reached = false;
  $("timerToggle").textContent = "計測開始"; $("timerNotice").textContent = ""; paint();
});
for (const id of ["mins","secs"]) $(id).addEventListener("change", () => {
  $(id).value = clamp($(id).value,0,id === "mins" ? 30 : 59);
  reached = false; $("timerNotice").textContent = ""; paint();
});
paint();

const record = $("record"), stop = $("stop"), discard = $("discard"), audio = $("player"), recordStatus = $("recordStatus");
let stream = null, recorder = null, playback = "", recordLimit = null, activePage = true;
function clearAudio(){
  audio.pause(); audio.removeAttribute("src"); audio.hidden = true; discard.hidden = true;
  if(playback){ URL.revokeObjectURL(playback); playback = ""; }
}
function releaseStream(){
  if(stream) for(const track of stream.getTracks()) track.stop();
  stream = null;
}
if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
  record.disabled = true;
  recordStatus.textContent = "この環境では録音できません。タイマーや質問練習は使えます。";
}
record.addEventListener("click", async () => {
  record.disabled = true;
  recordStatus.textContent = "マイクの許可を確認しています…";
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio: true});
    if(!activePage){ releaseStream(); return; }
    recorder = new MediaRecorder(stream);
    const parts = [];
    let failed = false;
    recorder.addEventListener("dataavailable", e => { if(e.data.size) parts.push(e.data); });
    recorder.addEventListener("error", () => {
      failed = true; releaseStream(); clearTimeout(recordLimit);
      record.disabled = false; stop.disabled = true;
      recordStatus.textContent = "録音できませんでした。タイマーと原稿の機能は使えます。";
    });
    recorder.addEventListener("stop", () => {
      releaseStream(); clearTimeout(recordLimit);
      record.disabled = false; stop.disabled = true;
      if(failed || !activePage) return;
      if(!parts.length){recordStatus.textContent = "録音データがありません。もう一度試してください。"; return;}
      clearAudio();
      const blob = new Blob(parts, {type:recorder.mimeType || parts[0].type});
      playback = URL.createObjectURL(blob); audio.src = playback; audio.hidden = false;
      discard.hidden = false;
      recordStatus.textContent = "再生して聞き返せます。";
    });
    recorder.start();
    clearAudio();
    stop.disabled = false;
    recordStatus.textContent = "録音中です（最長10分）。";
    recordLimit = setTimeout(() => { if(recorder?.state === "recording") recorder.stop(); },600000);
  } catch {
    releaseStream(); record.disabled = false; stop.disabled = true;
    recordStatus.textContent = "マイクを使えません。許可や端末の設定を確認できます。録音なしでも練習できます。";
  }
});
stop.addEventListener("click", () => { if(recorder?.state === "recording"){ recorder.stop(); stop.disabled = true; } });
discard.addEventListener("click", () => { clearAudio(); recordStatus.textContent = "録音を消しました。"; record.focus(); });
window.addEventListener("pagehide", () => {
  activePage = false;
  clearTimeout(recordLimit); releaseStream();
  clearAudio();
});
window.addEventListener("pageshow", event => {
  if(event.persisted){
    activePage = true;
    if (navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined") record.disabled = false;
    stop.disabled = true;
    recordStatus.textContent = "前の録音は消えました。";
  }
});

const questions = [
 ["Why did you choose this topic?","どうしてこの話題を選びましたか。","I chose this topic because …"],
 ["What was the hardest part?","いちばん難しかったことは何ですか。","The hardest part was … because …"],
 ["How did you feel at first?","最初はどんな気持ちでしたか。","At first, I felt …"],
 ["What changed after that experience?","その体験のあと、何が変わりましたか。","Before that, I thought … Now I think …"],
 ["Can you give us another example?","別の例を挙げてくれますか。","Sure. For example, …"],
 ["What do you want to try next?","次に何をしてみたいですか。","Next, I want to …"],
 ["What is your message to the audience?","聞いている人に何を伝えたいですか。","I want everyone to remember that …"],
 ["What advice would you give to someone like you?","同じような人にどんな助言をしますか。","I would say, “….”"]
];
let qa = 0;
function showQuestion(focus = false){
  const [en,ja,hint] = questions[qa];
  $("qaNumber").textContent = "QUESTION " + (qa+1) + " / " + questions.length;
  $("questionText").textContent = en; $("questionJa").textContent = ja; $("hintText").textContent = hint;
  $("answerTip").open = false;
  if(focus) $("questionText").focus();
}
$("nextQuestion").addEventListener("click", () => {qa=(qa+1)%questions.length; showQuestion(true); });
showQuestion();

const criteria = [
 ["伝えたいこと","一番伝えたい文に線を引き、はじめか終わりでも伝えよう。"],
 ["具体的な体験","「いつ・どこで・何をしたか」のうち、伝わりにくい部分に一つ具体例を足そう。"],
 ["分かりやすい順番","体験 → 気づき → 伝えたいことの順で、つながりを見直そう。"],
 ["声・間・強調","聞いてほしい言葉の前で少し間を取り、その言葉をゆっくり言ってみよう。"],
 ["時間内に話す","言い直すより、長い文を短くしてもう一度時間を計ろう。"]
];
for (const [i,[title]] of criteria.entries()){
 const label = document.createElement("label");
 label.textContent = title;
 const select = document.createElement("select");
 select.name = "criterion-" + i; select.required = true;
 for (const [value, text] of [["","選んでください"],["1","1：これから"],["2","2：もう少し"],["3","3：できた"]]) select.add(new Option(text,value));
 label.append(select); $("criteria").append(label);
}
$("rubric").addEventListener("submit", event => {
  event.preventDefault();
  const scores = [...$("criteria").querySelectorAll("select")].map(s=>Number(s.value));
  const total = scores.reduce((a,b)=>a+b,0);
  const weakest = scores.indexOf(Math.min(...scores));
  $("reviewResult").textContent = "自己評価：" + total + " / 15。 " + (total===15 ? "次は原稿を見ずに、聞く人に語りかける練習をしよう。" : "次は「" + criteria[weakest][0] + "」から。 " + criteria[weakest][1]);
  $("reviewResult").hidden = false;
});
$("rubric").addEventListener("reset", () => { $("reviewResult").hidden = true; $("reviewResult").textContent = ""; });
