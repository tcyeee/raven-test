Page({
    data: {
        step: 0,
    },
    onLoad: function (options) {

    },

    // 步骤增加
    stepAdd() {
        const count = this.data.step < 60 ? this.data.step + 1 : 60;
        this.setData({
            step: count
        })
    }
});