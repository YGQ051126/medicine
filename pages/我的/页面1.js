Page({
  data: {
    userInfo: {
      isLogin: false,
      avatarUrl: '/image/default-avatar.png',
      nickname: '点击登录',
      phone: ''
    },
    // 功能菜单列表（使用自定义图片图标）
    menuList: [
      {
        icon: '/image/query.png',    // 查询记录图标
        name: '查询记录',
        path: '/pages/query/query',
        badge: 2
      },
      {
        icon: '/image/favorite.png', // 我的收藏图标
        name: '我的收藏',
        path: '/pages/collection/collection'
      },
      {
        icon: '/image/prescription.png', // 我的药方图标
        name: '我的药方',
        path: '/pages/prescription/prescription'
      },
      {
        icon: '/image/record.png',   // 诊疗记录图标
        name: '诊疗记录',
        path: '/pages/record/record'
      },
      {
        icon: '/image/settings.png', // 设置图标
        name: '设置',
        path: '/pages/settings/settings'
      }
    ],
    version: 'v1.0.0',
    tipsPage: '/pages/tips/unavailable'
  },

  onLoad(options) {
    this.checkLoginStatus()
  },

  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo && userInfo.isLogin) {
      this.setData({ userInfo })
    }
  },

  onUserInfoTap() {
    wx.navigateTo({
      url: this.data.tipsPage
    })
  },

  onMenuTap(e) {
    wx.navigateTo({
      url: this.data.tipsPage
    })
  },

  onLogout() {
    if (!this.data.userInfo.isLogin) return
    wx.showModal({
      title: '确认退出',
      content: '退出后需要重新登录哦',
      confirmColor: '#ff4d4f',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo')
          this.setData({
            userInfo: {
              isLogin: false,
              avatarUrl: '/image/default-avatar.png',
              nickname: '点击登录',
              phone: ''
            }
          })
          wx.showToast({
            title: '已退出登录',
            icon: 'none'
          })
        }
      }
    })
  },

  onShow() {
    this.checkLoginStatus()
  },

  onPullDownRefresh() {
    this.checkLoginStatus()
    wx.stopPullDownRefresh()
  },

  onReady() {},
  onHide() {},
  onUnload() {},
  onReachBottom() {},
  onShareAppMessage() {
    return {
      title: '我的个人中心',
      path: '/pages/我的/页面1'
    }
  }
})
