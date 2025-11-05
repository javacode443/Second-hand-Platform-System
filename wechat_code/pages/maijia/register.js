
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     maijiazhanghao:'',
     mima:'',
     maijiaxingming:'',
    touxiang:'',
    tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,
     shouji:'',

    registerContainerClass: "",

},

async onLoad() {









},
onUnload() {
},
async onShow() {





    this.setData({
            xingbieList:  "男,女".split(',')
    })




},







async  register(){
if (this.data.maijiazhanghao == "") {
wx.showToast({
title: '请输入卖家账号',
icon: "none"
})
return;
}
if (this.data.mima == "") {
wx.showToast({
title: '请输入密码',
icon: "none"
})
return;
}
if (this.data.mima2=="") {
wx.showToast({
title: '请输入确认密码',
icon: "none"
})
return;
}
if (this.data.mima !== this.data.mima2) {
wx.showToast({
title: '密码与确认密码不一致!!',
icon: "none"
})
return;
}
if (this.data.shouji == "") {
wx.showToast({
title: '请输入手机',
icon: "none"
})
return;
}
        if (!utils.validata("shouji",this.data.shouji)) {
        wx.showToast({
            title: '请输入有效手机',
            icon: 'none'
        })
        return;
    }










    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        maijiazhanghao:this.data.maijiazhanghao,
        mima:this.data.mima,
        mima2:this.data.mima2,
        maijiaxingming:this.data.maijiaxingming,
        touxiang:this.data.touxiang.replace(regex, ""),
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        shouji:this.data.shouji,
  }
    const name="maijiazhanghao"
    const password="mima"
    const res = await register("maijia", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});