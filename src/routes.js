import HomePage from './pages/HomePage';
import GreetingPage from './pages/GreetingPage';
import HistoryPage from './pages/HistoryPage';
import RoadPage from './pages/RoadPage';
import BusinessPage from './pages/BusinessPage';
import IntegrationPage from './pages/IntegrationPage';
import OutsourcingPage from './pages/OutsourcingPage';
import ConsultPage from './pages/ConsultPage';
import SolutionPage from './pages/SolutionPage';
import Solution2Page from './pages/Solution2Page';
import RecruitPage from './pages/RecruitPage';
import NoticePage from './pages/NoticePage';
import NoticeDetailPage from './pages/NoticeDetailPage';
import PrivacyPage from './pages/PrivacyPage';
import SitemapPage from './pages/SitemapPage';

const header = (id, highlight) => ({ id, highlight });

export const ROUTES = [
  // 홈 헤더는 HomePage 안에서 렌더링 (스크롤에 따라 색이 바뀜)
  { path: '/', Page: HomePage, title: 'SSCNS', footer: { secondContact: 'Fax.062-676-4554', newsLabel: 'NOTICE' } },
  { path: '/greeting', Page: GreetingPage, title: '성산C&S 웹사이트 - 회사소개', sheet: 'sub', header: header('topBox2', '/greeting') },
  { path: '/history', Page: HistoryPage, title: '성산C&S - 회사연혁', sheet: 'sub', header: header('topBox2') },
  { path: '/road', Page: RoadPage, title: '성산C&S - 오시는길', sheet: 'sub', header: header('topBox2', '/road') },
  { path: '/business', Page: BusinessPage, title: '성산C&S - 사업소개', sheet: 'sub', header: header('topBox2') },
  { path: '/integration', Page: IntegrationPage, title: '성산C&S - 시스템통합', sheet: 'sub', header: header('topBox3') },
  { path: '/outsourcing', Page: OutsourcingPage, title: '성산C&S - 아웃소싱', sheet: 'sub', header: header('topBox3', '/outsourcing') },
  { path: '/consult', Page: ConsultPage, title: '성산C&S - IT 컨설팅', sheet: 'sub', header: header('topBox3') },
  { path: '/solution', Page: SolutionPage, title: '성산C&S - 솔루션', sheet: 'solution', header: header('topBox4', '/solution') },
  { path: '/solution_2', Page: Solution2Page, title: 'SSCNS', sheet: 'solution', header: header('topBox4', '/solution') },
  { path: '/recruit', Page: RecruitPage, title: '성산C&S - 인재채용', sheet: 'sub', header: header('topBox2', '/recruit') },
  {
    path: '/notice',
    Page: NoticePage,
    title: '성산C&S - 공지사항',
    sheet: 'sub',
    header: header('topBox2'),
    footer: { className: 'container' },
  },
  { path: '/notice_sub', Page: NoticeDetailPage, title: '성산C&S - 공지사항 상세', sheet: 'sub', header: header('topBox2') },
  { path: '/privacy', Page: PrivacyPage, title: '성산C&S - 개인정보처리방침', sheet: 'solution', header: header('topBox4') },
  { path: '/sitemap', Page: SitemapPage, title: '성산C&S - 사이트맵', sheet: 'sub', header: { id: 'topBox2', newsLabel: 'Notice' } },
];
