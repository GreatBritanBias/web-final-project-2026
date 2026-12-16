//AOS라이브러리 에 대해서 초기화 함수 설정
AOS.init(
   {duration:800,
   once:true
   }
);
const contactModal = document.querySelector("#contactModal");
function openContactModal(){
   contactModal.style.display="flex";
}
function closeContactModal(){
   contactModal.style.display="none";
}
function goContact(){
   location.href="contact.html";
}

    /*  햄버거 메뉴 JS
       - 메뉴 버튼과 .gnb 요소를 변수에 저장
       - 버튼을 클릭하면 .gnb 에 open 클래스 켜기/끄기 */
       const btnMenu=document.querySelector('.menu-btn');
       const area = document.querySelector('.gnb');
       btnMenu.addEventListener('click',function(){
        area.classList.toggle('open');
       })
    /* 다크모드 버튼 JS
       - 다크모드 버튼을 변수에 저장
       - 버튼을 클릭하면 body 에 dark-mode 클래스 켜기/끄기 */
       const Darkmode=document.querySelector('.theme-btn');
       const body = document.querySelector('body');
       Darkmode.addEventListener('click',function(){
        body.classList.toggle('dark-mode');
       })

    /*필수입력*/
    const form = document.querySelector('form')
    const email = document.querySelector('email');
    const tel = document.querySelector('tel');
    const inquiry = document.querySelector('inquery');

    const errorModal = document.getElementById('errorModal');
    const successModal=document.getElementById('successModal');
    const modalMessage = document.getElementById('modalMessage');

    
function emailCheck(email_address){     
	const email_regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/i;
	return email_regex.test(email_address);
}
form.addEventListener('submit',function(event){
   event.preventDefault();
   alert("제출되었습니다");

   if(email.value.trim()==""){
      modalMessage.innerHTML="이메일 입력해주세요";
      errorModal.style.display="flex";
      return
   }
   if (!emailCheck(email.value)){
      modalMessage.innerHTML="이메일 형식이 올바르지 않습니다";
      errorModal.style.display="flex";
      return;
   }
   if (inquiry.value.trim()===""){
      modalMessage.innerHTML="문의내용을 입력해주세요";
      errorModal.style.display="flex";
      return;
   }
   successModal.style.display="flex"

})
function closeModal(){
   errorModal.style.display="none";
}
function goHome(){
   location.href="index.html";
}
