Page({
    data: {
        time: 0,
        grade: {},
        answerRight: [4, 5, 1, 2, 6, 3, 6, 2, 1, 3, 4, 5, 2, 6, 1, 2, 1, 3, 5, 6, 4, 3, 4, 5, 8, 2, 3, 8, 7, 4, 5, 1, 7, 6, 1, 2, 3, 4, 3, 7, 8, 6, 5, 4, 1, 2, 5, 6, 7, 6, 8, 2, 1, 5, 1, 6, 3, 2, 4, 5],
        gradeEnum: [{
            name: '天才',
            scoreStart: 55,
            scoreEnd: 60,
            desc: '恭喜! 您在本次智力测试中表现出色!\n瑞文标准智力测试在鉴别高智商人群具有一定的局限性, 您可以通过更高级别的测试来进一步鉴别自己在高智商人群中的相对水平',
        }, {
            name: '聪慧',
            scoreStart: 48,
            scoreEnd: 55,
            desc: '恭喜! 您的智力水平在全部参与测验人群属于上游水平\n瑞文标准智力测试在鉴别高智商人群具有一定的局限性, 您可以通过更高级别的测试来进一步鉴别自己在高智商人群中的相对水平',
        }, {
            name: '正常',
            scoreStart: 34,
            scoreEnd: 48,
            desc: '您的智力处于正常水平, 智力水平并不代表一个人能力高低, 也不能预估未来成就, 和天才之间的差距可以用努力去填补!',
        }, {
            name: '迟钝', scoreStart: 0, scoreEnd: 34, desc: '与其他人相比, 您的智力水平稍低, 但是智力水平并不代表一个人能力高低, 也不能预估未来成就!'
        }],
    },
    onLoad: function () {
        this.sumScore();
    },

    // 分数计算
    sumScore() {
        let answer = wx.getStorageSync('answerUser');
        let score = 0;
        const answerRight = this.data.answerRight;
        for (let i = 0; i < answerRight.length; i++) {
            if (answer[i] === answerRight[i]) {
                score++
            }
        }

        // 动态显示分数
        this.setDataLoad(score)
        // 计算智力等级
        this.sumGrade(score);

    },

    // 计算智力等级
    sumGrade(score) {
        for (const grade of this.data.gradeEnum) {
            if (score > grade.scoreStart && score <= grade.scoreEnd) {
                this.setData({grade: grade})
            }
        }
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
    },

    // back to the index
    toIndex() {
        wx.redirectTo({url: '../index/index'})
    }
});