const PptxGenJS = require('pptxgenjs');

// PPT 생성
const prs = new PptxGenJS();
prs.defineLayout({ name: 'LAYOUT1', width: 10, height: 7.5 });
prs.defineLayout({ name: 'LAYOUT2', width: 10, height: 7.5 });

// 색상 정의
const colors = {
  primary: '6C5CE7',    // Purple
  accent: '3B82F6',     // Blue
  textDark: '0F172A',   // Dark Slate
  textLight: '64748B',  // Medium Gray
  white: 'FFFFFF',
  bgLight: 'F5F7FB'
};

// 슬라이드 1: 타이틀
let slide = prs.addSlide();
slide.background = { color: colors.primary };

slide.addText('Developer Portfolio', {
  x: 0.5, y: 2.5, w: 9, h: 1.5,
  fontSize: 60, bold: true, color: colors.white, align: 'center'
});

slide.addText('Anonymous Board Application', {
  x: 0.5, y: 4.2, w: 9, h: 1.5,
  fontSize: 24, color: 'E6DCFF', align: 'center'
});

// 슬라이드 2: 프로젝트 개요
slide = prs.addSlide();
slide.background = { color: colors.white };

// 헤더
slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Project Overview', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

// 컨텐츠
const items2 = [
  '📌 프로젝트명: Anonymous Board (익명 게시판)',
  '🎯 목표: 사용자 인증 없이 자유로운 글쓰기가 가능한 현대적 게시판',
  '🔧 기술스택: Node.js, Express.js, Prisma ORM, SQLite',
  '🎨 프론트엔드: HTML5, CSS3, Vanilla JavaScript',
  '📦 데이터베이스: SQLite + Prisma Schema Management'
];

let yPos = 1.8;
items2.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 3: 기술 스택
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Tech Stack', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items3 = [
  '🔙 Backend: Express.js - RESTful API 구축',
  '💾 Database: SQLite + Prisma ORM - 타입 안전성',
  '🎭 Frontend: Vanilla JS - 가벼운 클라이언트',
  '📚 Documentation: Swagger 3.0 - API 자동 문서화',
  '🔄 Architecture: MVC Pattern - 깔끔한 코드 구조'
];

yPos = 1.8;
items3.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 4: 주요 기능
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Core Features', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items4 = [
  '✏️ 게시글 관리: 생성, 읽기, 수정, 삭제 (CRUD)',
  '💬 댓글 시스템: 게시글별 실시간 댓글 기능',
  '👁️ 조회수 추적: 자동 조회수 카운팅',
  '🔍 최신순 정렬: 최신 게시글 우선 표시',
  '⚡ 빠른 응답: 최적화된 API 성능'
];

yPos = 1.8;
items4.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 5: 데이터베이스 설계
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Database Design', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items5 = [
  '📋 Post 테이블: id, title, content, authorName, viewCount',
  '💬 Comment 테이블: id, content, authorName, postId, createdAt',
  '🔗 관계: Post(1) → Comment(N) - CASCADE 삭제',
  '⏰ 타임스탬프: createdAt, updatedAt 자동 관리',
  '🎯 인덱싱: postId에 인덱스로 댓글 조회 최적화'
];

yPos = 1.8;
items5.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 6: API 엔드포인트
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('API Endpoints', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items6 = [
  'GET /api/posts - 모든 게시글 목록 조회',
  'GET /api/posts/:id - 특정 게시글 상세 조회',
  'POST /api/posts - 새 게시글 생성',
  'PUT /api/posts/:id - 게시글 수정',
  'DELETE /api/posts/:id - 게시글 삭제',
  'POST /api/posts/:postId/comments - 댓글 생성'
];

yPos = 1.8;
items6.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.55,
    fontSize: 17, color: colors.textDark
  });
  yPos += 0.8;
});

// 슬라이드 7: 프론트엔드 아키텍처
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Frontend Architecture', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items7 = [
  '📱 반응형 디자인: BRIX Pricing Table 스타일 적용',
  '🎨 현대적 UI/UX: Deep Purple 색상, Rounded Cards',
  '⚙️ 상태관리: 페이지별 로컬 상태 관리',
  '🔄 실시간 업데이트: 동적 DOM 조작',
  '📊 사용자 경험: Hover 효과, 스무드 애니메이션'
];

yPos = 1.8;
items7.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 8: 보안 및 검증
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Security & Validation', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items8 = [
  '✅ 입력값 검증: 모든 API 요청 서버사이드 검증',
  '🛡️ XSS 방지: HTML 이스케이프 처리',
  '📏 길이 제한: 제목(200자), 작성자(50자), 댓글(500자)',
  '⚠️ 에러 처리: 상세한 에러 메시지 반환',
  '🔐 CORS 활성화: 크로스 오리진 요청 허용'
];

yPos = 1.8;
items8.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 9: 개선 사항 및 학습 내용
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Learning & Improvements', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items9 = [
  '🚀 성능 최적화: 조회수 증가, 페이지 로딩 최적화',
  '🎯 UX 개선: 배지 시스템, 이모지 아이콘 추가',
  '📝 코드 품질: 일관된 에러 처리, 명확한 구조',
  '🔄 API 안정성: 트랜잭션, 데이터 무결성 보장',
  '📚 문서화: Swagger API 자동 문서화 구현'
];

yPos = 1.8;
items9.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// 슬라이드 10: 결론 및 향후 계획
slide = prs.addSlide();
slide.background = { color: colors.white };

slide.addShape(prs.ShapeType.rect, {
  x: 0, y: 0, w: 10, h: 1.2,
  fill: { color: colors.primary },
  line: { color: colors.primary }
});

slide.addText('Conclusion & Future', {
  x: 0.5, y: 0.25, w: 9, h: 0.8,
  fontSize: 44, bold: true, color: colors.white
});

const items10 = [
  '✨ 완성도: 풀스택 게시판 애플리케이션 완성',
  '🎓 기술 습득: Express.js, Prisma, RESTful API 설계 경험',
  '🚀 향후 계획: 사용자 인증, 검색 기능, 카테고리 분류',
  '📈 확장성: 마이크로서비스 아키텍처로 전환 고려',
  '🌟 포트폴리오: 실무형 풀스택 개발 능력 입증'
];

yPos = 1.8;
items10.forEach(item => {
  slide.addText(item, {
    x: 0.8, y: yPos, w: 8.4, h: 0.6,
    fontSize: 18, color: colors.textDark
  });
  yPos += 0.85;
});

// PPT 저장
const fs = require('fs');
const output = prs.writeFile('./portfolio.pptx');
console.log('✅ 포트폴리오 PPT 생성 완료: ./portfolio.pptx');
