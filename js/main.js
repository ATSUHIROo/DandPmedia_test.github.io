// 全ページ共通：文字サイズ切り替え
document.querySelectorAll('.fsToggle').forEach(function(btn){
  btn.addEventListener('click',function(){
    var on=document.body.classList.toggle('large');
    btn.setAttribute('aria-pressed',on?'true':'false');
    btn.textContent=on?'文字サイズ 標準':'文字サイズ 大';
  });
});
