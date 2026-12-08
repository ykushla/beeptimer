/* Shared profile storage for Beep Timer, v1.14. */
'use strict';
window.SignalProfiles=(()=>{
 const KEY='beepTimer.signals.v1', MAX=32;
 const valid=p=>p&&typeof p.id==='string'&&Number.isFinite(p.hz)&&p.hz>=300&&p.hz<=5000&&Number.isFinite(p.duration)&&p.duration>0&&p.duration<=10000;
 function read(){const raw=localStorage.getItem(KEY);if(raw===null)return [];const data=JSON.parse(raw);if(!Array.isArray(data))throw new Error('Invalid signal library.');return data.filter(valid).slice(0,MAX);}
 function write(list){localStorage.setItem(KEY,JSON.stringify(list));return list;}
 function add(profile){if(!valid(profile))throw new Error('Invalid signal profile.');const list=read();if(list.length>=MAX)throw new Error('Signal library is full. Delete a profile first.');return write([...list,profile]);}
 function remove(id){return write(read().filter(p=>p.id!==id));}
 return {KEY,read,add,remove,MAX};
})();
