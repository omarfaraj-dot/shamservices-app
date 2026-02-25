// تسجيل مستخدم جديد
function register() {
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;

  if (!email || !password) {
    alert("يرجى ملء جميع الحقول");
    return;
  }

  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  alert("تم إنشاء الحساب بنجاح");
  window.location.href = "login.html";
}

// تسجيل دخول
function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const savedEmail = localStorage.getItem("userEmail");
  const savedPassword = localStorage.getItem("userPassword");

  if (email === savedEmail && password === savedPassword) {
    localStorage.setItem("loggedIn", "true");
    alert("تم تسجيل الدخول");
    window.location.href = "index.html";
  } else {
    alert("بيانات غير صحيحة");
  }
}

// تسجيل خروج
function logout() {
  localStorage.removeItem("loggedIn");
  alert("تم تسجيل الخروج");
  window.location.href = "login.html";
}
