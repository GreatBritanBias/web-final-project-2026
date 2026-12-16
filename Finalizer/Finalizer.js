//AOS라이브러리 에 대해서 초기화 함수 설정
AOS.init(
   {duration:800,
   once:true
   }
);

function emailCheck(email_address){     
	email_regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/i;
	if(!email_regex.test(email_address)){ 
		return false; 
	}else{
		return true;
	}
}
function validateEmail() {
	var emailInput = document.getElementById('email');
	var resultDiv = document.getElementById('result');

	var email = emailInput.value;

	if (emailCheck(email)) {
		resultDiv.innerHTML = '유효한 이메일 주소입니다.';
	} else {
		resultDiv.innerHTML = '유효하지 않은 이메일 주소입니다.';
	}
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
