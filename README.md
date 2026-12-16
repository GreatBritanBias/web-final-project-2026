# 문항답변
## 1st 다크모드로 바뀔때 - 
다크모드란, 화면을 어둡게 함으로서 화면보다 글자등을 강조하고싶을때 누르는 기능이다. UX적으로는 가독성 및 화면강조이다.  이때에 본인은 다크모드 전환시에 왼쪽 상단에 있는, 헤더의 다크모드 속성을 누를수 있도록 하였다. 
이벤트 처리는 클릭-함수전달로 구성된다. 
```javascript
       const Darkmode=document.querySelector('.theme-btn'); 
       const body = document.querySelector('body');
       Darkmode.addEventListener('click',function(){
        body.classList.toggle('dark-mode');
       })
```
다크모드 const를 생성하고 - .theme-btn 클래스가 할당된 버튼, 그리고 body const를 생성하고 html의 body태그를 선택하게되었을때 - 
다크모드는 클릭시 addEventListener 가 '클릭'을 감지함으로서 - classList.toggle()을 통하여, body의 태그에 dark-mode클래스가 존재하지않을시 추가하고, 존재하면 삭제를 하는 과정을 거침으로서,  darkmode가 적용된, 배경색과 글자색, 그외, border 즉, 윤곽선색까지 변경하여, 어둡지만, 글자색이 밝아져서 글자를 쉽게 읽을수 있고,  다시 누르면 원래대로, 라이트화면의 색상으 돌아오도록 구현을 하였다.
## 2nd HTML+CSS 반응형영역 - 카드 리스트의 관점에서
HTML+CSS 반응형영역이란 디스플레이가 데스크탑-노트북-모바일을 오가며 바뀌는 영역을 이야기한다.
반응형 영역이란, 공학적으로 인간이 어느 디스플레이를 쓰는지를 막론하고 웹에 접근할수 있는지에 대한 핵심적인 관점이다.  이는, 가령 웹과 앱의 종류, 서비스의 형태를 막론하고 사용자의 경험을, 즉, "어떤 폰, 어떤 노트북, 어떤 데스크탑을 쓰더라도 편리하게, 가독성있고,  위치를 찾기쉽다" 라는 인상을 주기 위함으로서,  마케팅 관점으로서 중요한 것이다.
본인이 제작한 코드중, 카드리스트를 중점으로 살펴보자 - 
```css
    .card-list {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      max-width: 960px;
      margin: 0 auto;
      padding: 24px;
    }

    이 클래스는 기본 card-list 클래스이다.
    /* [태블릿] 미디어 쿼리 (중단점) 및 디자인 적용 */
    @media screen and (max-width:1439px){
      .card-list{
            display:grid;
            grid-template-columns: repeat(2,1fr);
      }
      body{
            display:flex;
            min-height:100vh;
            font-size: 16px;
      }
      main{
        flex-direction: row;
      }

    }

    /* [모바일] 미디어 쿼리 (중단점) 및 디자인 적용 */
   @media screen and (max-width:767px){
      .card-list{
            display:grid;
            grid-template-columns: 1fr;
           }
      body{
            display:flex;
            flex-direction:column;
            min-height:100vh;
            font-size: 14px;
      }
      footer{
        flex-direction: column;
      }
      .menu{
        flex-direction: column;
      }
      .menu-btn{
        display:block;
      }
      .gnb{
        display: none;
      }
      .gnb.open{
        display: block;
      }
    }
```
```html
    <section class="card-list">
      <article class="card">
        <h3>초경량무인비행장치 자격증 교육과정</h3>
        <p>드론 조종을 위한 기초단계</p>
      </article>
      <article class="card">
        <h3>강사진 소개</h3>
        <p>여러분의 꿈을 이끌어드립니다</p>
      </article>
      <article class="card">
        <h3>연구 게시판</h3>
        <p>개발하고 있는 드론에 대한 소개</p>
      </article>
      <article class="card">
        <h3>문의하기</h3>
        <p>
          질문과 건의를 받습니다</p>
          <button type="button" onclick="openContactModal()"> 
            문의하기 
          </button>
      </article>
      <div id="contactModal" class="modal"> 
        <div class="modal-content">
          <h3>페이지 이동</h3>
          <p>문의 사이트로 넘어갑니다. 계속하시겠습니까?</p>

          <button onclick="goContact()">확인</button>
          <button onclick="closeContactModal()">취소</button>
        </div>
      </div>
        </section>
```
다음과 같이 css, html이 주어져있을때.
<body>안에는 위와같은 section html 태그가 주어져있을때,
기본 클래스는 -  grid-template-columns: repeat(4, 1fr); 즉, 4열 구성으로된 화면이라 주어졌을때. 
@media-미디어쿼리 선언에 해당하며, screen-화면의 출력장치를 대상으로 함으로서, 
제약조건, 즉, 괄호 안에있는 (max-width)를 기준으로 본다.
이때에 태블릿 영역을 보았을때 -
구성된 html은 body 안에 주어져있는것으로서, css속성상 display:grid - grid  레이아웃 적용을 통해 카드배치 구조를 그리드 형태로 변경, grid-template-columns:repeat(2,1fr)-동일 너비 열 2개 생성, display:flex - body에 flexbox적용,  min-height-화면높이의 최소 vh단위로 100vh 를 확보함으로서 화면높이보다 짧아지는 현상을 방지하며,  글자 크기 역시 조정한다.

만일 모바일 영역에서 보았을때 -  제약조건이 되는 max-width가 767 이하로서 보았을때, grid-template-columns: 1fr; 즉, 행과 열 하나만 생성함으로서,  태블릿 영역에서 보았던 2열이,
모바일 영역에서는 1열로 보이게된다.

적용되는 대상이란 - body 안에 있는 section class가 html내에서 card-list로 지정된 함수, 지금 바라보고있는 html의 구역이다.





















































