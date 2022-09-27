Page({
    data: {
        time: 0,
        answerRight: [4, 5, 1, 2, 6, 3, 6, 2, 1, 3, 4, 5, 2, 6, 1, 2, 1, 3, 5, 6, 4, 3, 4, 5, 8, 2, 3, 8, 7, 4, 5, 1, 7, 6, 1, 2, 3, 4, 3, 7, 8, 6, 5, 4, 1, 2, 5, 6, 7, 6, 8, 2, 1, 5, 1, 6, 3, 2, 4, 5],
    },
    onLoad: function () {
        this.sumScore();
    },

    // 分数计算
    sumScore() {
        let answer = wx.getStorageSync('answerUser');
        let time = 0;
        const answerRight = this.data.answerRight;
        for (let i = 0; i < answerRight.length; i++) {
            if (answer[i] === answerRight[i]) {
                time++
            }
        }
        this.setDataLoad(time)
    },

    // 动态显示分数
    setDataLoad(time) {
        let that = this;
        let i = 0;
        numDH();
        function numDH() {
            if (i < 20) {
                setTimeout(function () {
                    that.setData({time: i})
                    i++
                    numDH();
                }, 20)
            } else {
                that.setData({time: time})
            }
        }
    }
});