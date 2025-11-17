
let arr=['Jit IIT se best it me ','MIt se bahter ', 'racha dunga History', 'ak  din', 'solve the mistake using eduacation','motivation not success discipline is part of the success', 'ME & My family love']
//       
 let btn=document.querySelector('button')
 
 btn.addEventListener('click',()=>{
     let main=document.querySelector('main')
        let a=document.createElement('div')

        let v1=Math.floor(Math.random()*255)
        let v2=Math.floor(Math.random()*255)
        let v3=Math.floor(Math.random()*255)
        let x=Math.random()*100
        let y=Math.random()*100
        let r=Math.floor((Math.random()*360))
        a.style.height='50px'
        a.style.width='50px'
        a.style.left=x+'%'
        a.style.top=y+'%'
        a.style.position='absolute'
        a.style.rotate=r+'deg'
        a.style.backgroundColor=`rgb(${v1},${v2},${v3})`
         main.append(a)
         setTimeout(() => {
            let w=arr[Math.floor(Math.random()*arr.length)]
        let main=document.querySelector('main')
        let a=document.createElement('div')
        let h1=document.createElement('h1')
         a.style.whiteSpace='nowrap'
           main.append(a)
           h1.append(w)
          a.append(h1)
          
  
      console.log(a);         
          
        
        let v1=Math.floor(Math.random()*255)
        let v2=Math.floor(Math.random()*255)
        let v3=Math.floor(Math.random()*255)
        let x=Math.random()*100
        let y=Math.random()*100
        let r=Math.floor((Math.random()*360))
        let r1=Math.floor(Math.random()*255)
        let r2=Math.floor(Math.random()*255)
        let r3=Math.floor(Math.random()*255)
        let p=Math.random()*100
        let q=Math.random()*100
        let rr=Math.floor((Math.random()*360))
        a.style.height='50px'
        a.style.width='50px'
        a.style.left=x+'%'
        a.style.top=y+'%'
        a.style.position='absolute'
        a.style.rotate=r+'deg'
        a.style.backgroundColor=`rgb(${v1},${v2},${v3})`
        h1.style.left=p+'%'
        h1.style.top=q+'%'
        h1.style.rotate=rr+'deg'
        h1.style.color=`rgb(${r1},${r2},${r3})`
        btn.style.position='fixed'
       
         }, 600);
    })