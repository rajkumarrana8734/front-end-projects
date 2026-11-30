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
         deleting=true;
         setTimeout(type,1300)
    }   
     else if (charIndex > 0) {
    charIndex--;                                  
    setTimeout(type, 45);                         
  } else {
    deleting = false;                             
    roleIndex = (roleIndex + 1) % roles.length;   
    setTimeout(type,300);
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


let form = document.getElementById('form');
let output = document.getElementById('msg');

form.addEventListener('submit',function(det){
  det.preventDefault();


   var name = document.getElementById('name').value.trim();    
  var email = document.getElementById('email').value.trim();
  var text = document.getElementById('text').value.trim();

  if(!name || !email || !text){
     output.textContent="please fill in all fields"
     output.className="err";
     return;
  }

  var validemail =  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if(!validemail.test(email)){
      msg.textContent = 'Enter a valid email address.';
    msg.className = 'err';
    return;
  }

   msg.textContent = 'Thanks ' + name + ', your message is ready to send.';
  msg.className = 'ok';                          
  form.reset();  

});

var filterButtons = document.querySelectorAll('.filters button');  
var cards = document.querySelectorAll('.card');                    

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {     
    filterButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');   
    });
    btn.setAttribute('aria-pressed', 'true');     
    var type = btn.dataset.f;                     
    cards.forEach(function (card) {
  
      card.hidden = !(type === 'all' || card.dataset.c === type);
    });
  });
});





