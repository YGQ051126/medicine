// pages/index首页/Prescription/Prescription.js
Page({
  data:{
    num:1
  },
  Click1(){
    this.setData({
        num:1
    })
},
Click2(){
    this.setData({
        num:2
    })
},
Tomedicament: function() {  
  wx.navigateTo({  
      url: '/pages/index首页/Prescription/medicament/medicament', // 确保路径正确  
  });  
}
})