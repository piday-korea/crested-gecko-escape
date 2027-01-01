# 크레의 대탈출 (Crested Gecko Escape)

크레스티드 게코 "크레"가 사육장을 탈출해 집, 아파트 외벽, 도시, 항구, 화물선을 지나 고향 뉴칼레도니아까지 가는 오픈월드 3D 게임이에요. Three.js(r160)로 만들었고 빌드 도구 없이 브라우저에서 바로 돌아가요.

## 실행

ES 모듈을 쓰기 때문에 파일을 더블클릭하면 안 되고, 로컬 서버로 열어야 해요.

```sh
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 조작

- WASD / 방향키: 이동, 벽에 붙으면 자동으로 벽타기
- Space: 점프, Shift: 달리기
- 마우스 드래그: 카메라

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 오픈월드 본편 (엔진, 물리, 카메라, HUD, 구역 배치). `src/assemble_ow.py`로 생성 |
| `gecko.js` | 사진을 참고해 만든 크레 모델 |
| `world.js` | 거실, 아파트 외벽, 절차 생성 도시 |
| `chapters.js` | 공용 키트, 생물(사람·고양이·비둘기·까마귀·쥐), 골목·공원·항구·선창·갑판·뉴칼레도니아 구역. `src/build_chapters.sh`로 생성 |
| `chapters-version.html` | 예전 10챕터 버전 |
| `screens/` | 스크린샷 |

## 빌드

```sh
sh src/build_chapters.sh          # src/ch_*.js -> chapters.js
python3 src/assemble_ow.py        # src/index_v2.html + *_ow.js + world_setup.js -> index.html
```
