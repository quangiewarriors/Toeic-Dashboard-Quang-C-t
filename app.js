const lessonsData = [
    { day: 1, title: "Từ vựng TOEIC - List 1 & Part 3: Conversations (Tổng quan)", tags: ["vocab", "listening"] },
    { day: 2, title: "Luyện nghe chép chính tả: Practice Set 2024 Test 1", tags: ["listening"] },
    { day: 3, title: "Từ vựng TOEIC - List 2 & Part 7: Đọc hiểu văn bản (Tổng quan)", tags: ["vocab", "reading"] },
    { day: 4, title: "Part 3: Conversations (Câu hỏi chủ đề, mục đích) & PRACTICE ZONE", tags: ["listening"] },
    { day: 5, title: "Từ vựng TOEIC - List 3 & Part 4: Talks (Tổng quan)", tags: ["vocab", "listening"] },
    { day: 6, title: "Part 7: Đọc hiểu (Single Passages) & PRACTICE ZONE", tags: ["reading"] },
    { day: 7, title: "Luyện nghe chép chính tả: Practice Set 2024 Test 2", tags: ["listening"] },
    { day: 8, title: "Từ vựng TOEIC - List 4 & Part 4: Talks (Câu hỏi chủ đề, mục đích)", tags: ["vocab", "listening"] },
    { day: 9, title: "Part 7: Đọc hiểu (Double Passages) & PRACTICE ZONE", tags: ["reading"] },
    { day: 10, title: "Từ vựng TOEIC - List 5 & Part 3: Conversations (Chi tiết)", tags: ["vocab", "listening"] },
    { day: 11, title: "Luyện nghe chép chính tả: Practice Set 2024 Test 3", tags: ["listening"] },
    { day: 12, title: "Part 7: Đọc hiểu (Triple Passages) & PRACTICE ZONE", tags: ["reading"] },
    { day: 13, title: "Từ vựng TOEIC - List 6 & Part 4: Talks (Chi tiết)", tags: ["vocab", "listening"] },
    { day: 14, title: "Part 3: Conversations (Ngụ ý câu nói, kèm hình ảnh)", tags: ["listening"] },
    { day: 15, title: "Luyện nghe chép chính tả: Practice Set 2024 Test 4", tags: ["listening"] },
    { day: 16, title: "Từ vựng TOEIC - List 7 & Part 7: Đọc hiểu (Ngụ ý câu nói, tìm thông tin)", tags: ["vocab", "reading"] },
    { day: 17, title: "Part 4: Talks (Ngụ ý câu nói, kèm hình ảnh)", tags: ["listening"] },
    { day: 18, title: "Luyện nghe chép chính tả: Practice Set 2024 Test 5", tags: ["listening"] },
    { day: 19, title: "Từ vựng TOEIC - List 8 & Part 7: Đọc hiểu (Điền câu, hình ảnh)", tags: ["vocab", "reading"] },
    { day: 20, title: "PRACTICE ZONE: Tổng ôn Part 3 & 4 (Listening Mini Test)", tags: ["listening"] },
    { day: 21, title: "PRACTICE ZONE: Tổng ôn Part 7 (Reading Mini Test)", tags: ["reading"] },
    { day: 22, title: "Từ vựng TOEIC - List 9 & Part 3: Conversations (Hành động tiếp theo)", tags: ["vocab", "listening"] },
    { day: 23, title: "Luyện nghe chép chính tả: Practice Set 2024 Test 6", tags: ["listening"] },
    { day: 24, title: "Từ vựng TOEIC - List 10 & Part 4: Talks (Hành động tiếp theo, danh tính)", tags: ["vocab", "listening"] },
    { day: 25, title: "Part 7: Đọc hiểu (Ôn tập Double & Triple Passages)", tags: ["reading"] },
    { day: 26, title: "Từ vựng TOEIC - List 11 & Luyện nghe chép chính tả Test 7", tags: ["vocab", "listening"] },
    { day: 27, title: "Từ vựng TOEIC - List 12 & Part 7: Đọc hiểu (PRACTICE ZONE)", tags: ["vocab", "reading"] },
    { day: 28, title: "Từ vựng TOEIC - List 13 & Luyện nghe chép chính tả Test 8", tags: ["vocab", "listening"] },
    { day: 29, title: "Từ vựng TOEIC - List 14 & Thi thử FULL TEST Listening", tags: ["vocab", "listening"] },
    { day: 30, title: "Từ vựng TOEIC - List 15 & Thi thử FULL TEST Reading", tags: ["vocab", "reading"] }
];

const STUDY4_LINK = "https://study4.com/courses/28/complete-toeic/learn/";

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('timeline-container');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const completedCountEl = document.getElementById('completed-count');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Load progress from localStorage
    let progress = JSON.parse(localStorage.getItem('toeicProgress')) || {};
    
    function saveProgress() {
        localStorage.setItem('toeicProgress', JSON.stringify(progress));
        updateProgressUI();
    }
    
    function updateProgressUI() {
        const completedDays = Object.values(progress).filter(val => val).length;
        const totalDays = lessonsData.length;
        const percentage = Math.round((completedDays / totalDays) * 100);
        
        progressFill.style.width = `${percentage}%`;
        progressText.innerText = `${percentage}%`;
        completedCountEl.innerText = completedDays;
    }
    
    function getTagLabel(tag) {
        if(tag === 'vocab') return 'Từ vựng';
        if(tag === 'listening') return 'Listening';
        if(tag === 'reading') return 'Reading';
        return tag;
    }

    function renderCards(filter = 'all') {
        container.innerHTML = '';
        
        lessonsData.forEach((lesson, index) => {
            const isCompleted = progress[lesson.day] || false;
            
            // Filter logic
            if (filter === 'pending' && isCompleted) return;
            if (filter === 'completed' && !isCompleted) return;
            
            const card = document.createElement('div');
            card.className = `day-card glass-panel animate-in ${isCompleted ? 'completed' : ''}`;
            card.style.animationDelay = `${(index % 10) * 0.05}s`;
            
            const tagsHtml = lesson.tags.map(tag => `<span class="tag ${tag}">${getTagLabel(tag)}</span>`).join('');
            
            card.innerHTML = `
                <div class="day-header">
                    <span class="day-badge">DAY ${lesson.day}</span>
                    <label class="checkbox-wrapper">
                        <input type="checkbox" class="complete-cb" data-day="${lesson.day}" ${isCompleted ? 'checked' : ''}>
                        <span class="checkmark"><i class="ph-bold ph-check"></i></span>
                    </label>
                </div>
                <h3 class="day-title">${lesson.title}</h3>
                <div class="day-tags">${tagsHtml}</div>
                <div class="action-row">
                    <a href="${STUDY4_LINK}" target="_blank" class="btn btn-primary">
                        <i class="ph-bold ph-play"></i> Học Ngay
                    </a>
                </div>
            `;
            
            // Handle checkbox change
            const cb = card.querySelector('.complete-cb');
            cb.addEventListener('change', (e) => {
                progress[lesson.day] = e.target.checked;
                saveProgress();
                
                if(e.target.checked) {
                    card.classList.add('completed');
                } else {
                    card.classList.remove('completed');
                }
            });
            
            container.appendChild(card);
        });
    }
    
    // Filter click handlers
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            // Re-render
            renderCards(e.target.dataset.filter);
        });
    });
    
    // Initial render
    renderCards();
    updateProgressUI();
});
