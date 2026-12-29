const $=x=>document.querySelector(x), book=$('main'), pages=[...book.children], dialog=$('dialog'), reduced=matchMedia('(prefers-reduced-motion:reduce)')
const dots=$('.progress')
pages.forEach(()=>dots.append(document.createElement('i')))
let current=-1
function update(){
 const n=Math.min(pages.length-1,Math.max(0,Math.round(book.scrollTop/book.clientHeight)))
 if(current===n)return
 pages[current]?.classList.remove('active')
 dots.children[current]?.classList.remove('on')
 current=n
 pages[n].classList.add('active')
 dots.children[n].classList.add('on')
}
book.addEventListener('scroll',update,{passive:true})
update()
function jump(n){pages[n]?.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
$('#begin').onclick=()=>jump(1)
document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)){
 e.preventDefault();jump(current+(e.key.endsWith('Down')?1:-1))
 }
})
const styles=[
 ['邓紫棋、单依纯、徐佳莹',139,4,'咕噜噜的旋律里，人声是主角。<br>仅邓紫棋一人就有 59 首，另一边是 0 首。'],
 ['艾志恒 Asen、马思唯、GALI',6,46,'换到说唱，天平倒向 223_O-。<br>艾志恒 Asen 有 21 首，咕噜噜一首也没选。'],
 ['方大同、陶喆、丁世光',63,28,'两边在这里合拍。共同的 18 首中，<br>方大同 13 首、陶喆 2 首、丁世光 3 首。']
]
function choose(container,fn,initial=0){
 const buttons=[...document.querySelectorAll(container+' button')]
 buttons.forEach((b,j)=>b.onclick=()=>{buttons.forEach((el,k)=>el.setAttribute('aria-pressed',k===j));fn(j)})
 buttons[initial].click()
}
choose('.tabs',j=>{
 const [names,a,b,t]=styles[j]
 $('#artists').textContent=names
 document.querySelectorAll('.bar').forEach((el,k)=>{
 const n=k?b:a
 el.querySelector('i').style.width=n/Math.max(a,b)*100+'%'
 el.querySelector('b').textContent=n+' 首'
 })
 $('#tone').innerHTML=t
})
let flipped=false
$('#switch').onclick=$('#flip').onclick=()=>{
 flipped=!flipped
 const img=$('#flip img')
 img.src='art/'+(flipped?28403111:2156548180)+'.webp'
 img.alt=flipped?'特别的人':'喜欢方大同'
 $('#caption').textContent=flipped?'方大同 ·《特别的人》':'张子墨 ·《喜欢方大同》'
 $('#switch').textContent=flipped?'再翻一次，回到张子墨':'轻触唱片，看看你们的答案'
 $('#reveal').innerHTML=flipped?'咕噜噜选了 31 首，223_O- 选了 21 首。<br>其中 <b>13 首</b>，你们选了同一个版本，<br>比共同歌单里的任何一位歌手都多。':'咕噜噜早就把答案放进了歌单。<br>提示，就藏在张子墨的这首歌里。'
 if(!reduced.matches)img.animate([{opacity:.3,transform:'rotateY(65deg)'},{opacity:1,transform:'none'}],{duration:420})
}
const years=Array.from({length:6},(_,j)=>songs.filter(([id,t,a,x,y])=>Number((x>y?x:y).slice(0,4))===2021+j))
years.forEach((list,j)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>'+list.length+'</b><i style="height:'+list.length*1.91+'%"></i>'+(2021+j)
 $('.chart').append(b)
})
choose('.chart',j=>{
 const first=years[j].at(-1)
 $('#since').textContent=first?(2021+j)+' · '+first[1]:'2022 年，现有歌单里没有新增的重合。'
},5)
function launch(a){a.target='_blank';a.rel='noopener noreferrer'}
document.querySelectorAll('a').forEach(launch)
$('#close').onclick=()=>dialog.close()
$('#open').onclick=()=>{
 const list=$('#songs')
 if(!list.children.length) for(const [id,title,artist,x,y] of songs){
 const a=document.createElement('a'),img=new Image(),text=document.createElement('span')
 img.src='art/'+id+'.webp';img.alt='';img.loading='lazy'
 a.href='https://music.163.com/song?id='+id;launch(a)
 text.textContent=title
 for(const line of [artist,x+'　/　'+y]){
 const sub=document.createElement('small');sub.textContent=line;text.append(sub)
 }
 a.append(img,text);list.append(a)
 }
 dialog.showModal()
}
