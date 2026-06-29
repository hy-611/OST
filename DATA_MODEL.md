# DATA_MODEL.md

Supabase 미사용.

## Storage
브라우저 LocalStorage 사용.

## Record Object

```js
{
 id,
 title,
 content,
 image,
 musicTitle,
 artist,
 musicLink,
 emotion:{
  happiness,
  excitement,
  calm,
  sadness,
  courage
 },
 createdAt
}
```

## User Object

```js
{
 nickname,
 profileImage,
 intro
}
```

## LocalStorage Keys

- ost-user
- ost-records
- ost-settings

## Screen Data Flow

Login
→ Home

Home
→ Timeline

Timeline
→ Record Detail

Record Create
→ Save(LocalStorage)
→ Home 갱신

My Page
→ User 정보 수정

Wrapped
→ records 데이터를 분석하여 통계 생성
