// يتنفذ قبل الرسم علشان الصفحة ماتومضش بلون غلط
try { const t = localStorage.getItem('cafm:theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
