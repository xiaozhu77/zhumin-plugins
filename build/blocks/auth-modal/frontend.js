/******/ (() => { // webpackBootstrap
/*!*******************************************!*\
  !*** ./src/blocks/auth-modal/frontend.js ***!
  \*******************************************/
document.addEventListener("DOMContentLoaded", () => {
  const openModalBtn = document.querySelectorAll(".open-modal");
  const modalEl = document.querySelector(".wp-block-udemy-plus-auth-modal");
  const modalCloseEl = document.querySelectorAll(".modal-overlay,.modal-btn-close");
  openModalBtn.forEach(el => {
    el.addEventListener("click", event => {
      event.preventDefault();
      modalEl.classList.add("modal-show");
    });
  });
  modalCloseEl.forEach(el => {
    el.addEventListener("click", event => {
      event.preventDefault();
      modalEl.classList.remove("modal-show");
    });
  });
  const tabs = document.querySelectorAll(".tabs a");
  const signinFrom = document.querySelector("#signin-tab");
  const signupFrom = document.querySelector("#signup-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", e => {
      e.preventDefault();
      tabs.forEach(currentTab => {
        currentTab.classList.remove("active-tab");
      });
      e.currentTarget.classList.add("active-tab");
      const activeTab = e.currentTarget.getAttribute("href");
      if (activeTab === "#signin-tab") {
        signinFrom.style.display = "block";
        signupFrom.style.display = "none";
      } else {
        signinFrom.style.display = "none";
        signupFrom.style.display = "block";
      }
    });
  });
  //
  //
  //
  //
  //
  //注册提交表单
  signupFrom.addEventListener("submit", async e => {
    e.preventDefault();
    const signupFieldset = signupFrom.querySelector("fieldset");
    signupFieldset.setAttribute("disabled", true);
    const signupStatus = signupFrom.querySelector("#signup-status");
    signupStatus.innerHTML = `      
      <div class='modal-status modal-status-info'>
        Please wait! We are creating your account.
      </div>`;
    const formData = {
      username: signupFrom.querySelector("#su-name").value,
      email: signupFrom.querySelector("#su-email").value,
      password: signupFrom.querySelector("#su-password").value
    };
    const response = await fetch(up_auth_rest.signup, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });
    const responseJSON = await response.json();
    if (responseJSON.status === 2) {
      signupStatus.innerHTML = `      
      <div class='modal-status modal-status-success'>
        Success! Your account has been created
       </div>`;
      location.reload();
    } else {
      signupFieldset.removeAttribute("disabled");
      signupStatus.innerHTML = `      
      <div class='modal-status modal-status-danger'>
        Uable to create account! Please try again later.
       </div>`;
    }
  });
  //
  //
  //
  //
  //登录提交表单

  signinFrom.addEventListener("submit", async e => {
    e.preventDefault();
    const signinFieldset = signinFrom.querySelector("fieldset");
    const signinStatus = signinFrom.querySelector("#signin-status");
    signinFieldset.setAttribute("disabled", true);
    signinStatus.innerHTML = `      
      <div class='modal-status modal-status-info'>
        Logging in
      </div>`;
    const formData = {
      user_login: signinFrom.querySelector("#si-email").value,
      password: signinFrom.querySelector("#si-password").value
    };
    const response = await fetch(up_auth_rest.signin, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });
    const responseJSON = await response.json();
    if (responseJSON.status === 2) {
      signinStatus.innerHTML = `      
      <div class='modal-status modal-status-success'>
        Success! You have successfully logged in
       </div>`;
      location.reload();
    } else {
      signinFieldset.removeAttribute("disabled");
      signinStatus.innerHTML = `      
      <div class='modal-status modal-status-danger'>
        Login failed, please try again
       </div>`;
    }
  });
});
/******/ })()
;
//# sourceMappingURL=frontend.js.map