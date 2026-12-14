// 스크롤하면 섹션이 부드럽게 나타나는 효과
(function () {
    function showAll() {
        document.querySelectorAll('.fade-up').forEach(function (el) { el.classList.add('visible'); });
    }
    document.addEventListener('DOMContentLoaded', function () {
        var items = document.querySelectorAll('.fade-up');
        if (!('IntersectionObserver' in window)) { showAll(); return; }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        items.forEach(function (el) { observer.observe(el); });
        // 혹시 효과가 작동하지 않아도 3초 뒤에는 모든 내용이 보이도록 안전장치
        setTimeout(showAll, 3000);
    });
})();

// 데이터 불러오기: 관리자 서버(/api/data) → 미리보기 모드 저장분 → data.json → 기본 데이터(site-data.js) 순서로 시도
window.loadSiteData = async function () {
    try {
        const res = await fetch('/api/data');
        if (res.ok) return await res.json();
    } catch (e) { /* 다음 방법으로 */ }
    try {
        const saved = JSON.parse(localStorage.getItem('hebrews11_preview_data') || 'null');
        if (saved) return saved;
    } catch (e) { /* 다음 방법으로 */ }
    try {
        // 관리자 모드에서 저장한 최신 내용을 바로 보이도록 매번 새로 받아 옴
        const res = await fetch('data.json?v=' + Date.now(), { cache: 'no-store' });
        if (res.ok) return await res.json();
    } catch (e) { /* 다음 방법으로 */ }
    return window.SITE_DATA || null;
};

// 소식의 사진 목록 (예전 형식 image 1장도 지원)
window.newsImages = function (news) {
    if (Array.isArray(news.images) && news.images.length) return news.images;
    return news.image ? [news.image] : [];
};
