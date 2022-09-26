Page({
    data: {
        step: 0,
    },
    onLoad: function (options) {

    },

    // 步骤增加
    stepAdd() {
        this.setData({
            step: this.data.step + 1
        })
    }
});