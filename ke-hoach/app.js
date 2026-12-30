/* Kế hoạch & tiến độ – brianontech.com/ke-hoach/
   Không có máy chủ: cấu hình và tiến độ chỉ nằm trong localStorage của trình duyệt người xem.
   Xuất/nhập file JSON để chuyển máy. */
(function(){
'use strict';
var L=document.documentElement.lang==='en'?'en':'vi';
var t={
vi:{goal:'Mục tiêu',edit:'Chỉnh kế hoạch',exp:'Xuất file',imp:'Nhập file',left:'ngày còn lại',toStart:'ngày nữa bắt đầu',passed:'{p}% thời gian đã qua · Tuần {w}/{n}',streak:'ngày liên tiếp',streakSub:'Đủ việc liên tục tới hôm nay',total:'{f} ngày đủ việc · {h} giờ đã làm',phase:'Giai đoạn {i}',phaseNow:'Đang làm',phaseDone:'Đã xong',phaseNext:'Sắp tới',weeks:'{n} tuần',curPhase:'Giai đoạn hiện tại',today:'Việc hôm nay',dayOf:'Việc ngày {d}',back:'Về hôm nay',min:'phút',doneMin:'{a}/{b} phút',grid:'Từng ngày',gridHint:'Bấm một ô để xem hoặc đánh dấu bù ngày đó.',full:'Đủ việc',part:'Làm một phần',none:'Chưa làm',days:['T2','T3','T4','T5','T6','T7','CN'],skills:'Tiến độ hạng mục',skillsHint:'Đổi mức hiện tại khi có tiến triển. Vạch đậm là mức đích.',ms:'Mốc quan trọng',msLeft:'còn {n} ngày',msToday:'hôm nay',msPast:'đã qua',rules:'Nguyên tắc làm việc',notStarted:'Kế hoạch bắt đầu ngày {d}. Khi đó việc mỗi ngày sẽ hiện ở đây.',ended:'Kế hoạch đã kết thúc ngày {d}. Bấm một ô bên cạnh để xem lại từng ngày.',noTasks:'Chưa có việc nào.',noMs:'Chưa có mốc nào.',
introH:'Lập kế hoạch của riêng bạn',introP:'Nhập mục tiêu, ngày bắt đầu, ngày đích và những việc cần làm mỗi ngày. Trang tự đếm ngày còn lại, giữ chuỗi ngày làm đủ việc và cho bạn tick từng việc.',introL:['Không cần tài khoản, dữ liệu nằm ngay trên trình duyệt này.','Xuất file để chuyển sang máy khác hoặc giữ bản sao.','Dùng cho mọi việc: dự án công việc, theo dõi tiến độ, việc cá nhân hay học một kỹ năng.'],tplH:'Bắt đầu nhanh với một mẫu',tpls:{work:'Dự án công việc',personal:'Việc cá nhân',learn:'Học một kỹ năng'},tplName:'Mẫu chỉ là điểm bắt đầu, bấm Chỉnh kế hoạch để sửa tuỳ ý.',custom:'Tự thiết lập',
setH:'Thiết lập kế hoạch',fGoal:'Mục tiêu',fGoalPh:'Ví dụ: Ra mắt bộ mẫu mới, hoặc Đọc 12 cuốn sách',fStart:'Ngày bắt đầu',fEnd:'Ngày đích',fWeeks:'Số tuần',fPhases:'Các giai đoạn',fPhName:'Tên giai đoạn',fPhW:'Tuần',fPhFocus:'Trọng tâm',fTasks:'Việc mỗi ngày',fTaskName:'Việc',fMin:'Phút',totalMin:'Tổng: {n} phút mỗi ngày.',phSum:'Các giai đoạn cộng lại {a} tuần, kế hoạch dài {b} tuần. Giai đoạn cuối luôn kéo tới ngày đích.',fMs:'Mốc quan trọng',fMsName:'Tên mốc',fMsDate:'Ngày',fSk:'Tiến độ theo hạng mục (không bắt buộc)',fScale:'Thang mức, cách nhau bằng dấu phẩy',fScalePh:'0%,25%,50%,75%,100%',fSkName:'Hạng mục',fNow:'Hiện tại',fTarget:'Đích',fRules:'Nguyên tắc, mỗi dòng một điều',add:'+ Thêm',del:'Xoá dòng này',save:'Lưu và bắt đầu',saveEdit:'Lưu thay đổi',cancel:'Huỷ',loadTpl:'Điền mẫu:',reset:'Xoá toàn bộ dữ liệu',resetQ:'Xoá kế hoạch và mọi ngày đã đánh dấu trên trình duyệt này?',errGoal:'Hãy nhập mục tiêu.',errDate:'Ngày đích phải sau ngày bắt đầu.',errTask:'Cần ít nhất một việc mỗi ngày.',impOk:'Đã nhập kế hoạch.',impErr:'File này không phải file kế hoạch.',saved:'Đã lưu.',noStore:'Trình duyệt đang chặn lưu dữ liệu, tiến độ sẽ mất khi đóng trang. Hãy dùng Xuất file để giữ lại.',storeNote:'Dữ liệu chỉ nằm trên trình duyệt này. Dùng Xuất file để giữ bản sao hoặc chuyển máy.'},
en:{goal:'Goal',edit:'Edit plan',exp:'Export file',imp:'Import file',left:'days left',toStart:'days until start',passed:'{p}% of the time gone · Week {w}/{n}',streak:'day streak',streakSub:'Every task done, day after day, up to today',total:'{f} full days · {h} hours of work',phase:'Phase {i}',phaseNow:'Current',phaseDone:'Done',phaseNext:'Up next',weeks:'{n} weeks',curPhase:'Current phase',today:'Today\u2019s tasks',dayOf:'Tasks for {d}',back:'Back to today',min:'min',doneMin:'{a}/{b} min',grid:'Day by day',gridHint:'Tap a square to view or catch up on that day.',full:'All done',part:'Partly done',none:'Not done',days:['Mo','Tu','We','Th','Fr','Sa','Su'],skills:'Progress by item',skillsHint:'Update the current level as things move. The dark mark is the target.',ms:'Milestones',msLeft:'in {n} days',msToday:'today',msPast:'passed',rules:'Working rules',notStarted:'Your plan starts on {d}. Daily tasks will show up here then.',ended:'Your plan ended on {d}. Tap a square to look back at any day.',noTasks:'No tasks yet.',noMs:'No milestones yet.',
introH:'Build your own plan',introP:'Enter your goal, start date, target date and what you will do each day. The page counts the days left, keeps your streak and lets you tick off each task.',introL:['No account needed. Your data stays in this browser.','Export a file to move to another device or keep a copy.','Works for anything: a work project, progress tracking, personal tasks or learning a skill.'],tplH:'Start fast with a sample',tpls:{work:'Work project',personal:'Personal tasks',learn:'Learn a skill'},tplName:'A sample is just a starting point. Use Edit plan to change anything.',custom:'Set it up myself',
setH:'Set up your plan',fGoal:'Goal',fGoalPh:'e.g. Launch a new sample set, or Read 12 books',fStart:'Start date',fEnd:'Target date',fWeeks:'Weeks',fPhases:'Phases',fPhName:'Phase name',fPhW:'Weeks',fPhFocus:'Focus',fTasks:'Daily tasks',fTaskName:'Task',fMin:'Minutes',totalMin:'Total: {n} minutes a day.',phSum:'Phases add up to {a} weeks; the plan is {b} weeks long. The last phase always runs to the target date.',fMs:'Milestones',fMsName:'Milestone',fMsDate:'Date',fSk:'Progress by item (optional)',fScale:'Levels, separated by commas',fScalePh:'0%,25%,50%,75%,100%',fSkName:'Item',fNow:'Now',fTarget:'Target',fRules:'Working rules, one per line',add:'+ Add',del:'Remove this row',save:'Save and start',saveEdit:'Save changes',cancel:'Cancel',loadTpl:'Fill in a sample:',reset:'Delete all data',resetQ:'Delete the plan and every day you ticked in this browser?',errGoal:'Please enter a goal.',errDate:'The target date must be after the start date.',errTask:'Add at least one daily task.',impOk:'Plan imported.',impErr:'This file is not a plan file.',saved:'Saved.',noStore:'Your browser is blocking storage, so progress will be lost when you close the page. Use Export file to keep it.',storeNote:'Your data only lives in this browser. Use Export file to keep a copy or move devices.'}
}[L];

var KEY='bot-roadmap-v1',canStore=true,mem=null;
function p2(n){return(n<10?'0':'')+n}
function ymd(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function pd(s){var a=String(s).split('-');return new Date(+a[0],a[1]-1,+a[2],12)}
function okDate(s){return /^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!isNaN(pd(s))}
function addD(s,n){var d=pd(s);d.setDate(d.getDate()+n);return ymd(d)}
function diff(a,b){return Math.round((pd(b)-pd(a))/864e5)}
function fmt(s){var d=pd(s);return L==='vi'?p2(d.getDate())+'/'+p2(d.getMonth()+1)+'/'+d.getFullYear():d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function f(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function uid(){return 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function today(){return ymd(new Date())}

function tpl(k,s){
  s=s||today();var w=function(n){return addD(s,n*7-1)},vi=L==='vi',T=function(a){return a.map(function(x){return{id:uid(),name:x[0],min:x[1]}})};
  if(k==='personal')return {goal:vi?'Sống gọn và khoẻ hơn trong 8 tuần':'Healthier, tidier living in 8 weeks',start:s,end:w(8),
  phases:vi?[{name:'Bắt đầu nhẹ',weeks:4,focus:'Làm đều mỗi ngày, mỗi việc chỉ vài phút.'},{name:'Giữ nhịp',weeks:4,focus:'Tăng dần thời gian, giữ chuỗi ngày.'}]
  :[{name:'Start small',weeks:4,focus:'Do a little every day, a few minutes per task.'},{name:'Keep the rhythm',weeks:4,focus:'Add time step by step and keep the streak.'}],
  tasks:T(vi?[['Vận động',20],['Đọc sách',15],['Dọn một góc nhà',10],['Lên việc cho ngày mai',5]]:[['Exercise',20],['Read',15],['Tidy one corner',10],['Plan tomorrow',5]]),
  milestones:vi?[{name:'Xem lại sau 4 tuần',date:w(4)},{name:'Tổng kết',date:w(8)}]:[{name:'4-week review',date:w(4)},{name:'Wrap-up',date:w(8)}],
  scale:'0%,25%,50%,75%,100%',skills:[],
  rules:vi?['Lỡ một ngày thì hôm sau làm tiếp, không bù gấp đôi.','Làm vào một giờ cố định để thành thói quen.']
  :['Missed a day? Carry on the next day. No doubling up.','Do it at a fixed time so it becomes a habit.']};
  if(k==='learn')return {goal:vi?'Tiếng Anh công việc: từ B1 lên B2':'Work English: from B1 to B2',start:s,end:w(18),
  phases:vi?[{name:'Nền câu chữ công việc',weeks:6,focus:'Cụm từ hay dùng ở công việc, phrasal verbs, shadowing chậm, sửa trật tự từ khi viết.'},{name:'Nghe tốc độ thật',weeks:6,focus:'Nghe hội thoại tốc độ thật, luyện nói theo tình huống, đóng vai cuộc họp.'},{name:'Dùng trong việc thật',weeks:6,focus:'Phát biểu trong họp, trao đổi 1-1, luyện trả lời phỏng vấn.'}]
  :[{name:'Work language basics',weeks:6,focus:'Common work phrases, phrasal verbs, slow shadowing, fixing word order in writing.'},{name:'Real-speed listening',weeks:6,focus:'Listening at natural speed, speaking drills, meeting role plays.'},{name:'Use it at work',weeks:6,focus:'Speaking up in meetings, 1-1 talks, interview practice.'}],
  tasks:T(vi?[['Nghe và shadowing',30],['Học cụm từ công việc',20],['Luyện nói',30],['Viết lại một email thật',10]]:[['Listening and shadowing',30],['Work phrases',20],['Speaking practice',30],['Rewrite a real email',10]]),
  milestones:vi?[{name:'Kiểm tra cuối giai đoạn 1',date:w(6)},{name:'Kiểm tra cuối giai đoạn 2',date:w(12)},{name:'Kiểm tra cuối kế hoạch',date:w(18)}]
  :[{name:'End of phase 1 check',date:w(6)},{name:'End of phase 2 check',date:w(12)},{name:'Final check',date:w(18)}],
  scale:'A1,A2,B1,B2,C1,C2',
  skills:vi?[{name:'Nghe',now:'B1',target:'B2'},{name:'Nói',now:'B1',target:'B2'},{name:'Đọc',now:'B1',target:'B2'},{name:'Viết',now:'B1',target:'B2'}]
  :[{name:'Listening',now:'B1',target:'B2'},{name:'Speaking',now:'B1',target:'B2'},{name:'Reading',now:'B1',target:'B2'},{name:'Writing',now:'B1',target:'B2'}],
  rules:vi?['Lỡ một ngày thì hôm sau làm tiếp như thường, không bù gấp đôi.','Học vào một giờ cố định để thành thói quen.','Hết mỗi giai đoạn thì tự kiểm tra và chỉnh lại kế hoạch.']
  :['Missed a day? Carry on as usual the next day. No doubling up.','Study at a fixed time so it becomes a habit.','Check yourself at the end of each phase and adjust the plan.']};
  return {goal:vi?'Ra mắt bộ mẫu sản phẩm mới':'Launch a new product sample set',start:s,end:w(12),
  phases:vi?[{name:'Chuẩn bị',weeks:3,focus:'Chốt yêu cầu, bản vẽ và danh sách nhà cung cấp.'},{name:'Làm mẫu',weeks:6,focus:'Theo dõi tiến độ xưởng, xử lý việc phát sinh, cập nhật cho các bên.'},{name:'Duyệt và giao',weeks:3,focus:'Duyệt mẫu, chốt chỉnh sửa, chuẩn bị hồ sơ giao hàng.'}]
  :[{name:'Prepare',weeks:3,focus:'Lock requirements, drawings and the supplier list.'},{name:'Make samples',weeks:6,focus:'Follow factory progress, handle issues, keep everyone updated.'},{name:'Review and ship',weeks:3,focus:'Review samples, lock changes, prepare shipping documents.'}],
  tasks:T(vi?[['Xem và trả lời mail quan trọng',20],['Cập nhật bảng tiến độ',15],['Hỏi xưởng tình hình hôm nay',15],['Ghi việc tồn và người phụ trách',10]]:[['Read and answer key emails',20],['Update the progress sheet',15],['Check in with the factory',15],['Log open items and owners',10]]),
  milestones:vi?[{name:'Chốt bản vẽ',date:w(3)},{name:'Duyệt mẫu lần 1',date:w(7)},{name:'Giao mẫu',date:w(12)}]:[{name:'Drawings locked',date:w(3)},{name:'First sample review',date:w(7)},{name:'Samples shipped',date:w(12)}],
  scale:'0%,25%,50%,75%,100%',
  skills:vi?[{name:'Bản vẽ',now:'0%',target:'100%'},{name:'Vật tư',now:'0%',target:'100%'},{name:'Làm mẫu',now:'0%',target:'100%'},{name:'Hồ sơ giao hàng',now:'0%',target:'100%'}]
  :[{name:'Drawings',now:'0%',target:'100%'},{name:'Materials',now:'0%',target:'100%'},{name:'Samples',now:'0%',target:'100%'},{name:'Shipping documents',now:'0%',target:'100%'}],
  rules:vi?['Mỗi việc tồn có một người phụ trách và một ngày hẹn.','Thấy có thể trễ thì báo sớm, kể cả khi chưa chắc.','Cuối tuần xem lại các mốc và chỉnh kế hoạch.']
  :['Every open item has one owner and one due date.','Flag a possible delay early, even if you are not sure yet.','Review the milestones every Friday and adjust the plan.']};
}
function blank(){var s=today();return {goal:'',start:s,end:addD(s,12*7-1),phases:[{name:'',weeks:12,focus:''}],tasks:[{id:uid(),name:'',min:30}],milestones:[],scale:'0%,25%,50%,75%,100%',skills:[],rules:[]}}

function load(){
  try{var r=localStorage.getItem(KEY);return r?JSON.parse(r):null}
  catch(e){canStore=false;return mem}
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S));canStore=true}catch(e){canStore=false;mem=S}
}
function valid(o){return o&&o.config&&typeof o.config.goal==='string'&&okDate(o.config.start)&&okDate(o.config.end)&&Array.isArray(o.config.tasks)}
function clean(o){
  var c=o.config;
  c.phases=(Array.isArray(c.phases)?c.phases:[]).filter(function(p){return p&&p.name}).map(function(p){return{name:String(p.name),weeks:Math.max(1,parseInt(p.weeks,10)||1),focus:String(p.focus||'')}});
  c.tasks=c.tasks.filter(function(t){return t&&t.name}).map(function(t){return{id:String(t.id||uid()),name:String(t.name),min:Math.max(0,parseInt(t.min,10)||0)}});
  c.milestones=(Array.isArray(c.milestones)?c.milestones:[]).filter(function(m){return m&&m.name&&okDate(m.date)}).map(function(m){return{name:String(m.name),date:m.date,done:!!m.done}});
  c.scale=String(c.scale||'');
  c.skills=(Array.isArray(c.skills)?c.skills:[]).filter(function(k){return k&&k.name}).map(function(k){return{name:String(k.name),now:String(k.now||''),target:String(k.target||'')}});
  c.rules=(Array.isArray(c.rules)?c.rules:[]).map(String).filter(Boolean);
  var log={};if(o.log&&typeof o.log==='object')Object.keys(o.log).forEach(function(d){if(okDate(d)&&Array.isArray(o.log[d]))log[d]=o.log[d].map(String)});
  return {v:1,config:{goal:c.goal,start:c.start,end:c.end,phases:c.phases,tasks:c.tasks,milestones:c.milestones,scale:c.scale,skills:c.skills,rules:c.rules},log:log};
}

var S=load(); if(S&&!valid(S))S=null; if(S)S=clean(S);
var app=document.getElementById('app'),view=S?'dash':'intro',sel=null,draft=null,err='';

function toast(m){var d=document.createElement('div');d.className='rm-toast';d.setAttribute('role','status');d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},2400)}

/* ---- tính toán ---- */
function phaseList(c){
  var out=[],s=c.start;
  c.phases.forEach(function(p,i){
    if(diff(s,c.end)<0)return;
    var e=i===c.phases.length-1?c.end:addD(s,p.weeks*7-1);
    if(diff(e,c.end)<0)e=c.end;
    out.push({name:p.name,focus:p.focus,start:s,end:e,i:i});
    s=addD(e,1);
  });
  return out;
}
function doneOf(d){var ids=S.config.tasks.map(function(t){return t.id});return(S.log[d]||[]).filter(function(x){return ids.indexOf(x)>-1})}
function state(d){var n=S.config.tasks.length,k=doneOf(d).length;return!n||!k?'':k>=n?'full':'part'}
function streak(){
  var c=S.config,d=today(),n=0;
  if(diff(c.end,d)>0)d=c.end;
  if(state(d)!=='full')d=addD(d,-1);
  while(diff(c.start,d)>=0&&state(d)==='full'){n++;d=addD(d,-1)}
  return n;
}
function totals(){
  var c=S.config,full=0,min=0;
  Object.keys(S.log).forEach(function(d){
    if(diff(c.start,d)<0||diff(d,c.end)<0)return;
    if(state(d)==='full')full++;
    doneOf(d).forEach(function(id){c.tasks.forEach(function(t){if(t.id===id)min+=t.min})});
  });
  return{full:full,hours:Math.round(min/6)/10};
}

/* ---- màn giới thiệu ---- */
function renderIntro(){
  app.innerHTML='<div class="rm-intro rm-grid"><div class="rm-card"><h2>'+t.introH+'</h2><p>'+t.introP+'</p><p class="rm-k" style="margin-top:20px">'+t.tplH+'</p><div class="rm-acts rm-tpls">'+['work','personal','learn'].map(function(k,i){return'<button class="rm-b'+(i?'':' pri')+' big" data-a="tpl" data-k="'+k+'">'+t.tpls[k]+'</button>'}).join('')+'</div><p class="rm-tpl">'+t.tplName+'</p><div class="rm-acts" style="margin-top:14px"><button class="rm-b" data-a="custom">'+t.custom+'</button></div></div><div class="rm-card"><ul>'+t.introL.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><div class="rm-acts" style="margin-top:18px"><label class="rm-b">'+t.imp+'<input type="file" accept=".json,application/json" data-a="import"></label></div></div></div>';
}

/* ---- bảng theo dõi ---- */
function renderDash(){
  var c=S.config,td=today(),total=diff(c.start,c.end)+1,before=diff(td,c.start)>0,after=diff(c.end,td)>0;
  var elapsed=before?0:after?total:diff(c.start,td)+1,pct=Math.round(elapsed/total*100);
  var weeksN=Math.ceil(total/7),wk=before?0:Math.min(weeksN,Math.floor((Math.min(elapsed,total)-1)/7)+1);
  var ph=phaseList(c),cur=null;
  ph.forEach(function(p){if(diff(p.start,td)>=0&&diff(td,p.end)>=0)cur=p});
  var tt=totals(),st=streak();
  var big=before?diff(td,c.start):after?0:diff(td,c.end);
  var h='';
  h+='<div class="rm-card rm-top"><div><p class="rm-k">'+t.goal+'</p><h2>'+esc(c.goal)+'</h2><p class="rm-sub">'+fmt(c.start)+' → '+fmt(c.end)+'</p></div><div class="rm-acts"><button class="rm-b" data-a="edit">'+t.edit+'</button><button class="rm-b" data-a="export">'+t.exp+'</button><label class="rm-b">'+t.imp+'<input type="file" accept=".json,application/json" data-a="import"></label></div></div>';
  h+='<div class="rm-grid rm-stats"><div class="rm-card"><div class="rm-num">'+big+'<span>'+(before?t.toStart:t.left)+'</span></div><div class="rm-bar"><i style="width:'+pct+'%"></i></div><p class="rm-note">'+f(t.passed,{p:pct,w:wk,n:weeksN})+'</p></div>';
  h+='<div class="rm-card"><div class="rm-num"><b class="rm-fire">'+st+'</b><span>'+t.streak+'</span></div><p class="rm-note">'+f(t.total,{f:tt.full,h:L==='vi'?String(tt.hours).replace('.',','):tt.hours})+'</p></div>';
  h+='<div class="rm-card"><p class="rm-k">'+t.curPhase+'</p><b style="display:block;font-size:17px;margin:6px 0 4px">'+(cur?esc(cur.name):'–')+'</b><p class="rm-note">'+(cur?esc(cur.focus):'')+'</p></div></div>';
  if(ph.length){
    h+='<div class="rm-grid rm-phases" style="--n:'+Math.min(ph.length,4)+'">';
    ph.forEach(function(p){
      var on=cur&&cur.i===p.i,done=diff(p.end,td)>0,w=Math.round((diff(p.start,p.end)+1)/7);
      h+='<div class="rm-ph'+(on?' on':done?' done':'')+'"><div class="rm-k"><span>'+f(t.phase,{i:p.i+1})+' · '+f(t.weeks,{n:w})+'</span><em>'+(on?t.phaseNow:done?t.phaseDone:t.phaseNext)+'</em></div><b>'+esc(p.name)+'</b><p>'+fmt(p.start)+' → '+fmt(p.end)+'</p>'+(p.focus?'<p style="margin-top:6px">'+esc(p.focus)+'</p>':'')+'</div>';
    });
    h+='</div>';
  }
  h+='<div class="rm-grid rm-two"><div class="rm-card" id="rm-today">'+checklist()+'</div><div class="rm-card">'+heat()+'</div></div>';
  var hasSk=c.skills.length,hasMs=c.milestones.length;
  if(hasSk||hasMs){
    h+='<div class="rm-grid'+(hasSk&&hasMs?' rm-two':'')+'">';
    if(hasSk)h+='<div class="rm-card">'+skills()+'</div>';
    if(hasMs)h+='<div class="rm-card">'+miles()+'</div>';
    h+='</div>';
  }
  if(c.rules.length)h+='<div class="rm-grid"><div class="rm-card"><h3>'+t.rules+'</h3><ol class="rm-rules">'+c.rules.map(function(r){return'<li><span>'+esc(r)+'</span></li>'}).join('')+'</ol></div></div>';
  h+='<p class="rm-hint">'+(canStore?t.storeNote:'<b class="rm-err">'+t.noStore+'</b>')+'</p>';
  app.innerHTML=h;
}
function checklist(){
  var c=S.config,td=today(),d=sel||td,h='';
  var isToday=d===td;
  if(!sel&&diff(td,c.start)>0)return'<h3>'+t.today+'</h3><p class="rm-empty">'+f(t.notStarted,{d:fmt(c.start)})+'</p>';
  if(!sel&&diff(c.end,td)>0)return'<h3>'+t.today+'</h3><p class="rm-empty">'+f(t.ended,{d:fmt(c.end)})+'</p>';
  var dn=doneOf(d),sum=0,got=0;
  c.tasks.forEach(function(x){sum+=x.min;if(dn.indexOf(x.id)>-1)got+=x.min});
  h+='<h3><span>'+(isToday?t.today:f(t.dayOf,{d:fmt(d)}))+'</span><small>'+f(t.doneMin,{a:got,b:sum})+(isToday?'':' · <button class="rm-link" data-a="back">'+t.back+'</button>')+'</small></h3>';
  if(!c.tasks.length)return h+'<p class="rm-empty">'+t.noTasks+'</p>';
  h+='<div class="rm-list">';
  c.tasks.forEach(function(x){
    var on=dn.indexOf(x.id)>-1;
    h+='<button class="rm-task'+(on?' on':'')+'" data-a="tick" data-id="'+esc(x.id)+'" aria-pressed="'+on+'"><i class="box"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>'+esc(x.name)+'</span><small>'+x.min+' '+t.min+'</small></button>';
  });
  return h+'</div>';
}
function heat(){
  var c=S.config,td=today(),s=pd(c.start),off=(s.getDay()+6)%7,first=addD(c.start,-off);
  var n=Math.ceil((diff(first,c.end)+1)/7)*7,cells='',cur=sel||td;
  for(var i=0;i<n;i++){
    var d=addD(first,i),out=diff(c.start,d)<0||diff(d,c.end)<0,fut=diff(td,d)>0;
    var cl='rm-c'+(out?' out':fut?' fut':' '+state(d))+(d===td?' today':'')+(d===cur&&sel?' sel':'');
    cells+=(out||fut)?'<span class="'+cl+'" title="'+fmt(d)+'"></span>':'<button class="'+cl+'" data-a="day" data-d="'+d+'" title="'+fmt(d)+'" aria-label="'+fmt(d)+'"></button>';
  }
  return'<h3>'+t.grid+'<small>'+fmt(c.start)+' → '+fmt(c.end)+'</small></h3><div class="rm-heat"><div class="rm-days">'+t.days.map(function(x){return'<span>'+x+'</span>'}).join('')+'</div><div class="rm-cells">'+cells+'</div></div><div class="rm-legend"><span><i class="full"></i>'+t.full+'</span><span><i class="part"></i>'+t.part+'</span><span><i></i>'+t.none+'</span></div><p class="rm-note">'+t.gridHint+'</p>';
}
function scaleArr(){return S.config.scale.split(',').map(function(x){return x.trim()}).filter(Boolean)}
function skills(){
  var sc=scaleArr(),h='<h3>'+t.skills+'</h3><div class="rm-sk">';
  S.config.skills.forEach(function(k,i){
    var a=sc.indexOf(k.now),b=sc.indexOf(k.target),m=Math.max(1,sc.length-1);
    var opts=sc.map(function(x){return'<option'+(x===k.now?' selected':'')+'>'+esc(x)+'</option>'}).join('');
    if(a<0&&k.now)opts='<option selected>'+esc(k.now)+'</option>'+opts;
    h+='<div><span>'+esc(k.name)+'</span><span><select data-a="lvl" data-i="'+i+'" aria-label="'+esc(k.name)+'">'+opts+'</select> → '+esc(k.target)+'</span><span class="trk">'+(a>-1?'<i style="width:'+(a/m*100)+'%"></i>':'')+(b>-1?'<em style="left:'+(b/m*100)+'%"></em>':'')+'</span></div>';
  });
  return h+'</div><p class="rm-note" style="margin-top:14px">'+t.skillsHint+'</p>';
}
function miles(){
  var td=today(),h='<h3>'+t.ms+'</h3><div class="rm-ms">';
  S.config.milestones.map(function(m,i){return{m:m,i:i}}).sort(function(a,b){return diff(b.m.date,a.m.date)}).forEach(function(o){
    var n=diff(td,o.m.date),lab=n>0?f(t.msLeft,{n:n}):n===0?t.msToday:t.msPast;
    h+='<button class="'+(o.m.done?'on':'')+'" data-a="ms" data-i="'+o.i+'" aria-pressed="'+o.m.done+'"><i class="dot"></i><span>'+esc(o.m.name)+'<br><small style="text-align:left">'+fmt(o.m.date)+'</small></span><small class="'+(n>=0&&n<=7&&!o.m.done?'soon':'')+'">'+lab+'</small></button>';
  });
  return h+'</div>';
}

/* ---- form thiết lập ---- */
function inp(cls,val,ph,type,extra){return'<input class="'+cls+'" type="'+(type||'text')+'" value="'+esc(val)+'"'+(ph?' placeholder="'+esc(ph)+'" aria-label="'+esc(ph)+'"':'')+(extra||'')+'>'}
function hd(cls,labs){return'<div class="rm-r '+cls+' hd" aria-hidden="true">'+labs.map(function(x){return'<span>'+x+'</span>'}).join('')+'<span></span></div>'}
function cell(lab,html){return'<label class="rm-f"><span class="rm-lab">'+lab+'</span>'+html+'</label>'}
function renderForm(){
  var c=draft,sc=c.scale.split(',').map(function(x){return x.trim()}).filter(Boolean);
  var weeks=Math.max(1,Math.round((diff(c.start,c.end)+1)/7));
  var phW=0;c.phases.forEach(function(p){phW+=Math.max(1,parseInt(p.weeks,10)||0)});
  var tm=0;c.tasks.forEach(function(x){tm+=parseInt(x.min,10)||0});
  function sel2(cls,v){var o=sc.map(function(x){return'<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('');if(v&&sc.indexOf(v)<0)o='<option selected>'+esc(v)+'</option>'+o;return'<select class="'+cls+'">'+o+'</select>'}
  var h='<form class="rm-form" novalidate>';
  h+='<div class="rm-card rm-top"><div><p class="rm-k">'+t.setH+'</p><h2>'+(c.goal?esc(c.goal):t.introH)+'</h2></div><div class="rm-acts"><span class="rm-k" style="align-self:center">'+t.loadTpl+'</span>'+['work','personal','learn'].map(function(k){return'<button type="button" class="rm-b" data-a="filltpl" data-k="'+k+'">'+t.tpls[k]+'</button>'}).join('')+''+(S?'<button type="button" class="rm-b" data-a="cancel">'+t.cancel+'</button>':'')+'</div></div>';
  h+='<fieldset><legend>'+t.fGoal+'</legend><div class="rm-grid" style="margin-top:4px"><label class="rm-f">'+t.fGoal+inp('f-goal',c.goal,t.fGoalPh)+'</label><div class="rm-row3"><label class="rm-f">'+t.fStart+inp('f-start',c.start,'','date')+'</label><label class="rm-f">'+t.fEnd+inp('f-end',c.end,'','date')+'</label><label class="rm-f">'+t.fWeeks+inp('f-weeks',weeks,'','number',' min="1" max="260" inputmode="numeric"')+'</label></div></div></fieldset>';
  h+='<fieldset><legend>'+t.fTasks+'</legend><div class="rm-rows" data-list="tasks">'+(c.tasks.length?hd('tk',[t.fTaskName,t.fMin]):'');
  c.tasks.forEach(function(x){h+='<div class="rm-r tk" data-id="'+esc(x.id)+'">'+cell(t.fTaskName,inp('r-name',x.name,t.fTaskName))+cell(t.fMin,inp('r-min',x.min,t.fMin,'number',' min="0" inputmode="numeric"'))+'<button type="button" class="rm-x" data-a="del" title="'+t.del+'" aria-label="'+t.del+'">×</button></div>'});
  h+='</div><p class="rm-hint h-tot">'+f(t.totalMin,{n:tm})+'</p><button type="button" class="rm-b" data-a="add" data-l="tasks" style="margin-top:10px">'+t.add+'</button></fieldset>';
  h+='<fieldset><legend>'+t.fPhases+'</legend><div class="rm-rows" data-list="phases">'+(c.phases.length?hd('ph',[t.fPhName,t.fPhW,t.fPhFocus]):'');
  c.phases.forEach(function(p){h+='<div class="rm-r ph">'+cell(t.fPhName,inp('r-name',p.name,t.fPhName))+cell(t.fPhW,inp('r-weeks',p.weeks,t.fPhW,'number',' min="1" inputmode="numeric"'))+cell(t.fPhFocus,inp('r-focus',p.focus,t.fPhFocus))+'<button type="button" class="rm-x" data-a="del" title="'+t.del+'" aria-label="'+t.del+'">×</button></div>'});
  h+='</div><p class="rm-hint h-ph">'+f(t.phSum,{a:phW,b:weeks})+'</p><button type="button" class="rm-b" data-a="add" data-l="phases" style="margin-top:10px">'+t.add+'</button></fieldset>';
  h+='<fieldset><legend>'+t.fMs+'</legend><div class="rm-rows" data-list="milestones">'+(c.milestones.length?hd('ms',[t.fMsName,t.fMsDate]):'');
  c.milestones.forEach(function(m){h+='<div class="rm-r ms"'+(m.done?' data-done="1"':'')+'>'+cell(t.fMsName,inp('r-name',m.name,t.fMsName))+cell(t.fMsDate,inp('r-date',m.date,t.fMsDate,'date'))+'<button type="button" class="rm-x" data-a="del" title="'+t.del+'" aria-label="'+t.del+'">×</button></div>'});
  h+='</div><button type="button" class="rm-b" data-a="add" data-l="milestones" style="margin-top:10px">'+t.add+'</button></fieldset>';
  h+='<fieldset><legend>'+t.fSk+'</legend><label class="rm-f" style="margin-bottom:12px">'+t.fScale+inp('f-scale',c.scale,t.fScalePh)+'</label><div class="rm-rows" data-list="skills">'+(c.skills.length?hd('sk',[t.fSkName,t.fNow,t.fTarget]):'');
  c.skills.forEach(function(k){h+='<div class="rm-r sk">'+cell(t.fSkName,inp('r-name',k.name,t.fSkName))+cell(t.fNow,sel2('r-now',k.now))+cell(t.fTarget,sel2('r-target',k.target))+'<button type="button" class="rm-x" data-a="del" title="'+t.del+'" aria-label="'+t.del+'">×</button></div>'});
  h+='</div><button type="button" class="rm-b" data-a="add" data-l="skills" style="margin-top:10px">'+t.add+'</button></fieldset>';
  h+='<fieldset><legend>'+t.rules+'</legend><label class="rm-f">'+t.fRules+'<textarea class="f-rules">'+esc(c.rules.join('\n'))+'</textarea></label></fieldset>';
  h+='<div class="rm-foot"><div class="rm-acts"><button type="submit" class="rm-b pri big">'+(S?t.saveEdit:t.save)+'</button>'+(S?'<button type="button" class="rm-b big" data-a="cancel">'+t.cancel+'</button>':'')+'</div>'+(S?'<button type="button" class="rm-b" data-a="reset">'+t.reset+'</button>':'')+'</div>';
  if(err)h+='<p class="rm-err" role="alert">'+err+'</p>';
  h+='</form>';
  app.innerHTML=h;
}
function readForm(){
  var F=app.querySelector('.rm-form');if(!F)return;
  function v(sel,root){var e=(root||F).querySelector(sel);return e?e.value.trim():''}
  draft.goal=v('.f-goal');draft.start=v('.f-start')||draft.start;draft.end=v('.f-end')||draft.end;draft.scale=v('.f-scale');
  draft.rules=v('.f-rules').split('\n').map(function(x){return x.trim()}).filter(Boolean);
  function rows(l){return[].slice.call(F.querySelectorAll('[data-list="'+l+'"] .rm-r:not(.hd)'))}
  draft.tasks=rows('tasks').map(function(r){return{id:r.getAttribute('data-id')||uid(),name:v('.r-name',r),min:parseInt(v('.r-min',r),10)||0}});
  draft.phases=rows('phases').map(function(r){return{name:v('.r-name',r),weeks:parseInt(v('.r-weeks',r),10)||1,focus:v('.r-focus',r)}});
  draft.milestones=rows('milestones').map(function(r){return{name:v('.r-name',r),date:v('.r-date',r),done:r.getAttribute('data-done')==='1'}});
  draft.skills=rows('skills').map(function(r){return{name:v('.r-name',r),now:v('.r-now',r),target:v('.r-target',r)}});
}
function submit(){
  readForm();
  if(!draft.goal)err=t.errGoal;
  else if(!okDate(draft.start)||!okDate(draft.end)||diff(draft.start,draft.end)<1)err=t.errDate;
  else if(!draft.tasks.some(function(x){return x.name}))err=t.errTask;
  else err='';
  if(err){renderForm();var e=app.querySelector('.rm-err');if(e)e.scrollIntoView({block:'center'});return}
  var fresh=!S;
  S=clean({config:draft,log:S?S.log:{}});save();draft=null;view='dash';sel=null;render();
  window.scrollTo(0,app.offsetTop-80);
  if(!fresh)toast(t.saved);
}

/* ---- xuất / nhập ---- */
function exportFile(){
  var b=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download=(L==='vi'?'ke-hoach-':'plan-')+today()+'.json';
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
}
function importFile(file){
  if(!file)return;
  var r=new FileReader();
  r.onload=function(){
    try{var o=JSON.parse(r.result);if(!valid(o))throw 0;S=clean(o);save();view='dash';sel=null;draft=null;err='';render();toast(t.impOk)}
    catch(e){toast(t.impErr)}
  };
  r.readAsText(file);
}

function render(){
  if(view==='intro')renderIntro();else if(view==='form')renderForm();else renderDash();
}

/* ---- sự kiện ---- */
app.addEventListener('click',function(e){
  var b=e.target.closest('[data-a]');if(!b||b.tagName==='INPUT'||b.tagName==='SELECT')return;
  var a=b.getAttribute('data-a');
  if(a==='tpl'){S=clean({config:tpl(b.getAttribute('data-k')),log:{}});save();view='dash';render()}
  else if(a==='custom'){draft=blank();err='';view='form';render()}
  else if(a==='edit'){draft=JSON.parse(JSON.stringify(S.config));err='';view='form';render();window.scrollTo(0,app.offsetTop-80)}
  else if(a==='cancel'){draft=null;err='';view=S?'dash':'intro';render()}
  else if(a==='filltpl'){draft=tpl(b.getAttribute('data-k'),S?S.config.start:null);err='';renderForm()}
  else if(a==='reset'){if(window.confirm(t.resetQ)){try{localStorage.removeItem(KEY)}catch(x){}S=null;mem=null;draft=null;view='intro';render()}}
  else if(a==='add'){readForm();var l=b.getAttribute('data-l'),sc=draft.scale.split(',').map(function(x){return x.trim()}).filter(Boolean);
    if(l==='tasks')draft.tasks.push({id:uid(),name:'',min:15});
    if(l==='phases')draft.phases.push({name:'',weeks:4,focus:''});
    if(l==='milestones')draft.milestones.push({name:'',date:draft.end});
    if(l==='skills')draft.skills.push({name:'',now:sc[0]||'',target:sc[sc.length-1]||''});
    renderForm();var rs=app.querySelectorAll('[data-list="'+l+'"] .rm-r:not(.hd)');if(rs.length){var i=rs[rs.length-1].querySelector('input');if(i)i.focus()}}
  else if(a==='del'){b.closest('.rm-r').remove();readForm();renderForm()}
  else if(a==='export')exportFile();
  else if(a==='tick'){
    var d=sel||today(),id=b.getAttribute('data-id'),arr=doneOf(d),k=arr.indexOf(id);
    if(k>-1)arr.splice(k,1);else arr.push(id);
    if(arr.length)S.log[d]=arr;else delete S.log[d];
    save();renderDash();var tb=app.querySelector('[data-a="tick"][data-id="'+id+'"]');if(tb)tb.focus();
  }
  else if(a==='day'){var dd=b.getAttribute('data-d');sel=dd===today()?null:dd;renderDash();var tk=document.getElementById('rm-today');if(tk&&window.innerWidth<860)tk.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(a==='back'){sel=null;renderDash()}
  else if(a==='ms'){var m=S.config.milestones[+b.getAttribute('data-i')];if(m){m.done=!m.done;save();renderDash()}}
});
app.addEventListener('change',function(e){
  var x=e.target;
  if(x.matches('input[data-a="import"]')){importFile(x.files&&x.files[0]);x.value=''}
  else if(x.matches('select[data-a="lvl"]')){var k=S.config.skills[+x.getAttribute('data-i')];if(k){k.now=x.value;save();renderDash()}}
  else if(x.matches('.f-scale')){readForm();renderForm()}
});
app.addEventListener('input',function(e){
  var x=e.target,F=app.querySelector('.rm-form');if(!F)return;
  if(x.matches('.f-weeks')){var n=parseInt(x.value,10),s=F.querySelector('.f-start').value;if(n>0&&okDate(s))F.querySelector('.f-end').value=addD(s,n*7-1)}
  else if(x.matches('.f-end,.f-start')){var s2=F.querySelector('.f-start').value,e2=F.querySelector('.f-end').value;if(okDate(s2)&&okDate(e2)&&diff(s2,e2)>0)F.querySelector('.f-weeks').value=Math.max(1,Math.round((diff(s2,e2)+1)/7))}
  hints(F);
});
function hints(F){
  var tm=0,pw=0;
  [].forEach.call(F.querySelectorAll('.r-min'),function(i){tm+=parseInt(i.value,10)||0});
  [].forEach.call(F.querySelectorAll('.r-weeks'),function(i){pw+=Math.max(1,parseInt(i.value,10)||0)});
  var a=F.querySelector('.h-tot'),b=F.querySelector('.h-ph'),w=parseInt(F.querySelector('.f-weeks').value,10)||0;
  if(a)a.textContent=f(t.totalMin,{n:tm});
  if(b)b.textContent=f(t.phSum,{a:pw,b:w});
}
app.addEventListener('submit',function(e){e.preventDefault();submit()});

/* qua nửa đêm thì vẽ lại cho đúng ngày */
var day=today();setInterval(function(){if(today()!==day){day=today();if(view==='dash'){sel=null;renderDash()}}},60000);
document.addEventListener('visibilitychange',function(){if(!document.hidden&&today()!==day){day=today();if(view==='dash'){sel=null;renderDash()}}});

render();
})();
