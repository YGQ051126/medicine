// pages/tips/unavailable.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 装饰元素动画状态（控制脉冲效果）
    pulseAnim: true
  },

  /**
   * 返回上一页（个人中心）
   */
  goBack() {
    // 用wx.navigateBack返回，适配多级跳转场景
    wx.navigateBack({
      delta: 1, // 返回1级页面（若从其他页面跳转，可动态调整delta）
      fail: () => {
        // 若返回失败（如直接打开此页面），跳回个人中心
        wx.redirectTo({
          url: '/pages/新页面1/页面1'
        })
      }
    })
  },

  /**
   * 反馈建议入口（调用微信原生反馈组件）
   */
  goFeedback() {
    wx.openFeedbackSuggestion({
      success: (res) => {
        console.log('反馈窗口打开成功', res)
      },
      fail: (err) => {
        console.error('反馈窗口打开失败', err)
        wx.showToast({
          title: '反馈功能暂不可用',
          icon: 'none'
        })
      }
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    // 页面加载时触发一次动画状态切换，增强动效感知
    setTimeout(() => {
      this.setData({ pulseAnim: false })
      setTimeout(() => {
        this.setData({ pulseAnim: true })
      }, 500)
    }, 1000)
  }
})