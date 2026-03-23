const { get } = require("../../utils/request");

Page({
  data: {
    post: {}
  },

  onLoad(options) {
    const id = options.id;
    this.loadDetail(id);
  },

  loadDetail(id) {
    get(`/posts/${id}`)
      .then(data => {
        this.setData({
          post: data
        });
      })
      .catch(() => {
        wx.showToast({
          title: "加载失败",
          icon: "none"
        });
      });
  }
});