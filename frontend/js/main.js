// ===== 导航栏滚动效果 =====
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== 淡入动画（滚动触发） =====
function revealOnScroll() {
  const elements = document.querySelectorAll(".fade-in");

  elements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 50) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===== URL参数解析（给 detail 页面用） =====
function getQueryParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

// ===== 格式化时间（加分项） =====
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString();
}

// ===== 加载文章列表（可复用） =====
function loadPosts(containerId, limit = 6) {
  fetch("http://localhost/wp-json/wp/v2/posts")
    .then(res => res.json())
    .then(data => {
      let html = "";

      data.slice(0, limit).forEach(post => {
        html += `
          <div class="col-md-4 mb-4 fade-in">
            <div class="card p-3 h-100">
              <h5>${post.title.rendered}</h5>
              <p>${post.excerpt.rendered}</p>
              <small class="text-muted">${formatDate(post.date)}</small>
              <a href="detail.html?id=${post.id}" class="btn btn-primary mt-2">阅读更多</a>
            </div>
          </div>
        `;
      });

      document.getElementById(containerId).innerHTML = html;
      revealOnScroll(); // 重新触发动画
    })
    .catch(() => {
      document.getElementById(containerId).innerHTML = "<p>加载失败</p>";
    });
}

// ===== 加载文章详情 =====
function loadPostDetail(containerId) {
  const id = getQueryParam("id");

  if (!id) return;

  fetch(`http://localhost/wp-json/wp/v2/posts/${id}`)
    .then(res => res.json())
    .then(post => {
      const html = `
        <h1>${post.title.rendered}</h1>
        <p class="text-muted">${formatDate(post.date)}</p>
        <div class="post-content mt-4">${post.content.rendered}</div>
      `;

      document.getElementById(containerId).innerHTML = html;
    })
    .catch(() => {
      document.getElementById(containerId).innerHTML = "<p>文章加载失败</p>";
    });
}