const  socket = io('http://localhost:8000');
const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.querySelector(".container");



 form.addEventListener('submit', (e) => {
  e.preventDefault();

  const message = messageInput.value;
  append(`you:${message}`,"right");
    socket.emit('send', message);         // send to server
  messageInput.value = '';  
})


 const name = prompt("enter your name to join");

const append =(message,position)=>{
  const messageNew = document.createElement('div');
  messageNew.innerText = message;
  messageNew.classList.add('message');
  messageNew.classList.add(position);
  messageContainer.append(messageNew);
}

socket.emit('new-user-joined',name
);


socket.on('user-joined',name=>{
  append(`${name} joined the  chat`,"right");
})

socket.on('receive', data => {
  append(`${data.name}: ${data.message}`, "left");
});

socket.on('left',res=>{
  append(`${res} left the chat`,"right");
})