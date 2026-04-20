function sendMessage(){
 let input=document.getElementById('userInput');
 let msg=input.value.trim().toLowerCase();
 if(msg==='') return;
 let chat=document.getElementById('chatBox');
 chat.innerHTML += `<div class="user-message">${msg}</div>`;
 let reply='Sorry, I do not know that yet.';
 for(let key in javaAnswers){
   if(msg.includes(key)) { reply=javaAnswers[key]; break; }
 }
 chat.innerHTML += `<div class="bot-message">${reply}</div>`;
 chat.scrollTop=chat.scrollHeight;
 input.value='';
}
