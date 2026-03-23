// utils/request.js

const app = getApp();

// ===== 封装请求函数 =====
function request({ url, method = "GET", data = {}, header = {} }) {
  const baseUrl = app.globalData.baseUrl;

  return new Promise((resolve, reject) => {
    wx.showLoading({
      title: "加载中...",
      mask: true
    });

    wx.request({
      url: baseUrl + url,
      method: method,
      data: data,
      header: {
        "Content-Type": "application/json",
        ...header
      },

      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          wx.showToast({
            title: "请求失败",
            icon: "none"
          });
          reject(res);
        }
      },

      fail: (err) => {
        wx.showToast({
          title: "网络错误",
          icon: "none"
        });
        reject(err);
      },

      complete: () => {
        wx.hideLoading();
      }
    });
  });
}

// ===== GET =====
function get(url, data = {}) {
  return request({
    url,
    method: "GET",
    data
  });
}

// ===== POST =====
function post(url, data = {}) {
  return request({
    url,
    method: "POST",
    data
  });
}

module.exports = {
  request,
  get,
  post
};