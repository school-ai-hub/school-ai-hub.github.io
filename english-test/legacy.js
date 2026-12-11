(() => {
 const page = location.pathname.split('/').pop();
 const hash = location.hash;
 const search = location.search;
 let target;
 if (page === 'admissions.html' && ['#feature','#recommend'].includes(hash)) target = 'prep.html' + search + hash;
 if (page === 'interview.html' || page === 'interview-practice.html') target = page + hash;
 if ((page === '' || page === 'index.html') && hash === '#interviews') target = 'interview.html';
 if (target) location.replace('../career-pathways/' + target);
})();
