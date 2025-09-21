Page({
  data: {
    activeTab: 'all'
  },
  switchTab: function(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      activeTab: tab
    });
    // 在这里根据不同的tab值进行相应的操作，例如请求数据等
  }
});
