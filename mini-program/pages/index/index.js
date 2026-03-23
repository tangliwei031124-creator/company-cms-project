const { get } = require("../../utils/request");

Page({
  data: {
    posts: [],
    loading: true
  },

  onLoad() {
    this.loadPosts();
  },

  // ===== 获取文章 =====
  loadPosts() {
    this.setData({ loading: true });

    get("/posts")
      .then(data => {

        // ===== 数据处理（面试重点）=====
        const posts = data.map(item => {
          return {
            ...item,
            date: this.formatDate(item.date),
            excerptText: this.stripHTML(item.excerpt.rendered)
          };
        });

        this.setData({
          posts,
          loading: false
        });
      })
      .catch(() => {
        this.setData({ loading: false });
        wx.showToast({
          title: "加载失败",
          icon: "none"
        });
      });
  },

  // ===== 跳转详情 =====
  goDetail(e) {
    const id = e.currentTarget.dataset.id;

    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    });
  },

  // ===== 去HTML标签 =====
  stripHTML(html) {
    return html.replace(/<[^>]+>/g, "").slice(0, 50) + "...";
  },

  // ===== 格式化时间 =====
  formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  },

  // ===== 下拉刷新（加分项）=====
  onPullDownRefresh() {
    this.loadPosts();
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});