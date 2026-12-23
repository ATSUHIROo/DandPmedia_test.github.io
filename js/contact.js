// お問い合わせフォーム送信処理（contact.html）
(function(){
  var form=document.getElementById('contactForm');
  var btn=document.getElementById('submitBtn');
  var status=document.getElementById('formStatus');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){ form.reportValidity(); return; }
    btn.disabled=true; btn.textContent='送信中…';
    status.textContent='送信しています…';
    status.style.color='#6a7383'; status.style.fontWeight='400';
    fetch(form.action,{
      method:'POST',
      body:new FormData(form),
      headers:{'Accept':'application/json'}
    }).then(function(res){
      if(res.ok){
        form.reset();
        status.textContent='✅ 送信が完了しました。担当者より折り返しご連絡いたします。';
        status.style.color='#009E73'; status.style.fontWeight='700';
        btn.textContent='送信済み';
      }else{
        return res.json().then(function(data){
          throw new Error((data.errors||[]).map(function(er){return er.message;}).join(', ')||'送信エラー');
        });
      }
    }).catch(function(err){
      status.textContent='⚠️ 送信に失敗しました。お手数ですが、お電話(043-228-3413)またはメール(diprint@chiba.email.ne.jp)にてご連絡ください。';
      status.style.color='#D55E00'; status.style.fontWeight='700';
      btn.disabled=false; btn.textContent='送信する';
    });
  });
})();
