// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
levelOption,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

shangpinmingcheng:"",
shangpintupian:"",
shangpinleixingList:"${column.customize}".split(','),
shangpinleixingIndex:null,
xinjiuchengduList:"全新,九成新,八成新,七成新,六成以下".split(','),
xinjiuchengduIndex:null,
guige:"",
pinpai:"",
storeupnum: '0',
price: '0',
maijiazhanghao:"",
maijiaxingming:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options?.id) {
this.setData({
editStatus: true
})


}
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
if(res.data.code==0){
getApp().globalData.userInfo=res?.data
userid = res?.data.id
this.setData({
userid
})

}

let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
refid:id,
baseURL
})
//人脸识别
const shangpinleixingres = await option('shangpinleixing/shangpinleixing')
shangpinleixingres.data.unshift('请选择商品类型')
this.setData({
shangpinleixingList: shangpinleixingres.data
})
this.setData({
xinjiuchengduList:  "全新,九成新,八成新,七成新,六成以下".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){

if(o=='shangpinmingcheng'){
                refobjempty["shangpinmingcheng"]=obj[o]
ro.shangpinmingcheng = true;
continue;
}else{
}


if(o=='shangpintupian'){
    refobjempty['shangpintupianPath']=baseURL+ obj[o].split(",")[0]
ro.shangpintupian = true;
continue;
}else{
}


if(o=='shangpinleixing'){
                refobjempty["shangpinleixing"]=obj[o]
ro.shangpinleixing = true;
continue;
}else{
}


if(o=='xinjiuchengdu'){
                refobjempty["xinjiuchengdu"]=obj[o]
ro.xinjiuchengdu = true;
continue;
}else{
}


if(o=='guige'){
                refobjempty["guige"]=obj[o]
ro.guige = true;
continue;
}else{
}


if(o=='pinpai'){
                refobjempty["pinpai"]=obj[o]
ro.pinpai = true;
continue;
}else{
}


if(o=='shangpinxiangqing'){
                refobjempty["shangpinxiangqing"]=obj[o]
ro.shangpinxiangqing = true;
continue;
}else{
}


if(o=='storeupnum'){
                refobjempty["storeupnum"]=obj[o]
ro.storeupnum = true;
continue;
}else{
}


if(o=='price'){
                refobjempty["price"]=obj[o]
ro.price = true;
continue;
}else{
}


if(o=='clicknum'){
                refobjempty["clicknum"]=obj[o]
ro.clicknum = true;
continue;
}else{
}


if(o=='maijiazhanghao'){
                refobjempty["maijiazhanghao"]=obj[o]
ro.maijiazhanghao = true;
continue;
}else{
}


if(o=='maijiaxingming'){
                refobjempty["maijiaxingming"]=obj[o]
ro.maijiaxingming = true;
continue;
}else{
}

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
this.setData(refobjempty)
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
shangpinleixingres.data.map((item, index) => {
if (item == data.shangpinleixing) {
    this.setData({
            shangpinleixingIndex: index,
            shangpinleixing: item
    })
                                                                                                                                                    }else if (this.data.shangpinleixingList.length == 1) {
    this.setData({
            shangpinleixingIndex: 0,
            shangpinleixing: v
    })
}
})


const  def_4= null  ;
this.data.xinjiuchengduList.map((v, index) => {
if (v == data.xinjiuchengdu|| (v == def_4 && def_4 !=null)) {
    this.setData({
            xinjiuchengduIndex: index,
            xinjiuchengdu: v
    })
}else if (this.data.xinjiuchengduList.length == 1) {
    this.setData({
            xinjiuchengduIndex: 0,
            xinjiuchengdu: v,
            xinjiuchengduList:[def_4]
    })
}
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
    shangpinmingcheng: data.shangpinmingcheng,
    shangpintupian:data?.shangpintupian?.split(',')[0],
    shangpintupianPath:baseURL+data?.shangpintupian?.split(',')[0],
    guige: data.guige,
    pinpai: data.pinpai,
    shangpinxiangqing: data.shangpinxiangqing,
    storeupnum: '0',

    price: '0',

    clicknum: '0',

    maijiazhanghao: data.maijiazhanghao,
    maijiaxingming: data.maijiaxingming,
}
this.data.editStatus? getApp().globalData.editorContent=data.shangpinxiangqing:""
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let maijiazhanghao= getApp().globalData.userInfo.maijiazhanghao
ro.maijiazhanghao=true
this.setData({
    maijiazhanghao,
})
sessionReadArr.push('maijiazhanghao')
let maijiaxingming= getApp().globalData.userInfo.maijiaxingming
ro.maijiaxingming=true
this.setData({
    maijiaxingming,
})
sessionReadArr.push('maijiaxingming')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})














},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {

},







//shangpinleixing, 0
// 下拉变化
shangpinleixingChange(e) {
this.setData({
    shangpinleixingIndex:  e.detail.value,
    shangpinleixing :this.data.shangpinleixingList[e.detail.value]
})
},

//xinjiuchengdu, 0
// 下拉变化
xinjiuchengduChange(e) {
this.setData({
    xinjiuchengduIndex:  e.detail.value,
    xinjiuchengdu :this.data.xinjiuchengduList[e.detail.value]
})
},























uploadshangpintupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
    shangpintupianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
url: `${baseURL}/file/upload`,
filePath: res.tempFilePaths[0],
name: 'file',
header: {
    'Token': wx.getStorageSync('token')
},
success: (uploadFileRes) => {
    let result = JSON.parse(uploadFileRes.data);
// result.file是上传成功为网络图片的名称
    if (result.code == 0) {
                this.setData({
                shangpintupian: 'file/' + result.file
        })
    } else {
        wx.showToast({
            title: result.msg,
            icon: 'none',
            duration: 2000
        });
    }
}
})

this.setData({
face: tempFilePaths[0]
});

}
})
},







































































































async submit() {
let that = this
var query = wx.createSelectorQuery();



















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
shangpinmingcheng: this.data. shangpinmingcheng,
shangpintupian:this.data.shangpintupian?.replace(regex, ""),
shangpinleixing: this.data. shangpinleixing,
xinjiuchengdu: this.data. xinjiuchengdu,
guige: this.data. guige,
pinpai: this.data. pinpai,
shangpinxiangqing: getApp().globalData.editorContent,
storeupnum: this.data. storeupnum,
price: this.data. price,
clicknum: this.data.clicknum?this.data.clicknum:"0",
maijiazhanghao: this.data. maijiazhanghao,
maijiaxingming: this.data. maijiaxingming,
}
const detailId= getApp().globalData.detailId
const tableName= `shangpinxinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.shangpinmingcheng ){
wx.showToast({
icon: "none",
title: `商品名称不能为空`,
})
return
}



















if(!this.data.shangpinleixing ){
wx.showToast({
icon: "none",
title: `商品类型不能为空`,
})
return
}






if(this.data.shangpinleixingList[this.data.shangpinleixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `商品类型不能为空`,
})
return
}









if(this.data.xinjiuchengduList[this.data.xinjiuchengduIndex]==undefined ){
wx.showToast({
icon: "none",
title: `新旧程度不能为空`,
})
return
}































let shangpinxiangqing=  getApp().globalData.editorContent
ruleForm['shangpinxiangqing']=getApp().globalData.editorContent
if(shangpinxiangqing==='' ){
wx.showToast({
icon: "none",
title: `商品详情不能为空`,
})
return
}

















































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = obj2.id, crossuserid =getApp().globalData.userInfo.id) : ""
ruleForm?.crossrefid==undefined? ( ruleForm["crossrefid"] = obj2.id, ruleForm["crossuserid"] =getApp().globalData.userInfo.id ): "";
ruleForm?.shhf?ruleForm.shhf=this.data.shhf:''
if(crossrefid && crossuserid) {
ruleForm['crossuserid'] =obj2.id
ruleForm['crossrefid'] =getApp().globalData.userInfo.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`shangpinxinxi`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算













if (ruleForm.id ) {
await update(`shangpinxinxi`, ruleForm)
}
else {
await add(`shangpinxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`shangpinxinxi`, ruleForm)
}
else {
await add(`shangpinxinxi`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})