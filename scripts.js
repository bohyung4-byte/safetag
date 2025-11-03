/* ========================================
   Navigation Menu Toggle
   ======================================== */
(function() {
  'use strict';

  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!navToggle || !navMenu) return;

  function toggleMenu() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.setAttribute('aria-hidden', isExpanded);
    
    if (window.innerWidth < 1024) {
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    }
  }

  function closeMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', toggleMenu);
  
  navMenu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 1024) {
        closeMenu();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      closeMenu();
    }
  });
})();

/* ========================================
   Smooth Scroll
   ======================================== */
(function() {
  'use strict';

  const links = document.querySelectorAll('a[href^="#"]');
  const headerHeight = document.querySelector('.header')?.offsetHeight || 0;

  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#' || href === '') {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

/* ========================================
   Form Validation
   ======================================== */
(function() {
  'use strict';

  const form = document.getElementById('contact-form');

  if (!form) return;

  function showToast(message, type = 'success') {
    // 간단한 알림 (실제 구현 시 toast 라이브러리 사용 권장)
    alert(message);
  }

  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function validateForm() {
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name) {
      showToast('이름을 입력해주세요.', 'error');
      return false;
    }

    if (!email || !validateEmail(email)) {
      showToast('유효한 이메일 주소를 입력해주세요.', 'error');
      return false;
    }

    if (!message || message.length < 10) {
      showToast('메시지는 최소 10자 이상 입력해주세요.', 'error');
      return false;
    }

    return true;
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.disabled = true;
    submitButton.innerHTML = '전송 중...';

    // 문의 내용 저장
    const inquiryData = {
      name: form.querySelector('#name').value.trim(),
      email: form.querySelector('#email').value.trim(),
      message: form.querySelector('#message').value.trim(),
      date: new Date().toLocaleString('ko-KR'),
      timestamp: new Date().getTime()
    };

    // localStorage에 저장
    const savedInquiries = localStorage.getItem('safename-inquiries');
    const inquiries = savedInquiries ? JSON.parse(savedInquiries) : [];
    inquiries.push(inquiryData);
    localStorage.setItem('safename-inquiries', JSON.stringify(inquiries));

    // 실제 전송은 하지 않고 시뮬레이션
    setTimeout(() => {
      showToast('문의가 성공적으로 전송되었습니다!', 'success');
      form.reset();
      submitButton.disabled = false;
      submitButton.innerHTML = originalText;
    }, 1500);
  });
})();

/* ========================================
   Header Scroll Effect
   ======================================== */
(function() {
  'use strict';

  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;

  function handleScroll() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* ========================================
   Signup Form - 회원 가입 및 목록 표시
   ======================================== */
(function() {
  'use strict';

  const signupForm = document.getElementById('signup-form');
  const phoneInput = document.getElementById('signup-phone');

  if (!signupForm) return;

  // 휴대폰 번호 자동 가져오기 (모바일에서만 작동)
  if (phoneInput && 'contacts' in navigator && 'get' in navigator.contacts) {
    // 일부 브라우저에서 지원 (실험적 기능)
    phoneInput.addEventListener('click', async function() {
      try {
        const contacts = await navigator.contacts.select(['tel'], { multiple: false });
        if (contacts && contacts.length > 0 && contacts[0].tel && contacts[0].tel.length > 0) {
          let phoneNumber = contacts[0].tel[0].value.replace(/[^0-9]/g, '');
          if (phoneNumber.startsWith('82')) {
            phoneNumber = '0' + phoneNumber.slice(2);
          }
          if (phoneNumber.length >= 10) {
            // 자동 포맷팅 적용
            let formatted = phoneNumber.slice(0, 3) + '-' + phoneNumber.slice(3, 7) + '-' + phoneNumber.slice(7);
            this.value = formatted;
          }
        }
      } catch (error) {
        // 지원되지 않는 경우 무시
      }
    });
  }

  // 모바일에서 연락처 선택 버튼 추가 (대안)
  if (phoneInput && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    const contactButton = document.createElement('button');
    contactButton.type = 'button';
    contactButton.className = 'btn btn--secondary';
    contactButton.style.cssText = 'margin-top: 0.5rem; width: 100%; font-size: 0.875rem;';
    contactButton.innerHTML = '📱 연락처에서 선택';
    contactButton.addEventListener('click', function() {
      phoneInput.focus();
      // iOS/Android에서 연락처 앱 열기 (일부 브라우저 지원)
      if ('contacts' in navigator) {
        navigator.contacts.select(['tel']).then(contacts => {
          if (contacts && contacts.length > 0) {
            let phone = contacts[0].tel[0].value.replace(/[^0-9]/g, '');
            if (phone.startsWith('82')) phone = '0' + phone.slice(2);
            if (phone.length >= 10) {
              phoneInput.value = phone.slice(0, 3) + '-' + phone.slice(3, 7) + '-' + phone.slice(7);
            }
          }
        }).catch(() => {
          alert('연락처 접근 권한이 필요합니다.\n수동으로 입력해주세요.');
        });
      } else {
        alert('이 기능은 일부 브라우저에서만 지원됩니다.\n수동으로 입력해주세요.');
      }
    });
    phoneInput.parentElement.appendChild(contactButton);
  }

  // 메인 페이지에서는 목록을 표시하지 않습니다 (관리자 페이지에서만 확인)
  function loadMembers() { /* no-op */ }

  // 회원 추가
  function addMember(memberData) {
    const savedMembers = localStorage.getItem('safename-members');
    let members = savedMembers ? JSON.parse(savedMembers) : [];
    
    // 중복 체크 (전화번호 기준)
    const isDuplicate = members.some(m => m.phone === memberData.phone);
    if (isDuplicate) {
      alert('이미 가입된 휴대폰 번호입니다.');
      return false;
    }

    // 고유 ID 생성 (타임스탬프 + 랜덤 숫자)
    const uniqueId = Date.now().toString(36) + Math.random().toString(36).substr(2, 9);

    const newMember = {
      id: uniqueId, // 각 회원에게 고유 ID 부여
      name: memberData.name,
      phone: memberData.phone,
      company: memberData.company || '',
      date: new Date().toLocaleDateString('ko-KR'),
      timestamp: new Date().getTime() // 정렬용 타임스탬프
    };

    members.push(newMember);

    localStorage.setItem('safename-members', JSON.stringify(members));
    return true;
  }

  // 폼 제출 처리
  signupForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('signup-name').value.trim();
    const phone = document.getElementById('signup-phone').value.trim();
    const company = document.getElementById('signup-company').value.trim();

    // 유효성 검사
    if (!name || !phone) {
      alert('필수 항목을 모두 입력해주세요.');
      return;
    }

    // 전화번호 형식 검사 (하이픈 포함/미포함 모두 허용)
    const phoneRegex = /^[0-9-]+$/;
    if (!phoneRegex.test(phone) || phone.length < 10) {
      alert('유효한 휴대폰 번호를 입력해주세요. (예: 010-1234-5678 또는 01012345678)');
      return;
    }

    // 회원 추가 (이메일 제거, 전화번호는 숫자만 저장)
    const phoneClean = phone.replace(/[^0-9]/g, '');
    if (addMember({ name, phone: phoneClean, company })) {
      alert(`${name}님, 회원 가입이 완료되었습니다!`);
      signupForm.reset();
      
      // 알림: 관리자 페이지에서 확인 가능
      setTimeout(() => {
        alert('가입 정보는 관리자 페이지에서 확인할 수 있습니다.');
      }, 200);
    }
  });

  // 메인 페이지에서는 목록 삭제 UI 없음

  // 페이지 로드 시 회원 목록 불러오기
  loadMembers();
})();

/* ========================================
   Platform Image Error Handler
   ======================================== */
function handlePlatformImageError(img) {
  if (img.src.includes('nfc12.png')) {
    img.src = 'nfc12.jpg';
  } else if (img.src.includes('nfc12.jpg')) {
    img.src = 'nfc12.jpeg';
  } else {
    img.style.display = 'none';
    const placeholder = img.parentElement.querySelector('.platform__image-placeholder');
    if (placeholder) {
      placeholder.style.display = 'flex';
    }
  }
}
