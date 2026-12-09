(function(){
  const KEY='hackeandoSistema.save.v1';
  let storageAvailable=true;
  function fresh(){return {version:1,completed:[],unlocked:1,xp:0,score:0,bestScore:0,totalSeconds:0,history:[],achievements:[],currentMission:1,attempts:{},settings:{audio:false,reduceMotion:false,operator:'OPERADOR 01'},missionTimes:{},missionElapsed:{},commandProgress:{}};}
  function normalize(raw){const base=fresh();if(!raw||typeof raw!=='object')return base;return {...base,...raw,completed:Array.isArray(raw.completed)?raw.completed.filter(Number.isInteger):[],history:Array.isArray(raw.history)?raw.history.slice(-30):[],achievements:Array.isArray(raw.achievements)?raw.achievements:[],attempts:raw.attempts&&typeof raw.attempts==='object'?raw.attempts:{},missionTimes:raw.missionTimes&&typeof raw.missionTimes==='object'?raw.missionTimes:{},missionElapsed:raw.missionElapsed&&typeof raw.missionElapsed==='object'?raw.missionElapsed:{},commandProgress:raw.commandProgress&&typeof raw.commandProgress==='object'?raw.commandProgress:{},settings:{...base.settings,...(raw.settings||{})}};}
  function read(){try{const raw=localStorage.getItem(KEY);storageAvailable=true;return normalize(JSON.parse(raw||'null'));}catch(_){storageAvailable=false;return fresh();}}
  let state=read();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageAvailable=true;return true;}catch(_){storageAvailable=false;return false;}}
  function reset(){state=fresh();try{localStorage.removeItem(KEY);return save();}catch(_){storageAvailable=false;return false;}}
  window.GameStorage={get state(){return state;},get available(){return storageAvailable;},save,reset,read,key:KEY};
})();
