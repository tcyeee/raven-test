Page({
    data: {
        countDown: 3,
    },
    onLoad: function (options) {
        this.countDown();
    },
    toCalculate() {
        wx.redirectTo({url: '../calculate/calculate'})
    },
    countDown() {
        let that = this;

        numDoun()

        function numDoun() {
            if (that.data.countDown > 0) {
                setTimeout(function () {
                    that.setData({countDown: that.data.countDown - 1})
                    numDoun();
                }, 1000)
            }
        }
    }
});