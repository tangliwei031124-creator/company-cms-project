// app.js
App({
  globalData: {
    baseUrl: "http://localhost/wp-json/wp/v2", // WordPress接口地址
  },

  onLaunch() {
    console.log("小程序启动");

    // 可以在这里做登录 / 初始化
    this.checkNetwork();
  },

  // ===== 网络检测（加分项）=====
  checkNetwork() {
    wx.getNetworkType({
      success(res) {
        console.log("当前网络：", res.networkType);
      }
    });
  },

  // ===== 封装请求（重点！面试会问）=====
  request(url, method = "GET", data = {}) {
    const baseUrl = this.globalData.baseUrl;

    return new Promise((resolve, reject) => {
      wx.request({
        url: baseUrl + url,
        method: method,
        data: data,
        success: res => {
          if (res.statusCode === 200) {
            resolve(res.data);
          } else {
            reject(res);
          }
        },
        fail: err => {
          reject(err);
        }
      });
    });
  }
});