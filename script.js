const pass = document.querySelector('#pass')
const para = document.querySelector('#para')
pass.addEventListener('input',function(){
    if(pass.value.length==0){
        para.innerText='';
    }else if(pass.value.length<6){
        para.innerText="password must be at least 6 character";
        para.style.color="Red";
        btn.remove();
    }else{
        para.innerText="Strong password";
        para.style.color="Green";
        if(!document.querySelector('#btn')){
        const btn = document.createElement('button')
        btn.innerText="click Me !"
        btn.style.backgroundColor="blue"
        btn.style.color="white"
        btn.style.padding='1rem 3rem'
        btn.style.margin='1rem'
        btn.style.borderRadius='2rem'
        btn.style.fontSize='1.2rem'
        btn.style.fontWeight='bolder'
        btn.id='btn'
        document.body.appendChild(btn);
        para.after(btn);
        }
    }
})