// Efeito de digitação do cargo no hero
(function(){var el=document.getElementById('role'),w=['Desenvolvedor Full Stack','React · Node · SQL','Código limpo, produto no ar'],i=0,j=0,del=false;
function t(){var s=w[i];el.textContent=s.slice(0,j);if(!del&&j<s.length){j++;setTimeout(t,70)}else if(!del){del=true;setTimeout(t,1400)}else if(j>0){j--;setTimeout(t,35)}else{del=false;i=(i+1)%w.length;setTimeout(t,300)}}t()})();
