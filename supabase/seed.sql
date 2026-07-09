-- (선택) 개발용 시드 데이터 — 마커 색 티어 5종 + 위시리스트 확인용
-- schema.sql 실행 후 SQL Editor에서 실행하세요. 실사용 전 지워도 됩니다: delete from places;

with p as (
  insert into places (kakao_place_id, name, address, lat, lng, category, kakao_url, added_by) values
    ('seed-1', '을지로 골목식당',   '서울 중구 을지로 12',    37.5662, 126.9910, 'restaurant', null, '친구1'),
    ('seed-2', '성수 커피집',       '서울 성동구 성수동 34',  37.5445, 127.0559, 'cafe',       null, '친구2'),
    ('seed-3', '망원 포차',         '서울 마포구 망원동 56',  37.5556, 126.9019, 'bar',        null, '친구3'),
    ('seed-4', '종로 노포',         '서울 종로구 종로 78',    37.5704, 126.9921, 'restaurant', null, '친구1'),
    ('seed-5', '한강 편의점 라면',  '서울 영등포구 여의도동', 37.5284, 126.9327, 'etc',        null, '친구2'),
    ('seed-6', '아직 못 가본 빵집', '서울 용산구 한남동 90',  37.5340, 127.0026, 'cafe',       null, '친구3')
  returning id, kakao_place_id
)
insert into reviews (place_id, nickname, rating, comment)
select p.id, r.nickname, r.rating, r.comment
from p
join (values
  -- seed-1: 평균 4.75 → 로즈(인생맛집)
  ('seed-1', '친구1', 5.0, '인생 김치찌개. 무조건 재방문'),
  ('seed-1', '친구2', 4.5, '줄 설 가치 있음'),
  -- seed-2: 평균 4.0 → 오렌지
  ('seed-2', '친구2', 4.0, '원두 좋다. 자리 좁음'),
  -- seed-3: 평균 3.5 → 앰버
  ('seed-3', '친구1', 3.0, '안주가 좀 아쉬움'),
  ('seed-3', '친구3', 4.0, '분위기 최고'),
  -- seed-4: 평균 3.0 → 그린
  ('seed-4', '친구3', 3.0, '가성비는 인정'),
  -- seed-5: 평균 2.0 → 슬레이트
  ('seed-5', '친구2', 2.0, '그냥 라면이다')
  -- seed-6: 리뷰 없음 → 무채색(가보고 싶은 곳)
) as r(kakao_place_id, nickname, rating, comment)
  on r.kakao_place_id = p.kakao_place_id;
