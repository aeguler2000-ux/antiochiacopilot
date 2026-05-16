
(function(){
 const drawer=document.querySelector('[data-drawer]');
 document.querySelectorAll('[data-open-menu]').forEach(b=>b.addEventListener('click',()=>drawer&&drawer.classList.add('open')));
 document.querySelectorAll('[data-close-menu]').forEach(b=>b.addEventListener('click',()=>drawer&&drawer.classList.remove('open')));
 const year=document.querySelector('[data-year]'); if(year) year.textContent=new Date().getFullYear();
 const WA='41779979230';
 document.querySelectorAll('[data-whatsapp]').forEach(a=>{a.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Guten Tag Antiochia Event Catering, ich möchte eine Anfrage für eine Veranstaltung stellen.');});
 document.querySelectorAll('form[data-secure-form]').forEach(form=>{
   form.addEventListener('submit',function(e){
     e.preventDefault();
     const required=[...form.querySelectorAll('[required]')];
     const invalid=required.find(el=>!String(el.value||'').trim());
     const consent=form.querySelector('[name="privacyConsent"]');
     if(invalid){invalid.focus(); alert('Please complete all required fields.'); return;}
     if(consent&&!consent.checked){alert('Please accept the privacy notice before submitting.'); return;}
     alert('Prototype only: connect this form to a secure backend endpoint with Turnstile, rate limiting and server-side validation.');
   });
 });
})();
