const express = require('express'); // 익스프레스 패키지 불러오기
const app = express(); // 서버 앱 객체 생성
const port = 3000; // 포트 번호 설정
const cors = require('cors'); // CORS 미들웨어 불러오기

app.use(cors()); // 모든 도메인 요청 허용
app.get('/', (req, res) => {
    res.send('Hello World!'); // 루트 경로 접속 시 응답
});

app.get('/sound/:name', (req, res) => {
    const { name } = req.params;
    if (name == 'dog') {
        res.json({ sound: '멍멍' });
    } else if (name == 'cat') {
        res.json({ sound: '야옹' });
    } else {
        res.json({ sound: '알 수 없음' });
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`); // 서버 시작 로그
});
