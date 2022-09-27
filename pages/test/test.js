const app = getApp();

Page({
    data: {
        CustomBar: app.globalData.CustomBar,
        step: 1,
        // 题目>=25 时候, 有8个选择, 否则有6个
        ossBaseUrl: 'https://cy-program.oss-cn-hangzhou.aliyuncs.com/minigram_raven_test/img/',
        imgUrl: 'https://cy-program.oss-cn-hangzhou.aliyuncs.com/minigram_raven_test/img/1-0.png',
    },
    onLoad: function (options) {

    },

    // 步骤增加
    stepAdd() {
        const count = this.data.step < 60 ? this.data.step + 1 : 60;
        // const itemSum = count >= 25 ? 8 : 6;
        this.setData({
            step: count,
            imgUrl: this.data.ossBaseUrl + count + '-0.png',
        })
    }
});