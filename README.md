# 우리 맛집 지도 🍴

친구들끼리 맛집을 지도에 공유하는 웹앱. 각자 별점(0.5 단위)과 코멘트를 남기면
**평균 별점에 따라 마커 색이 변하고**, 카테고리(식당/카페/술집/기타)별로 아이콘이 다릅니다.
아직 아무도 별점을 안 남긴 곳은 **무채색 ☆ 마커 = "가보고 싶은 곳"** 으로 표시됩니다.

- 지도: 카카오맵 JS SDK (장소 검색 포함)
- 데이터: Supabase (무료 티어)
- 배포: Vercel (무료)
- 로그인 없음 — 첫 접속 시 닉네임만 고르면 됨 (링크 아는 사람만 사용하는 전제)

## 마커 색 기준

| 평균 별점 | 색 | 의미 |
|---|---|---|
| 4.5 ~ 5.0 | 🔴 로즈 | 인생맛집 |
| 4.0 ~ 4.4 | 🟠 오렌지 | 훌륭해요 |
| 3.5 ~ 3.9 | 🟡 앰버 | 좋아요 |
| 3.0 ~ 3.4 | 🟢 그린 | 무난해요 |
| 3.0 미만 | ⚫ 슬레이트 | 글쎄요 |
| 리뷰 없음 | ⚪ 회색 + ☆ | 가보고 싶은 곳 |

## 1회 셋업 (약 15분)

### ① 카카오 개발자 (지도 키)

1. https://developers.kakao.com → 로그인 → **내 애플리케이션 > 애플리케이션 추가**
2. 생성된 앱에서 **앱 키 > JavaScript 키** 복사
3. **앱 설정 > 플랫폼 > Web 플랫폼 등록**:
   - `http://localhost:5173`
   - `https://<프로젝트이름>.vercel.app` (배포 후 실제 주소로)
4. ⚠️ **제품 설정(카카오 서비스) > 지도 > 활성화 ON** — 빠뜨리면 지도가 조용히 빈 화면이 됩니다.

### ② Supabase (데이터 저장)

1. https://supabase.com → 새 프로젝트 (Region: **Northeast Asia (Seoul)** 권장)
2. **SQL Editor** 에서 [`supabase/schema.sql`](supabase/schema.sql) 내용 전체 실행
3. (선택) 마커 색을 미리 구경하려면 [`supabase/seed.sql`](supabase/seed.sql)도 실행
   — 지우려면 `delete from places;`
4. **Settings > API** 에서 `Project URL` 과 `anon public` 키 복사

### ③ 로컬 실행

```bash
cp .env.example .env.local   # 값 채우기 (카카오 JS 키, Supabase URL/anon 키)
npm install
npm run dev                  # http://localhost:5173
```

### ④ 친구 명단 넣기

[`src/lib/categories.ts`](src/lib/categories.ts)의 `NICKNAMES` 배열을 실제 친구 이름으로 바꾸세요.
(자유 입력도 되지만, 명단 버튼을 쓰면 오타로 리뷰가 갈라지지 않습니다.)

### ⑤ Vercel 배포

1. 이 저장소를 GitHub에 push
2. https://vercel.com → **Add New Project** → 저장소 임포트 (Framework: Vite 자동 인식)
3. **Environment Variables** 에 `.env.local`과 동일한 3개 등록
4. 배포된 주소(`https://xxx.vercel.app`)를 카카오 개발자 콘솔 Web 플랫폼에 추가
5. 친구들에게 링크 공유 🎉

> 참고: 카카오 도메인 등록에 와일드카드가 안 되므로 Vercel **프리뷰** 배포에서는 지도가 안 뜹니다.
> 프로덕션 주소나 localhost로 확인하세요.

## 개발

```bash
npm run dev     # 개발 서버
npm test        # 단위 테스트 (평점 색상, 카테고리 자동 분류)
npm run build   # 타입체크 + 프로덕션 빌드
```

## 알아두기

- **보안**: 로그인이 없으므로 URL을 아는 사람은 누구나 읽고 쓸 수 있습니다. 링크는 친구에게만.
- **Supabase 무료 티어**는 약 7일간 사용이 없으면 일시정지됩니다. 대시보드에서 Resume 하면 됨.
- 같은 가게는 두 번 등록되지 않습니다(카카오 장소 ID 기준). 이미 있으면 그 장소로 이동합니다.
