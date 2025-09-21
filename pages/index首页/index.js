// index.js
Page({
  ToRecommend:function(){
    wx.navigateTo({
      url: '/pages/index首页/recommend/recommend',
    })
  },
  ToPrescription:function(){
    wx.navigateTo({
      url: '/pages/index首页/Prescription/Prescription',
    })
  },
  ToRecognize:function(){
    wx.navigateTo({
      url: '/pages/index首页/recognize/recognize',
    })
  },
  ToHerbal:function(){
    wx.navigateTo({
      url: '/pages/index首页/recognize/herbal/herbal',
    })
  },
  ToMore:function(){
    wx.navigateTo({
      url: '/pages/index首页/More/More',
    })
  },
  ToTherapy:function(){
    wx.navigateTo({
      url: '/pages/index首页/therapy/therapy',
    })
  }
  
})
