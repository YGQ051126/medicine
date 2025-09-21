Page({  
  data: {  
    currentTab: 0 // 默认显示“全部”模块  
  },  

  switchTab: function(e) {  
    const tab = e.currentTarget.dataset.tab;  
    let index;  
    
    switch (tab) {  
      case 'all':  
        index = 0;  
        break;  
      case 'formulas':  
        index = 1;  
        break;  
      case 'popularize':  
        index = 2;  
        break;  
      case 'health':  
        index = 3;  
        break;  
      default:  
        index = 0;  
    }  

    this.setData({  
      currentTab: index  
    });  
  },  

  onChange: function(e) {  
    this.setData({  
      currentTab: e.detail.current  
    });  
  }  ,
  ToTherapy:function(){
    wx.navigateTo({
      url: '/pages/index首页/therapy/therapy',
    })
  }
});