const app = getApp()
Page({
    data: {
    },
    // 事件处理函数
    bindViewTap() {
        wx.navigateTo({
            url: '../test/test'
        })
    },
    onLoad() {
    },
})
