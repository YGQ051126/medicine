// search.js - 搜索页面
Page({
  data: {
    query: '',          // 输入框内容
    chatHistory: [],    // 聊天历史记录
    isLoading: false,   // 是否正在加载
    scrollTop: 0        // 滚动条位置
  },

  onLoad() {
    // 初始化聊天历史，添加系统消息
    const systemMessage = {
      role: 'system',
      content: '你是一名资深的中草药医生，拥有丰富的中草药知识和临床经验。请以专业、准确的方式回答用户关于中草药的问题，包括但不限于草药的性味归经、功效主治、用法用量、配伍禁忌等方面。回答时请保持专业性和权威性。',
      time: this.getCurrentTime()
    };
    
    this.setData({
      chatHistory: [systemMessage]
    });
  },

  // 获取当前时间
  getCurrentTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  // 监听输入事件
  onInput(event) {
    this.setData({
      query: event.detail.value
    });
  },

  // 发送消息事件
  onSend() {
    const query = this.data.query.trim();
    if (!query) {
      wx.showToast({
        title: '请输入消息内容',
        icon: 'none'
      });
      return;
    }

    // 添加用户消息到聊天历史
    const userMessage = {
      role: 'user',
      content: query,
      time: this.getCurrentTime()
    };

    const newChatHistory = [...this.data.chatHistory, userMessage];
    
    // 更新数据
    this.setData({
      chatHistory: newChatHistory,
      query: '',
      isLoading: true,
      scrollTop: 999999 // 滚动到底部
    });

    // 调用AI模型API
    this.callAIModel(newChatHistory);
  },

  // 调用AI模型API
  callAIModel(chatHistory) {
    const apiKey = 'sk-66571c669aec4e7e914727c8abb3aebb';
    const modelName = 'qwen-max';
    const baseUrl = 'https://dashscope.aliyuncs.com/compatible-mode/v1';
    
    // 构造消息数组，只包含user和system消息
    const messages = chatHistory
      .filter(item => item.role === 'user' || item.role === 'system')
      .map(item => ({
        role: item.role,
        content: item.content
      }));

    wx.request({
      url: `${baseUrl}/chat/completions`,
      method: 'POST',
      header: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      data: {
        model: modelName,
        messages: messages,
        stream: false
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.choices && res.data.choices.length > 0) {
          const aiContent = res.data.choices[0].message.content;
          
          // 添加AI消息到聊天历史
          const aiMessage = {
            role: 'assistant',
            content: aiContent,
            time: this.getCurrentTime()
          };

          this.setData({
            chatHistory: [...this.data.chatHistory, aiMessage],
            isLoading: false,
            scrollTop: 999999 // 滚动到底部
          });
        } else {
          // 添加错误消息到聊天历史
          const errorMessage = {
            role: 'assistant',
            content: 'AI模型返回结果异常',
            time: this.getCurrentTime()
          };

          this.setData({
            chatHistory: [...this.data.chatHistory, errorMessage],
            isLoading: false,
            scrollTop: 999999 // 滚动到底部
          });
          
          wx.showToast({
            title: 'AI模型返回结果异常',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        console.error('调用AI模型失败:', err);
        
        // 添加错误消息到聊天历史
        const failMessage = {
          role: 'assistant',
          content: '调用AI模型失败，请稍后重试',
          time: this.getCurrentTime()
        };

        this.setData({
          chatHistory: [...this.data.chatHistory, failMessage],
          isLoading: false,
          scrollTop: 999999 // 滚动到底部
        });
        
        wx.showToast({
          title: '调用AI模型失败',
          icon: 'none'
        });
      }
    });
  }
});