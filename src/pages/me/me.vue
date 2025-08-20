<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: 'Me',
    hiddenNavigationBar: false,
  },
}
</route>

<template>
  <view
    class="bg-white overflow-hidden pt-2 px-4"
    :style="{ marginTop: safeAreaInsets?.top + 'px' }"
  >
    <!-- 头部 -->
    <view class="tex-center">
      <image
        class="w-100px h-100px border-[50px] block mx-auto"
        src="/static/images/tr_login_logo.webp"
        mode="scaleToFill"
      ></image>
    </view>
    <view class="flex items-center justify-center mt-2">
      <text>UserName</text>
    </view>
    <view class="flex items-center justify-center mt-2"><text>id:1010101010</text></view>
    <!-- 充值 -->
    <view class="my-3 mx-3 mb-3 static" @click="handleRecharge">
      <image src="/static/images/tr_me_recharge_item_bg.webp" mode="widthFix"></image>
      <view class="absolute left-50px top-100px text-white flex flex-col justify-between">
        <text>Recharge Center</text>
        <text class="text-sm mt-2">{{ 100 }}</text>
      </view>
    </view>
    <!-- 列表 -->
    <view
      v-for="(item, index) in itemArr"
      :key="index"
      class="flex justify-between mt-2 mb-7 mx-3"
      @click="handleCollect(index)"
    >
      <view class="flex text-center">
        <image :src="item.img" class="w-24px h-24px mx-auto mr-2" />
        <text class="text-center text-xs mx-auto">{{ item.title }}</text>
      </view>
      <view class="flex text-center">
        <image
          src="/static/images/tr_me_item_arrow.webp"
          mode="scaleToFill"
          class="w-16px h-16px"
        />
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { onShow } from '@dcloudio/uni-app'
import { reactive, ref } from 'vue'
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()

const count = ref(0)

const state = reactive({
  name: '味德丰',
  age: 18,
})
const itemArr = reactive([
  {
    title: 'My Collect',
    img: '/static/images/tr_me_item_collection.png',
  },
  {
    title: 'My Like',
    img: '/static/images/tr_me_item_likes.png',
  },
  {
    title: 'Setting',
    img: '/static/images/tr_me_item_setting.png',
  },
])
onLoad(() => {
  console.log('onLoad')
  uni.showLoading({
    title: 'Loading',
  })
  // uni.startPullDownRefresh()
})
onShow(() => {
  console.log('onShow')
  setTimeout(() => {
    console.log('setTimeOut')
    uni.hideLoading()
    // uni.stopPullDownRefresh()
  }, 1000)
})

function handleAdd() {
  // uni.showToast({
  //   title: '点击了加号',
  //   icon: 'none',
  // })
  // uni.showModal({
  //   title: '提示',
  //   content: '点击了加号',
  //   cancelText: 'Cancel',
  //   confirmText: 'Confirm',
  //   cancelColor: '#999',
  //   confirmColor: '#f00',
  //   success: () => {},
  // })
  uni.showActionSheet({
    title: '点击了加号',
    itemList: ['A', 'B', 'C'],
    success: () => {},
  })
}
function handleCollect(index: number) {
  console.log(`点击了 ${itemArr[index].title}`)
  if (index === 0) {
    uni.navigateTo({
      url: '/pages/me/meCollect',
    })
  } else if (index === 1) {
    uni.navigateTo({
      url: '/pages/me/meLike',
    })
  } else if (index === 2) {
    uni.navigateTo({
      url: '/pages/me/meSetting',
    })
    // handleAdd()
  }
}
function handleRecharge() {
  uni.navigateTo({
    url: '/pages/me/meRecharge',
  })
}
// 点击刷新
const onRefresh = function () {
  uni.startPullDownRefresh()
}
// 返回顶部
const onTop = () => {
  uni.pageScrollTo({
    scrollTop: 0,
    duration: 100,
  })
}
</script>

<style lang="scss" scoped>
//
</style>
