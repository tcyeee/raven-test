const app = getApp();

Page({
    data: {
        CustomBar: app.globalData.CustomBar,
        step: 59,
        // 题目>=25 时候, 有8个选择, 否则有6个
        ossBaseUrl: 'https://cy-program.oss-cn-hangzhou.aliyuncs.com/minigram_raven_test/img/',
        imgUrl: 'https://cy-program.oss-cn-hangzhou.aliyuncs.com/minigram_raven_test/img/1-0.png',
        answerUser: Array(60),
        imgLoading: true,    // 图片加载动画
    },
    onLoad: function (options) {
    },

    // 步骤增加
    stepAdd(item) {
        // 添加答案
        let answerTmp = this.data.answerUser
        answerTmp[this.data.step - 1] = Number(item.currentTarget.dataset.id) + 1
        this.setData({answerUser: answerTmp})

        if (this.data.step === 60) {
            console.log("答题已经结束了!")
            this.toCalculate()
            return
        }
        const count = this.data.step < 60 ? this.data.step + 1 : 60;
        this.setData({
            step: count,
            imgLoading: true,    // 图片加载动画
            imgUrl: this.data.ossBaseUrl + count + '-0.png',
        })
    },
    stepSubtract() {
        if (this.data.step === 1) {
            console.log("已经是第一题!")
            return
        }
        const count = this.data.step === 1 ? 1 : this.data.step - 1;
        this.setData({
            step: count,
            imgUrl: this.data.ossBaseUrl + count + '-0.png',
        })
    },

    // 查看成绩
    toCalculate() {
        wx.setStorageSync('answerUser', this.data.answerUser)
        wx.redirectTo({url: '../pay/pay'})
    },

    // 图片加载完成
    loadingImg() {
        this.setData({
            imgLoading: false,    // 图片加载动画
        })
    }
});