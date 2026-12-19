const btn=document.querySelector(".mark-all-read");
const unread=document.querySelectorAll(".unread");

const notificationCount=document.querySelector(".notification-count");

btn.addEventListener("click",()=>{
    unread.forEach(notification => {
        notification.classList.remove("unread");
        notification.querySelector(".unread-indicator")?.classList.add("remove");
    });
    notificationCount.textContent="0";
});