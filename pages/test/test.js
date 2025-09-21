// test.js - 中药识别测试页面
Page({
  data: {
    img: 'nitian.jpg',
    result: '',
    prediction: null,
    imagePath: null
  },
  uploadImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      sizeType: ['original', 'compressed'],
      camera: 'back',
      success: (res) => {
        this.setData({
          img: res.tempFiles[0].tempFilePath
        });
        this.predictImage(res.tempFiles[0].tempFilePath); // 调用 predictImage 方法
      },
      fail: (err) => {
        console.error('选择图片失败:', err);
        wx.showToast({
          title: '选择图片失败，请重试',
          icon: 'none'
        });
      }
    });
  },

  predictImage(filePath) {
    wx.uploadFile({
      url: 'http://127.0.0.1:5000/api/predict',
      filePath: filePath,
      name: 'file',
      success: (res) => {
        const data = JSON.parse(res.data);
        this.setData({
          result: data.result
        });
      },
      fail: (err) => {
        console.error('上传失败:', err);
        wx.showToast({
          title: '上传失败，请重试',
          icon: 'none'
        });
      }
    });
  }
});
