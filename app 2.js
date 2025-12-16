const $=e=>document.getElementById(e);
document.getElementById('year').textContent=new Date().getFullYear();

document.querySelectorAll('.tab').forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('tab-links').classList.toggle('hidden',b.dataset.tab!=='links');
    document.getElementById('tab-own').classList.toggle('hidden',b.dataset.tab!=='own');
  }
});
