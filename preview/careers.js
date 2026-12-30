'use strict';
const job=$('#job'),application=$('#application'),fields=application.elements;
$$('[data-role]').forEach(b=>b.addEventListener('click',()=>{
  fields.position.value=b.dataset.role;
  statusText(application,'');
  $('#role-name').textContent=fields.position.value;
  job.showModal();
  job.scrollTop=0;
}));
application.addEventListener('input',()=>statusText(application,''));
fields.resume.addEventListener('change',()=>{
  const file=fields.resume.files[0];
  fields.resume.setCustomValidity(!file?'Please choose your résumé.':
    !/\.(pdf|docx?)$/i.test(file.name)?'Use a PDF, DOC or DOCX file.':
    file.size>10485760?'Please choose a file smaller than 10 MB.':file.size===0?'Please choose a nonempty file.':'');
  fields.resume.reportValidity();
});
for(const k of ['linkedin','portfolio','voice_note_url']){
  fields[k].oninput=()=>fields[k].setCustomValidity('');
}
application.addEventListener('submit',async e=>{
  e.preventDefault();
  statusText(application,'');
  const data=new FormData(application);
  const row={};
  for(const [key,value] of data)if(typeof value==='string')row[key]=value.trim();
  for(const k of ['linkedin','portfolio','voice_note_url']){
    if(!row[k])continue;
    try{
      const u=new URL(row[k]);
      if(!['http:','https:'].includes(u.protocol))throw Error('protocol');
      if(k==='voice_note_url' && (!/^(?:voca\.ro|(?:[\w-]+\.)*vocaroo\.com)$/i.test(u.hostname)||u.pathname.length<2)){
        fields[k].setCustomValidity('Paste the sharing link for your Vocaroo recording.');
      }
    }catch{fields[k].setCustomValidity('Use a full URL starting with https://')}
  }
  if(!checkText(application))return;
  statusText(application,'Preview check passed. No application or résumé was sent.',true);
  $('[role="status"]',application).scrollIntoView({block:'nearest'});
});
