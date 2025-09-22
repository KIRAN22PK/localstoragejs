let list=document.getElementsByClassName('click1');
let bg;
bg=localStorage.getItem('bg');
document.body.style.backgroundColor=bg;
for(let i=0;i<list.length;i++){
    list[i].onclick=function(){
        localStorage.setItem('bg',list[i].textContent);
        document.body.style.backgroundColor=list[i].textContent;
    };
}