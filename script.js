// بيانات الكتب (يمكنك لاحقًا ربطها بقاعدة بيانات أو API)
const books = [
  {
    id: 1,
    title: "أحلام في زمن الانكسار",
    author: "ليلى عبد الرحمن",
    category: "fiction",
    cover: "خيال"
  },
  {
    id: 2,
    title: "رسائل إلى ذاتي",
    author: "نور الدين سالم",
    category: "selfdev",
    cover: "تنمية ذاتية"
  },
  {
    id: 3,
    title: "ليلة في قلب باريس",
    author: "سارة محمود",
    category: "romance",
    cover: "رومانسي"
  },
  {
    id: 4,
    title: "أغاني الريح",
    author: "أحمد زكي",
    category: "poetry",
    cover: "شعر"
  },
  {
    id: 5,
    title: "ظل الماضي",
    author: "محمود درويش",
    category: "novel",
    cover: "رواية"
  },
  {
    id: 6,
    title: "أجنحة الفراشة",
    author: "رنا شرف",
    category: "fiction",
    cover: "خيال"
  }
];

// عرض الكتب
function displayBooks(booksToShow) {
  const container = document.getElementById('booksContainer');
  container.innerHTML = '';

  booksToShow.forEach(book => {
    const categoryMap = {
      fiction: 'خيال',
      romance: 'رومانسي',
      poetry: 'شعر',
      novel: 'روايات',
      selfdev: 'تنمية ذاتية'
    };

    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <div class="book-cover">${book.cover}</div>
      <div class="book-info">
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">بقلم: ${book.author}</p>
        <span class="book-category">${categoryMap[book.category]}</span>
        <div class="book-actions">
          <button class="book-btn reserve-btn" onclick="reserveBook(${book.id})">حجز</button>
          <button class="book-btn contact-btn" onclick="contactAbout(${book.id})">تواصل</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// فلترة الكتب
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const category = btn.dataset.category;
    const filtered = category === 'all' ? books : books.filter(b => b.category === category);
    displayBooks(filtered);
  });
});

// وظائف الحجز والتواصل
function reserveBook(id) {
  const book = books.find(b => b.id === id);
  alert(`للحجز كلمني وتس 01277433473: "${book.title}" ! سيتم التواصل معك قريبًا 📚`);
}

function contactAbout(id) {
  const book = books.find(b => b.id === id);
  const msg = `مرحبًا، أرغب في الاستفسار عن كتاب: "${book.title}"`;
  const whatsapp = `https://wa.me/201277433473?text=${encodeURIComponent(msg)}`;
  if (confirm('هل تود التواصل عبر واتساب؟')) {
    window.open(whatsapp,'_blank');
  }
}

// عرض جميع الكتب عند التحميل
document.addEventListener('DOMContentLoaded', () => {
  displayBooks(books);
});