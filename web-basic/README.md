# web-basic

## 코드 설명 부분

아래는 **실제 `index.html` 파일 코드**에 주석을 달아 상세히 설명한 버전입니다.

```html
<!DOCTYPE html>
<html lang="ko">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>동물소리</title>
    </head>
    <body>
        <h1>동물소리</h1>
        <input id="name" type="text" placeholder="동물 이름 입력 (예: cat, dog)">
        <button onclick="playSound()">소리 재생</button>
        <div id="sound"></div>

        <script>
            // 버튼을 클릭하면 실행되는 함수
            function playSound() {
                // ===== 1단계: 입력값 가져오기 =====
                // document = 웹 페이지 전체
                // getElementById('name') = id가 'name'인 <input> 요소 찾기
                // .value = 그 input에 사용자가 입력한 값 (예: "cat")
                const name = document.getElementById('name').value;

                // ===== 2단계: 서버에 요청 보내기 =====
                // fetch() = 서버에 HTTP 요청을 보내는 함수
                // 백틱(`)을 사용해서 ${name}을 실제 값으로 치환
                // 예: name이 "cat"이면  "http://localhost:3000/sound/cat"
                fetch(`http://localhost:3000/sound/${name}`)

                // ===== 3단계: 서버 응답을 JSON 객체로 변환 =====
                // .then() = fetch가 완료되면 (서버 응답이 오면) 실행
                // response = 서버에서 받은 원시 응답 (문자열 형태)
                // response.json() = JSON 문자열을 JavaScript 객체로 변환
                // 예: '{"sound": "야옹"}'  {sound: "야옹"}
                .then(response => response.json())

                // ===== 4단계: 변환된 데이터 사용하기 =====
                // data = 이전 then()에서 반환된 값 (JavaScript 객체)
                // 예: {sound: "야옹"}
                .then(data => {
                    // 콘솔에 데이터 출력 (F12 개발자 도구에서 확인 가능)
                    console.log(data);  // {sound: "야옹"}

                    // id가 'sound'인 <div> 요소를 찾아서
                    // 그 안에 data.sound 값을 넣기
                    // 예: data.sound = "야옹"이면 화면에 "야옹" 표시
                    document.getElementById('sound').innerHTML = data.sound;
                })
            }
        </script>
    </body>
</html>
```

아래는 **실제 `index.js` 파일 코드**에 주석을 달아 상세히 설명한 버전입니다.

```js
// [파일: index.js] Express 서버 코드
const express = require('express'); // 익스프레스 패키지 불러오기
const app = express(); // 서버 앱 객체 생성
const port = 3000; // 포트 번호 설정
const cors = require('cors'); // CORS 미들웨어 불러오기

app.use(cors()); // 모든 도메인 요청 허용

// 기본 루트 경로: 서버 동작 확인용
app.get('/', (req, res) => {
    res.send('Hello World!'); // 루트 경로 접속 시 응답
});

// 동물 이름에 따라 소리 반환
app.get('/sound/:name', (req, res) => {
    // URL의 :name 값을 가져옴 (예: /sound/cat)
    const { name } = req.params;

    if (name == 'dog') {
        res.json({ sound: '멍멍' }); // 강아지 소리
    } else if (name == 'cat') {
        res.json({ sound: '야옹' }); // 고양이 소리
    } else {
        res.json({ sound: '알 수 없음' }); // 그 외 입력
    }
});

// 서버 실행
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`); // 서버 시작 로그
});
```

## 참고
- 위 코드는 `index.js`에서 Express 서버가 실행 중이어야 정상 동작합니다.
- `http://localhost:3000/sound/cat` 같은 요청에 JSON으로 소리가 반환됩니다.
