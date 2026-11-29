var roles = ['Full-Stack Developer', 'React Learner', 'Node.js Builder', 'Problem Solver'];
var typedEl = document.getElementById('typed');  
var roleIndex = 0;                             
var charIndex = 0;                                
var deleting = false; 

function type(){
    var word = roles[roleIndex];
    typedEl.textContent=word.slice(0,charIndex);


if(!deleting &&  charIndex < word.length){
    charIndex++;
    setTimeout(type,90);}
    else if(!deleting){
         deleting:true;
         setTimeout(type,1300)
    }   
     else if (charIndex > 0) {
    charIndex--;                                  
    setTimeout(type, 45);                         
  } else {
    deleting = false;                             
    roleIndex = (roleIndex + 1) % roles.length;   
    setTimeout(type, 300);
  }
                                                                                                                                                                                                                                                                                                                                                                  
};

type();


themebutton = document.getElementById('theme');

function applytheme(islight){
     document.body.classList.toggle('light',islight);
     themebutton.textContent = islight ? 'blue' : 'white';
}

var saved = localStorage.getItem('theme');
applytheme(saved === 'light');

themebutton.addEventListener('click',function(){
    let islight = !document.body.classList.contains('light');
    applytheme(islight);
    localStorage.setItem('theme',islight ? 'light' : 'blue');
});





