(function(){
  function rankFor(xp){let rank=GameData.ranks[0];for(const item of GameData.ranks)if(xp>=item.min)rank=item;return rank;}
  function levelFor(xp){return Math.floor(xp/250)+1;}
  function levelProgress(xp){const current=xp%250;return {current,next:250,pct:current/250*100};}
  function achievementCheck(state,errors){const count=state.completed.length,earned=[];if(count>=1)earned.push('first');if(count>=3)earned.push('three');if(count>=5)earned.push('five');if(errors===0)earned.push('perfect');if(count>=10)earned.push('all');return [...new Set([...state.achievements,...earned])];}
  function completeMission(state,mission,seconds,errors){if(state.completed.includes(mission.id))return {already:true,xp:0,score:0};const speedBonus=Math.max(0,Math.floor((240-seconds)/20)),cleanBonus=errors===0?30:0,earned=mission.reward+speedBonus+cleanBonus,points=earned*10+Math.max(0,200-seconds);state.completed.push(mission.id);state.completed.sort((a,b)=>a-b);state.unlocked=Math.min(10,Math.max(state.unlocked,mission.id+1));state.xp+=earned;state.score+=points;state.bestScore=Math.max(state.bestScore,points);state.missionTimes[mission.id]=seconds;state.history.unshift({id:mission.id,title:mission.title,xp:earned,score:points,seconds,at:new Date().toISOString()});state.history=state.history.slice(0,30);state.achievements=achievementCheck(state,errors);return {already:false,xp:earned,score:points};}
  window.GameProgression={rankFor,levelFor,levelProgress,completeMission};
})();
