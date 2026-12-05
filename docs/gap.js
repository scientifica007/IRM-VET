"use strict";
/* IGAM: explicitly hypothetical comparison; never an actual institutional finding. */
function igamCompare(type,input){
 const inScope=input.applicability==="yes";
 let status="unobserved";
 if(input.applicability==="no")status="not-applicable";
 else if(!inScope)status="applicability-unknown";
 else if(type.id==="reference"||input.reference!=="defined")status="reference-gap";
 else if(input.observation==="unknown"||!["matches","differs","mixed"].includes(input.observation))status="unobserved";
 else if(input.evidence!=="traceable")status="evidence-gap";
 else if(input.observation==="mixed")status="mixed";
 else if(input.observation==="matches")status="no-gap-in-example";
 else status="gap-in-example";
 const impact=status==="gap-in-example"&&input.impactEvidence==="traceable"&&["safety","essential","limited"].includes(input.impact)?input.impact:"unknown";
 let followup="not-established";
 if(status==="gap-in-example"){
  followup=input.action==="implemented"?"await-reassessment":input.action==="planned"?"planned":"open";
  if(input.action==="implemented"&&input.comparable==="yes"&&input.retestEvidence==="traceable"){
   if(input.retest==="matches")followup="corrected-in-example";
   else if(input.retest==="differs")followup="persists-in-example";
   else if(input.retest==="mixed")followup="mixed-retest";
  }
 }
 return {status,impact,followup,axis:type.axis,actualFinding:null,legalCompliance:null,objectiveAchievement:null,competencyAcquisition:null,institutionalEffectiveness:null,causalResponsibility:null,criticality:null,score:null};
}
function igamProcesses(type,r){return type.processes.map(id=>r.processes.find(p=>p.id===id)).filter(Boolean)}
if(typeof module!=="undefined")module.exports={igamCompare,igamProcesses};
const igamStatus={"not-applicable":"غير منطبق في المثال","applicability-unknown":"الانطباق غير محدد","reference-gap":"نقص المرجعية — المقارنة محجوبة","unobserved":"لا وضعية ملاحظة قابلة للمقارنة","evidence-gap":"الدليل غير كافٍ للمقارنة","mixed":"أدلة مختلطة — لا حسم","no-gap-in-example":"لا فرق ظاهر في المثال المحدد","gap-in-example":"فرق مثبت وفق فرضيات المثال فقط"};
const igamFollow={"not-established":"لا متابعة لفجوة مثبتة في المثال","open":"الفجوة الافتراضية مفتوحة","planned":"المعالجة مخططة، لا دليل على التنفيذ","await-reassessment":"التنفيذ المفترض لا يكفي؛ تنتظر إعادة تحقق قابلة للمقارنة","corrected-in-example":"المعالجة مدعومة بإعادة التحقق في المثال فقط","persists-in-example":"الفجوة تستمر في إعادة التحقق الافتراضية","mixed-retest":"نتائج إعادة التحقق مختلطة؛ لا إغلاق"};
const igamImpact={unknown:"الأثر غير مثبت",safety:"أثر متعلق بالأمن والسلامة في المثال — يستدعي استقصاء عاجلًا",essential:"أثر على سلوك أو كفاءة أساسية في المثال — يستدعي أولوية استقصاء",limited:"أثر محدود حسب الأدلة المفترضة، دون حكم نهائي على الأهمية"};
function institutionalGapView(){return gapView(null)}
function programGapView(e){return gapView(e)}
function gapView(e){const g=model.gapModel;return heading("النموذج المؤسساتي لتحليل الفجوات","IGAM — مقارنة مشروطة بين الوضعية المرجعية والوضعية الملاحظة.")+notice("محاكاة فقط. جميع الوضعيات والأدلة المدخلة افتراضية، لا تعني حالة معهد واقعي. تبقى المرجعية الفعلية محدودة؛ لا درجات أو أوزان أو إسناد مسؤولية أو حكم امتثال.")+'<div class="grid">'+card("المرجعية","تحديد معيار المقارنة والانطباق؛ نقص المرجع ليس إخفاقًا للمؤسسة.")+card("الوضعية والأدلة","مقارنة ضمن سياق واحد، مع فصل غياب الملاحظة عن الدليل المخالف.")+card("المعالجة وإعادة التحقق","إجراء منفذ لا يعني زوال الفجوة؛ نحتاج دليلًا جديدًا قابلًا للمقارنة.")+'</div><div class="controls">'+(e?'<label>الهدف الوحدوي<select id="igam-module">'+e.modules.map(m=>'<option value="'+esc(m.id)+'">'+esc(m.id+" — "+m.titleAr)+'</option>').join("")+'</select></label>':"")+'<label>نوع الفجوة<select id="igam-type">'+g.types.filter(t=>!e||t.axis!=="compliance").map(t=>'<option value="'+esc(t.id)+'">'+esc(t.title)+'</option>').join("")+'</select></label></div><div id="igam-panel"></div><p><a href="#responsibility">IPRM — الاختصاصات</a> · <a href="#program/IAA0713/alignment">PAM — المواءمة</a> · <a href="#program/IAA0713/achievement">TOAM — تحقق الأهداف</a></p>'}
function igamSelect(id,label,options){return '<label>'+esc(label)+'<select id="igam-'+id+'">'+selectOptions(options)+'</select></label>'}
function igamSource(e,m,t){
 if(!m)return '<p>المراجع القانونية والاختصاصات في التطبيق غير معتمدة نهائيًا؛ لا التزام قانوني مفعل.</p><p><a href="#legal">المرجعية القانونية</a> · <a href="#quality">حدود التغطية</a></p>';
 const dim={resources:"resources",organization:"time",implementation:"activities",alignment:"activities",assessment:"assessment",achievement:"assessment",competency:"stage",improvement:"content",reference:"content"}[t.id];
 const r=pamReference(e,m,dim||"content");
 return '<p class="goal-text">'+esc(m.objective.arabicRendering||"السلوك المنتظر غير مكتمل")+'</p>'+docLink(m.objective.source,m.objective.page)+notice(r.reason)+(t.id==="competency"?notice("لا تُستنتج كفاءة كاملة من هدف وحدوي؛ الربط التفصيلي بين الوحدات والكفاءات غير محسوم."):"")+'<p>القرائن الفعلية أعلاه لا تتغير بتغيير فرضيات المحاكاة.</p>';
}
function drawGap(e){const g=model.gapModel,t=g.types.find(t=>t.id===$("igam-type").value),m=e?.modules.find(m=>m.id===$("igam-module").value);if(!t)return;
 $("igam-panel").innerHTML=card("المرجعية الفعلية وحدودها",igamSource(e,m,t))+card(t.title+' — مثال افتراضي','<p><span class="badge">'+esc(t.axis==="compliance"?"محور الامتثال":t.axis==="reference"?"حدود المرجعية":"محور الفعالية")+'</span></p><div class="compare"><div><h4>الوضعية المرجعية المفترضة</h4><p>'+esc(t.reference)+'</p></div><div><h4>وضعية الاختلاف المفترضة</h4><p>'+esc(t.observed)+'</p></div></div><p class="muted">القالب مثال بحثي عام، وليس وصفًا للوحدة المختارة أو للمؤسسة الفعلية.</p><h4>أدلة الاستقصاء المقترحة</h4><p>'+esc(t.evidence)+'</p>')+'<article class="card achievement-form"><h3>شروط المقارنة الافتراضية</h3>'+igamSelect("applicability","انطباق معيار المقارنة في المثال",[["unknown","غير محدد"],["yes","منطبق افتراضيًا"],["no","غير منطبق"]])+igamSelect("reference","اكتمال معيار المقارنة في المثال",[["unknown","غير مكتمل أو غير محسوم"],["defined","محدد افتراضيًا"]])+igamSelect("observation","الوضعية الملاحظة",[["unknown","غير ملاحظة"],["matches","مطابقة للمعيار المفترض"],["differs","اختلاف عن المعيار المفترض"],["mixed","أدلة مختلطة"]])+igamSelect("evidence","دليل المقارنة",[["unknown","غير كافٍ أو غير متحقق"],["traceable","قابل للتتبع في المثال"]])+'<fieldset><legend>الأثر المحتمل — مستقل عن إثبات الفجوة</legend>'+igamSelect("impact","نوع الأثر المفترض",[["unknown","غير محدد"],["safety","متعلق بالأمن والسلامة"],["essential","يمس سلوكًا أو كفاءة أساسية"],["limited","محدود"]])+igamSelect("impactEvidence","دليل الأثر",[["unknown","غير كافٍ"],["traceable","قابل للتتبع في المثال"]])+'</fieldset><fieldset><legend>المعالجة وإعادة التحقق</legend>'+igamSelect("action","تنفيذ الإجراء",[["unknown","غير منجز أو غير متحقق"],["planned","مخطط"],["implemented","منفذ افتراضيًا"]])+igamSelect("comparable","نفس المعيار والسياق أو قابلية مقارنة مثبتة",[["unknown","غير متحقق"],["yes","قابل للمقارنة في المثال"]])+igamSelect("retest","نتيجة إعادة التحقق",[["unknown","غير منجزة"],["matches","الاختلاف زال"],["differs","الاختلاف مستمر"],["mixed","مختلطة"]])+igamSelect("retestEvidence","دليل إعادة التحقق",[["unknown","غير كافٍ"],["traceable","قابل للتتبع في المثال"]])+'</fieldset><div class="achievement-actions"><button type="button" id="igam-example">تحميل مثال اختلاف افتراضي</button><button type="button" id="igam-reset">مسح المحاكاة</button></div><section id="igam-result" class="result-box" role="status"></section></article>'+card("فرضيات السبب — غير مثبتة",'<p>'+esc(t.hypotheses)+'</p><p>يجب اختبار الفرضيات بالأدلة؛ لا سبب أو مسؤولية مستنتجة آليًا.</p>')+card("مسارات IPRM المقترحة",igamProcesses(t,model.responsibilityModel).map(p=>'<p><bdi>'+esc(p.id)+'</bdi> · '+esc(p.title)+'<br><span class="muted">'+esc(p.limit)+'</span></p>').join("")+'<p><a href="#responsibility">استكشف الاختصاصات دون إسناد مسؤولية</a></p>')+card("المعالجة المقترحة",'<p>'+esc(t.action)+'</p><p>لا تصنيف نهائي للفجوة إلى حرجة أو ثانوية، ولا مسافة كلية أو تعويض بين المحورين.</p>');
 const ids=["applicability","reference","observation","evidence","impact","impactEvidence","action","comparable","retest","retestEvidence"];
 const refresh=()=>{const input=Object.fromEntries(ids.map(id=>[id,$("igam-"+id).value])),r=igamCompare(t,input),box=$("igam-result");box.dataset.status=r.status;box.dataset.followup=r.followup;box.dataset.impact=r.impact;box.innerHTML='<strong>'+esc(igamStatus[r.status])+'</strong><p>'+esc(igamImpact[r.impact])+'</p><p>'+esc(igamFollow[r.followup])+'</p><p class="muted">الحكم الواقعي والامتثال وتحقق الأهداف واكتساب الكفاءات والمسؤولية والفعالية: غير محسومة.</p>'};
 $("igam-panel").onchange=refresh;
 $("igam-example").onclick=()=>{ids.forEach(id=>$("igam-"+id).value="unknown");$("igam-applicability").value="yes";$("igam-reference").value=t.id==="reference"?"unknown":"defined";$("igam-observation").value="differs";$("igam-evidence").value="traceable";refresh()};
 $("igam-reset").onclick=()=>{ids.forEach(id=>$("igam-"+id).value="unknown");refresh()};refresh();
}
function bindGap(e){$("igam-type").onchange=()=>drawGap(e);if(e)$("igam-module").onchange=()=>drawGap(e);drawGap(e)}
