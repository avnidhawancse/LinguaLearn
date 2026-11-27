const KEYS={users:"lingualearn_users",currentUser:"lingualearn_current_user",progress:"lingualearn_progress",feedback:"lingualearn_feedback"};
function read(key,fallback){const value=localStorage.getItem(key);return value?JSON.parse(value):fallback}
function save(key,value){localStorage.setItem(key,JSON.stringify(value))}
function user(){return read(KEYS.currentUser,null)}
function toast(message){const box=document.getElementById("toast");if(!box)return;box.textContent=message;box.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>box.classList.remove("show"),2800)}
function header(){const box=document.getElementById("headerUser");if(!box)return;const current=user();box.innerHTML=current?'<span class="small muted">Hi, '+current.name.split(" ")[0]+'</span><button class="button button-outline button-small" id="logoutButton">Log out</button>':'<a class="button button-outline button-small" href="login.html">Log in</a><a class="button button-primary button-small" href="register.html">Get started</a>';const logout=document.getElementById("logoutButton");if(logout)logout.addEventListener("click",()=>{localStorage.removeItem(KEYS.currentUser);location.href="index.html"})}
const menu=document.getElementById("menuButton");if(menu)menu.addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
header();
