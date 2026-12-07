// // // Troca a foto pelo arquivo escolhido
// document.getElementById('file').onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){document.getElementById('avatar').src=r.result};r.readAsDataURL(f)};
