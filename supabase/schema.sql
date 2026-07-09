-- 우리 맛집 지도 — Supabase 스키마
-- Supabase 대시보드 > SQL Editor 에서 이 파일 전체를 실행하세요.

create table places (
  id              uuid primary key default gen_random_uuid(),
  kakao_place_id  text not null unique,          -- 중복 등록 방지
  name            text not null,
  address         text,
  lat             double precision not null,     -- Kakao 'y'
  lng             double precision not null,     -- Kakao 'x'
  category        text not null check (category in ('restaurant','cafe','bar','etc')),
  kakao_url       text,                          -- 카카오맵 상세 페이지 링크
  added_by        text not null,                 -- 닉네임
  created_at      timestamptz not null default now()
);

create table reviews (
  id          uuid primary key default gen_random_uuid(),
  place_id    uuid not null references places(id) on delete cascade,
  nickname    text not null,
  rating      numeric(2,1) not null
              check (rating between 0.5 and 5.0 and mod((rating * 10)::int, 5) = 0), -- 0.5 단위
  comment     text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (place_id, nickname)                    -- 1인 1리뷰, upsert 기준
);

-- 리뷰 수정 시 updated_at 자동 갱신
create extension if not exists moddatetime;
create trigger reviews_updated_at before update on reviews
  for each row execute procedure moddatetime(updated_at);

-- RLS: anon 전체 허용 — 보안은 "링크 비공개"에 의존 (친구 규모에서 의도된 선택)
alter table places enable row level security;
alter table reviews enable row level security;
create policy "anon all" on places  for all to anon using (true) with check (true);
create policy "anon all" on reviews for all to anon using (true) with check (true);
