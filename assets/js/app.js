// ==========================================
// 0. القاموس (Translations)
// ==========================================
const translations = {
    ar: {
        app_title: "🎓 لوحة التحكم الأكاديمي",
        system_5: "نظام 5.00",
        system_4: "نظام 4.00",
        gpa_label: "المعدل التراكمي",
        current_system: "النظام الحالي:",
        total_gpa_title: "📊 حساب المعدل التراكمي الكلي",
        prev_gpa: "معدلك السابق",
        prev_hours: "الساعات المنجزة",
        add_course_title: "➕ إضافة مادة جديدة",
        hours_placeholder: "عدد الساعات",
        hour_1: "1 ساعة",
        hour_2: "2 ساعة",
        hour_3: "3 ساعات",
        hour_4: "4 ساعات",
        add_btn: "إضافة المادة",
        th_course: "المادة",
        th_hours: "الساعات",
        th_grade: "الدرجة",
        th_edit: "تعديل",
        th_delete: "حذف",
        empty_state: "لا توجد مواد مضافة حالياً",
        ph_name: "اسم المادة",
        ph_grade: "الدرجة من 100 (مثال: 95)",
        ph_prev_gpa: "مثال: 3.50",
        ph_prev_hours: "مثال: 60",
        alert_fill: "الرجاء تعبئة البيانات",
        alert_grade: "الدرجة يجب أن تكون بين 0 و 100",
        hours_suffix: "ساعات",
        follow_text: "تابعني هنا:" // <--- تمت الإضافة هنا
    },
    en: {
        app_title: "🎓 GPA Dashboard",
        system_5: "5.00 System",
        system_4: "4.00 System",
        gpa_label: "Cumulative GPA",
        current_system: "Current System:",
        total_gpa_title: "📊 Total GPA Calculation",
        prev_gpa: "Previous GPA",
        prev_hours: "Completed Hours",
        add_course_title: "➕ Add New Course",
        hours_placeholder: "Credit Hours",
        hour_1: "1 Hour",
        hour_2: "2 Hours",
        hour_3: "3 Hours",
        hour_4: "4 Hours",
        add_btn: "Add Course",
        th_course: "Course",
        th_hours: "Hours",
        th_grade: "Grade",
        th_edit: "Edit",
        th_delete: "Delete",
        empty_state: "No courses added yet",
        ph_name: "Course Name (e.g. CS101)",
        ph_grade: "Grade out of 100 (e.g. 95)",
        ph_prev_gpa: "e.g. 3.50",
        ph_prev_hours: "e.g. 60",
        alert_fill: "Please fill in all fields",
        alert_grade: "Grade must be between 0 and 100",
        hours_suffix: "Hrs",
        follow_text: "follow me here:" // <--- تمت الإضافة هنا
    }
};

// ==========================================
// 1. الكلاسات الأساسية
// ==========================================
class Course {
    constructor(name, hours, grade) {
        this.name = name;
        this.hours = hours;
        this.grade = grade;
        this.id = Date.now();
    }
}

class Store {
    static getCourses() {
        return JSON.parse(localStorage.getItem('courses')) || [];
    }
    static addCourse(course) {
        const courses = Store.getCourses();
        courses.push(course);
        localStorage.setItem('courses', JSON.stringify(courses));
    }
    static removeCourse(id) {
        const courses = Store.getCourses();
        const newCourses = courses.filter(course => course.id.toString() !== id);
        localStorage.setItem('courses', JSON.stringify(newCourses));
    }
}

class UI {
    static displayCourses() {
        const courses = Store.getCourses();
        const list = document.querySelector('#course-list');
        list.innerHTML = ''; 
        courses.forEach(course => UI.addCourseToTable(course));
        UI.updateDashboard();
        UI.checkEmptyState();
        UI.applyLanguage(localStorage.getItem('lang') || 'ar'); // تحديث النصوص عند العرض
    }

    static addCourseToTable(course) {
        const list = document.querySelector('#course-list');
        const row = document.createElement('tr');
        const info = UI.getGradeInfo(course.grade);
        const lang = localStorage.getItem('lang') || 'ar';
        const suffix = translations[lang].hours_suffix;

        row.innerHTML = `
            <td>${course.name}</td>
            <td>${course.hours} ${suffix}</td>
            <td>
                <span class="badge grade-badge" data-grade="${course.grade}" style="background-color: ${info.color};">${info.letter}</span>
                <span style="font-size: 0.8rem; color: #666;">(${course.grade})</span>
            </td>
            <td style="text-align: center;"><i class="fas fa-edit edit-btn" data-id="${course.id}" style="margin:0"></i></td>
            <td style="text-align: center;"><i class="fas fa-trash delete-btn" data-id="${course.id}"></i></td>
        `;
        list.appendChild(row);
    }

    static getGradeInfo(grade) {
        const system = document.getElementById('system-select').value; 
        if (system === '5') {
            if (grade >= 95) return { letter: 'A+', points: 5.0, color: '#2ec4b6' };
            if (grade >= 90) return { letter: 'A', points: 4.75, color: '#2ec4b6' };
            if (grade >= 85) return { letter: 'B+', points: 4.5, color: '#3f37c9' };
            if (grade >= 80) return { letter: 'B', points: 4.0, color: '#4361ee' };
            if (grade >= 75) return { letter: 'C+', points: 3.5, color: '#ff9f1c' };
            if (grade >= 70) return { letter: 'C', points: 3.0, color: '#ff9f1c' };
            if (grade >= 60) return { letter: 'D', points: 2.0, color: '#e71d36' };
            return { letter: 'F', points: 1.0, color: '#e71d36' };
        } else {
            if (grade >= 95) return { letter: 'A+', points: 4.0, color: '#2ec4b6' };
            if (grade >= 90) return { letter: 'A', points: 3.75, color: '#2ec4b6' };
            if (grade >= 85) return { letter: 'B+', points: 3.5, color: '#3f37c9' };
            if (grade >= 80) return { letter: 'B', points: 3.0, color: '#4361ee' };
            if (grade >= 75) return { letter: 'C+', points: 2.5, color: '#ff9f1c' };
            if (grade >= 70) return { letter: 'C', points: 2.0, color: '#ff9f1c' };
            if (grade >= 60) return { letter: 'D', points: 1.0, color: '#e71d36' };
            return { letter: 'F', points: 0.0, color: '#e71d36' };
        }
    }

    static updateDashboard() {
        const courses = Store.getCourses();
        const system = parseFloat(document.getElementById('system-select').value);
        const prevGpa = parseFloat(document.getElementById('prev-gpa').value) || 0;
        const prevHours = parseFloat(document.getElementById('prev-hours').value) || 0;

        document.getElementById('system-display').textContent = system.toFixed(2);

        let currentPoints = 0, currentHours = 0;
        courses.forEach(course => {
            const hours = parseFloat(course.hours);
            const info = UI.getGradeInfo(course.grade);
            currentPoints += (info.points * hours);
            currentHours += hours;
        });

        const totalPoints = (prevGpa * prevHours) + currentPoints;
        const totalHours = prevHours + currentHours;
        const gpa = totalHours > 0 ? (totalPoints / totalHours) : 0;
        
        document.getElementById('gpa-value').textContent = gpa.toFixed(2);
        document.querySelector('.progress-bar').style.width = `${(gpa / system) * 100}%`;
        
        UI.refreshTableBadges();
        localStorage.setItem('prevGpa', document.getElementById('prev-gpa').value);
        localStorage.setItem('prevHours', document.getElementById('prev-hours').value);
    }

    static refreshTableBadges() {
        document.querySelectorAll('.grade-badge').forEach(badge => {
            const grade = parseFloat(badge.getAttribute('data-grade'));
            const info = UI.getGradeInfo(grade);
            badge.textContent = info.letter;
            badge.style.backgroundColor = info.color;
        });
    }

    static checkEmptyState() {
        const list = document.querySelector('#course-list');
        const emptyState = document.querySelector('.empty-state');
        emptyState.style.display = list.children.length === 0 ? 'block' : 'none';
    }

    // ==========================================
    // منطق تغيير اللغة
    // ==========================================
    static applyLanguage(lang) {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        const t = translations[lang];

        // 1. تحديث النصوص الثابتة
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if(t[key]) el.textContent = t[key];
        });

        // 2. تحديث الـ Placeholders
        const courseNameInput = document.getElementById('course-name');
        const courseGradeInput = document.getElementById('course-grade');
        const prevGpaInput = document.getElementById('prev-gpa');
        const prevHoursInput = document.getElementById('prev-hours');

        if(courseNameInput) courseNameInput.placeholder = t.ph_name;
        if(courseGradeInput) courseGradeInput.placeholder = t.ph_grade;
        if(prevGpaInput) prevGpaInput.placeholder = t.ph_prev_gpa;
        if(prevHoursInput) prevHoursInput.placeholder = t.ph_prev_hours;
    }
}

// ==========================================
// 4. الأحداث (Events)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const savedSystem = localStorage.getItem('gradingSystem');
    if (savedSystem) document.getElementById('system-select').value = savedSystem;
    
    document.getElementById('prev-gpa').value = localStorage.getItem('prevGpa') || '';
    document.getElementById('prev-hours').value = localStorage.getItem('prevHours') || '';
    
    // استرجاع اللغة
    const savedLang = localStorage.getItem('lang') || 'ar';
    UI.applyLanguage(savedLang);

    UI.displayCourses();
});

// زر تغيير اللغة
document.getElementById('lang-toggle').addEventListener('click', () => {
    const currentLang = localStorage.getItem('lang') || 'ar';
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    
    localStorage.setItem('lang', newLang);
    UI.applyLanguage(newLang);
    UI.displayCourses(); // لإعادة رسم الجدول (كلمة "ساعة/Hour")
});

document.getElementById('system-select').addEventListener('change', (e) => {
    localStorage.setItem('gradingSystem', e.target.value);
    UI.updateDashboard();
});

document.getElementById('prev-gpa').addEventListener('input', UI.updateDashboard);
document.getElementById('prev-hours').addEventListener('input', UI.updateDashboard);

document.querySelector('#course-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = localStorage.getItem('lang') || 'ar';
    const t = translations[lang];

    const name = document.querySelector('#course-name').value;
    const hours = document.querySelector('#course-hours').value;
    const grade = parseFloat(document.querySelector('#course-grade').value);

    if (name === '' || hours === '' || isNaN(grade)) { alert(t.alert_fill); return; }
    if (grade < 0 || grade > 100) { alert(t.alert_grade); return; }

    const course = new Course(name, hours, grade);
    Store.addCourse(course);
    UI.addCourseToTable(course);
    UI.updateDashboard();
    UI.checkEmptyState();
    
    document.querySelector('#course-name').value = '';
    document.querySelector('#course-grade').value = '';
    document.querySelector('#course-hours').value = '';
});

document.querySelector('#course-list').addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        Store.removeCourse(e.target.getAttribute('data-id'));
        e.target.parentElement.parentElement.remove();
        UI.updateDashboard();
        UI.checkEmptyState();
    }
    if (e.target.classList.contains('edit-btn')) {
        const id = e.target.getAttribute('data-id');
        const courses = Store.getCourses();
        const courseToEdit = courses.find(course => course.id.toString() === id);

        if (courseToEdit) {
            document.querySelector('#course-name').value = courseToEdit.name;
            document.querySelector('#course-hours').value = courseToEdit.hours;
            document.querySelector('#course-grade').value = courseToEdit.grade;
            Store.removeCourse(id);
            e.target.parentElement.parentElement.remove();
            UI.updateDashboard();
            UI.checkEmptyState();
            document.querySelector('#course-grade').focus();
        }
    }
});

const toggleBtn = document.getElementById('theme-toggle');
const themeIcon = toggleBtn.querySelector('i');
const body = document.body;
if (localStorage.getItem('theme') === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}
toggleBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
});