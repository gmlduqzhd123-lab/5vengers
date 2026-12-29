# 오벤저스 유니버스

[웹앱 열기](https://gmlduqzhd123-lab.github.io/5vengers/) · [웹툰 20편 보기](https://gmlduqzhd123-lab.github.io/5vengers/#/comics) · [놀이터](https://gmlduqzhd123-lab.github.io/5vengers/#/play)

오늘도 평화롭지 않은 학년실! 다섯 선생님의 하루를 여덟 컷씩 담은 웹툰입니다.

- [3화 〈경훈쌤의 역습〉](https://gmlduqzhd123-lab.github.io/5vengers/#/read/ep03?panel=1)부터 읽거나 최근에 읽던 컷부터 이어 보세요.
- [15화 결말 퀴즈](https://gmlduqzhd123-lab.github.io/5vengers/#/play/ending/ep15)는 7컷을 보고 마지막 장면을 맞히는 놀이입니다.
- [멤버 도감](https://gmlduqzhd123-lab.github.io/5vengers/#/members), 유형 검사, 명대사 월드컵과 미니게임 7종도 준비했습니다.
- [시즌 어워즈](https://gmlduqzhd123-lab.github.io/5vengers/#/awards/s01)에서 한 기기를 돌려 투표하거나 같은 네트워크에서 기기를 연결할 수 있습니다.

## 이용 안내

설치와 회원 가입 없이 브라우저에서 열 수 있습니다. 읽은 위치와 놀이 기록은 현재 브라우저에 저장됩니다. 다른 기기로 옮길 때는 ‘내 기록’에서 백업 파일을 내보내고 불러오세요. 제보 내용을 공유할 때는 받는 사람을 직접 선택합니다.

## 앱 설치와 QR

맨 윗줄의 **앱 설치**로 홈 화면에 추가하고, **QR**로 접속 주소를 크게 띄울 수 있습니다. 한 번 본 장면은 저장되어 인터넷 없이도 다시 볼 수 있습니다. 파일 이름을 바꾸면 [sw.js](sw.js)의 목록과 버전도 함께 고칩니다.

> 맨 윗줄 버튼과 하단 문구, 9화와 20화의 이름 수정은 빌드된 `assets/`와 `art/`에 직접 넣었습니다. 원본에서 다시 빌드해 올릴 때는 이 내용을 원본에도 반영해야 유지됩니다.

## 저장소 구성

시즌 1의 정적 실행 파일을 담고 있습니다. `index.html`, `assets/`, `art/`의 상대 경로를 유지해 주세요. 로컬에서는 저장소 루트에서 `python3 -m http.server 8000 --bind 127.0.0.1`을 실행하고 [로컬 사이트](http://127.0.0.1:8000/)를 엽니다.

사용한 외부 라이브러리와 글꼴의 고지는 [THIRD_PARTY.txt](THIRD_PARTY.txt)에 있습니다.
