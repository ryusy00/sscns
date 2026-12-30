<<<<<<< HEAD
# 성산C&S 회사 홈페이지 (React 리팩터링)

HTML 15개와 jQuery로 만든 사이트를 React로 옮긴 프로젝트입니다. 디자인과 레이아웃은 그대로입니다.

## 실행
```bash
npm install
npm run dev      # 개발 서버
npm run build    # 배포용 빌드 (dist/)
```

## 구조
```
src/
  components/  Header, Footer, Layout, CustomCursor
  pages/       화면별 컴포넌트
  hooks/       애니메이션, 슬라이드, 시계, 홈 스크롤
  data/        메뉴, 공지 목록
  styles/      페이지에 필요한 CSS만 적용
  routes.js    주소, 제목, 헤더/푸터 설정
```

## 개선한 점
- 15개 파일에 복사돼 있던 헤더와 푸터를 컴포넌트 1개씩으로 통합
- jQuery, Bootstrap JS 제거
- 메뉴와 공지 목록을 데이터로 분리
- 기존 버그 수정: 모바일 하위 메뉴, PC 사업소개 탭 클릭, 솔루션 READ MORE 팝업, 잘못된 링크

## 남은 작업
- CSS 중복 정리 (원본을 거의 그대로 사용 중)
- 페이지 안의 반복 마크업을 컴포넌트/데이터로 분리
- 접근성 (클릭 가능한 li, 중첩된 button/link)
=======
# sscns
>>>>>>> b9b57e23c2b33d48e2c8304231e1ebcffff7c504
