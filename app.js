// دالة لتبديل النصوص بناءً على اللغة
function toggleLang() {
    const lang = document.getElementById('cvLang').value;
    
    if (lang === 'en') {
        document.body.dir = 'ltr';
        document.getElementById('lblContact').innerText = 'Contact Info';
        document.getElementById('lblSkills').innerText = 'Skills';
        document.getElementById('lblEdu').innerText = 'Education';
        document.getElementById('lblExp').innerText = 'Experience';
        document.getElementById('lblCert').innerText = 'Certificates';
        document.getElementById('lblLanguages').innerText = 'Languages';
    } else {
        document.body.dir = 'rtl';
        document.getElementById('lblContact').innerText = 'معلومات الاتصال';
        document.getElementById('lblSkills').innerText = 'المهارات';
        document.getElementById('lblEdu').innerText = 'التعليم';
        document.getElementById('lblExp').innerText = 'الخبرات العملية';
        document.getElementById('lblCert').innerText = 'الدورات والشهادات';
        document.getElementById('lblLanguages').innerText = 'اللغات';
    }
}

// دالة لقراءة الصورة وتحويلها إلى Base64
function readUrl(input) {
    return new Promise((resolve) => {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                resolve(e.target.result);
            };
            reader.readAsDataURL(input.files[0]);
        } else {
            resolve(null);
        }
    });
}

// دالة إضافة خبرة عملية جديدة
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>اسم الشركة</label>
            <input type="text" class="exp-company" placeholder="مثال: شركة التقنية">
        </div>
        <div class="form-group">
            <label>المسمى الوظيفي</label>
            <input type="text" class="exp-title" placeholder="مثال: مطور ويب">
        </div>
        <div class="form-row">
            <div class="form-group half">
                <label>من</label>
                <input type="text" class="exp-from" placeholder="مثال: 2020">
            </div>
            <div class="form-group half">
                <label>إلى</label>
                <input type="text" class="exp-to" placeholder="مثال: 2022 أو الآن">
            </div>
        </div>
        <div class="form-group">
            <label>أهم المهام والإنجازات (كل نقطة في سطر)</label>
            <textarea class="exp-tasks" rows="3" placeholder="• تطوير موقع الشركة&#10;• تحسين الأداء بنسبة 30%&#10;• العمل ضمن فريق"></textarea>
        </div>
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i> حذف</button>
    `;
    container.appendChild(newItem);
}

// دالة إضافة دورة جديدة
function addCertificate() {
    const container = document.getElementById('certificatesContainer');
    const newItem = document.createElement('div');
    newItem.className = 'certificate-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>اسم الدورة / الشهادة</label>
            <input type="text" class="cert-name" placeholder="مثال: دورة تطوير الويب">
        </div>
        <div class="form-group">
            <label>الجهة المقدمة</label>
            <input type="text" class="cert-org" placeholder="مثال: Coursera">
        </div>
        <div class="form-group">
            <label>سنة الحصول عليها</label>
            <input type="text" class="cert-year" placeholder="مثال: 2021">
        </div>
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i> حذف</button>
    `;
    container.appendChild(newItem);
}

// دالة إضافة لغة جديدة
function addLanguage() {
    const container = document.getElementById('languagesContainer');
    const newItem = document.createElement('div');
    newItem.className = 'language-item';
    newItem.innerHTML = `
        <div class="form-row">
            <div class="form-group half">
                <label>اللغة</label>
                <input type="text" class="lang-name" placeholder="مثال: الإنجليزية">
            </div>
            <div class="form-group half">
                <label>مستوى الإتقان</label>
                <select class="lang-level">
                    <option value="ممتاز">ممتاز</option>
                    <option value="جيد جداً">جيد جداً</option>
                    <option value="جيد">جيد</option>
                    <option value="متوسط">متوسط</option>
                    <option value="أساسي">أساسي</option>
                </select>
            </div>
        </div>
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i> حذف</button>
    `;
    container.appendChild(newItem);
}

// دالة إنشاء السيرة الذاتية
async function generateCV() {
    const lang = document.getElementById('cvLang').value;
    
    // قراءة القيم الأساسية
    const name = document.getElementById('fullName').value.trim();
    const job = document.getElementById('jobTitle').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const city = document.getElementById('city').value.trim();
    const linkedin = document.getElementById('linkedin').value.trim();
    
    // التعليم
    const degree = document.getElementById('degree').value.trim();
    const university = document.getElementById('university').value.trim();
    const gradYear = document.getElementById('gradYear').value.trim();
    const gpa = document.getElementById('gpa').value.trim();
    
    // المهارات
    const skills = document.getElementById('skills').value.trim();

    // التحقق من الحقول المطلوبة
    if (!name || !job || !email) {
        alert('الرجاء إدخال الاسم والمسمى الوظيفي والبريد الإلكتروني');
        return;
    }

    // قراءة الصورة
    const photoData = await readUrl(document.getElementById('photoInput'));

    // تعبئة البيانات الأساسية
    document.getElementById('cvName').innerText = name;
    document.getElementById('cvJob').innerText = job;
    document.getElementById('cvEmail').innerText = email;
    document.getElementById('cvPhone').innerText = phone;
    
    // المدينة / البلد
    if (city) {
        document.getElementById('cvCity').innerText = city;
        document.getElementById('cvCityRow').style.display = 'block';
    } else {
        document.getElementById('cvCityRow').style.display = 'none';
    }
    
    // LinkedIn
    if (linkedin) {
        document.getElementById('cvLinkedin').innerText = linkedin;
        document.getElementById('cvLinkedinRow').style.display = 'block';
    } else {
        document.getElementById('cvLinkedinRow').style.display = 'none';
    }

    // التعليم
    let eduHTML = '';
    if (university || degree) {
        eduHTML = `<strong>${degree || ''}</strong><br>`;
        eduHTML += `${university || ''}`;
        if (gradYear) {
            eduHTML += ` (${gradYear})`;
        }
    }
    document.getElementById('cvEducation').innerHTML = eduHTML;
    
    // المعدل
    if (gpa) {
        document.getElementById('cvGPA').innerText = 'المعدل: ' + gpa;
        document.getElementById('cvGPA').style.display = 'block';
    } else {
        document.getElementById('cvGPA').style.display = 'none';
    }

    // الخبرات العملية
    const expItems = document.querySelectorAll('.experience-item');
    let expHTML = '';
    expItems.forEach(item => {
        const company = item.querySelector('.exp-company').value.trim();
        const title = item.querySelector('.exp-title').value.trim();
        const from = item.querySelector('.exp-from').value.trim();
        const to = item.querySelector('.exp-to').value.trim();
        const tasks = item.querySelector('.exp-tasks').value.trim();
        
        if (company || title) {
            expHTML += `<div class="exp-block">`;
            expHTML += `<strong>${title}</strong>`;
            if (company) expHTML += ` - ${company}`;
            if (from || to) expHTML += `<br><span class="exp-date">${from} - ${to}</span>`;
            if (tasks) expHTML += `<ul class="exp-tasks-list">${tasks.split('\n').map(t => t.trim() ? '<li>' + t.replace(/^[•\-]\s*/, '') + '</li>' : '').join('')}</ul>`;
            expHTML += `</div>`;
        }
    });
    document.getElementById('cvExperience').innerHTML = expHTML || 'لا توجد خبرات';
    
    if (expHTML) {
        document.getElementById('experienceSection').style.display = 'block';
    } else {
        document.getElementById('experienceSection').style.display = 'block';
    }

    // الدورات والشهادات
    const certItems = document.querySelectorAll('.certificate-item');
    let certHTML = '';
    certItems.forEach(item => {
        const certName = item.querySelector('.cert-name').value.trim();
        const certOrg = item.querySelector('.cert-org').value.trim();
        const certYear = item.querySelector('.cert-year').value.trim();
        
        if (certName) {
            certHTML += `<div class="cert-block">`;
            certHTML += `<strong>${certName}</strong>`;
            if (certOrg) certHTML += ` - ${certOrg}`;
            if (certYear) certHTML += ` (${certYear})`;
            certHTML += `</div>`;
        }
    });
    document.getElementById('cvCertificates').innerHTML = certHTML;
    
    if (certHTML) {
        document.getElementById('certificatesSection').style.display = 'block';
    } else {
        document.getElementById('certificatesSection').style.display = 'none';
    }

    // المهارات
    const skillsList = document.getElementById('cvSkillsList');
    skillsList.innerHTML = '';
    if (skills) {
        const skillsArray = skills.split(',');
        skillsArray.forEach(skill => {
            if (skill.trim()) {
                const skillBox = document.createElement('div');
                skillBox.className = 'skill-box';
                skillBox.innerText = skill.trim();
                skillsList.appendChild(skillBox);
            }
        });
    }

    // اللغات
    const langItems = document.querySelectorAll('.language-item');
    let langHTML = '';
    let hasLanguages = false;
    langItems.forEach(item => {
        const langName = item.querySelector('.lang-name').value.trim();
        const langLevel = item.querySelector('.lang-level').value;
        
        if (langName) {
            hasLanguages = true;
            langHTML += `<div class="lang-block">${langName} - ${langLevel}</div>`;
        }
    });
    document.getElementById('cvLanguagesList').innerHTML = langHTML;
    
    if (hasLanguages) {
        document.getElementById('cvLangSection').style.display = 'block';
    } else {
        document.getElementById('cvLangSection').style.display = 'none';
    }

    // التعامل مع الصورة
    const imgElement = document.getElementById('cvPhoto');
    if (photoData) {
        imgElement.src = photoData;
        imgElement.style.display = 'block';
    } else {
        imgElement.style.display = 'none';
    }

    // اتجاه النص حسب اللغة
    if (lang === 'en') {
        document.getElementById('cvName').style.direction = 'ltr';
        document.getElementById('cvJob').style.direction = 'ltr';
        document.querySelector('.cv-right').style.direction = 'ltr';
    } else {
        document.getElementById('cvName').style.direction = 'rtl';
        document.getElementById('cvJob').style.direction = 'rtl';
        document.querySelector('.cv-right').style.direction = 'rtl';
    }

    // إخفاء نموذج الإدخال وإظهار المعاينة
    document.getElementById('inputSection').style.display = 'none';
    document.getElementById('previewSection').style.display = 'block';
    window.scrollTo(0, 0);
}

// الرجوع لتعديل البيانات
function goBack() {
    document.getElementById('inputSection').style.display = 'flex';
    document.getElementById('previewSection').style.display = 'none';
    window.scrollTo(0, 0);
}

// دالة تحميل PDF
function downloadPDF() {
    const element = document.getElementById('cv-template');
    const name = document.getElementById('fullName').value || 'CV';
    
    const opt = {
        margin: 0,
        filename: name + '_CV.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}