/* Salle de jeu sur PeerJS : l'hôte relaie la « présence » de chacun à tout le monde */
function makeRoom(code,isHost,onReady,onFail,onLost){
  const HID='quizpotes-'+code.toLowerCase();
  const O=window.PEER_OPTS||{};const peer=isHost?new Peer(HID,O):new Peer(O);
  let me='',mine={},all={},conns=[],up=null,ok=false;const subs=[],csubs=[];
  const fire=()=>{const s=list();subs.forEach(f=>f({peers:s}))};
  const list=()=>Object.entries(all).map(([k,v])=>({peer:k,by:null,isMe:k===me,sameTab:k===me,kind:'viewer',guest:false,presence:v||{}}));
  const bcast=()=>{for(const c of conns)if(c.open)c.send({t:'all',all})};
  const room={
    presence:async p=>{for(const[k,v]of Object.entries(p)){if(v===null)delete mine[k];else mine[k]=v}all[me]={...mine};if(isHost)bcast();else if(up&&up.open)up.send({t:'p',p:{...mine}});fire()},
    peers:list,onPeers:f=>{subs.push(f);return()=>{}},
    onConnection:f=>{csubs.push(f);setTimeout(()=>f(ok));return()=>{}},
    leave:()=>{try{peer.destroy()}catch(e){}}
  };
  const setOk=v=>{ok=v;csubs.forEach(f=>f(v))};
  peer.on('error',e=>{
    if(!ok){onFail(e.type==='unavailable-id'?'taken':e.type==='peer-unavailable'?'nogame':'net');try{peer.destroy()}catch(x){}}
    else if(e.type==='network'||e.type==='disconnected'){}
  });
  if(isHost){
    peer.on('open',id=>{me=id;all[me]={};setOk(true);onReady(room)});
    peer.on('connection',c=>{conns.push(c);
      c.on('data',d=>{if(d&&d.t==='p'){all[c.peer]=d.p;bcast();fire()}});
      c.on('open',()=>bcast());
      c.on('close',()=>{conns=conns.filter(x=>x!==c);delete all[c.peer];bcast();fire()})});
  }else{
    peer.on('open',id=>{me=id;up=peer.connect(HID,{reliable:true});
      up.on('open',()=>{setOk(true);all[me]={};onReady(room);up.send({t:'p',p:{...mine}})});
      up.on('data',d=>{if(d&&d.t==='all'){all=d.all;all[me]={...mine};fire()}});
      up.on('close',()=>{setOk(false);all={};all[me]={...mine};fire();onLost&&onLost()})});
  }
  setTimeout(()=>{if(!ok){onFail(isHost?'net':'nogame');try{peer.destroy()}catch(e){}}},12000);
  return room;
}
