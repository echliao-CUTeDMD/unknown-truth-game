function isChallenge(){return state.difficulty==='challenge'}
function modeText(challenge,guided){return isChallenge()?challenge:guided}
const renderWithoutDifficulty=render;
render=function(){
 renderWithoutDifficulty();
 $('#modeBadge').textContent=isChallenge()?'挑戰模式':'引導模式';
 if(state.stage===0){
  const panel=document.createElement('section');panel.className='panel';panel.id='difficultyPanel';
  panel.innerHTML=`<h2>選擇調查難度</h2><p class="small">開始後固定本次模式；重新開始可再選。兩種模式的故事與結局相同，皆可重試且沒有倒數。</p><div class="grid"><button id="guidedMode" class="choice" aria-pressed="${!isChallenge()}"><strong>引導模式</strong><br>保留分步提示與具體錯誤回饋；視線模型即時預覽；第一關允許一項「原本存在」證據。</button><button id="challengeMode" class="choice" aria-pressed="${isChallenge()}"><strong>挑戰模式</strong><br>取消答案提示，改用方向性回饋；提交後才揭示視線結果；第一關要交叉印證，第三關多一道措辭查核。</button></div><p id="modeDescription" class="tag" aria-live="polite"></p>`;
  app.querySelector('.actions').before(panel);
  function choose(value){state.difficulty=value;$('#modeBadge').textContent=isChallenge()?'挑戰模式':'引導模式';$('#guidedMode').setAttribute('aria-pressed',!isChallenge());$('#challengeMode').setAttribute('aria-pressed',isChallenge());$('#guidedMode').classList.toggle('done',!isChallenge());$('#challengeMode').classList.toggle('done',isChallenge());$('#modeDescription').textContent=isChallenge()?'已選挑戰：自己整理，再提交查證。':'已選引導：適合首次接觸案件推理。'}
  $('#guidedMode').onclick=()=>choose('guided');$('#challengeMode').onclick=()=>choose('challenge');choose(state.difficulty);
 }
};
