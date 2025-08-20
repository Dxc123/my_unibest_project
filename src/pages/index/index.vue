<!-- 使用 type="home" 属性设置首页，其他页面不需要设置，默认为page；推荐使用json5，更强大，且允许注释 -->
<route lang="json5" type="home">
{
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: 'Home',
  },
}
</route>
<template>
  <view
    class="bg-white overflow-hidden pt-2 px-4"
    :style="{ marginTop: safeAreaInsets?.top + 'px' }"
  >
    <view>
      <scroll-view
        class="w-100px h-100px"
        :scroll-x="true"
        scroll-left="120"
        :scroll-with-animation="true"
      >
        <view id="demo1" class="bg-amber">A</view>
        <view id="demo2" class="bg-gradient-from-emerald">B</view>
        <view id="demo3" class="bg-blue">C</view>
      </scroll-view>
    </view>
    <view>
      <swiper indicator-dots autoplay circular>
        <swiper-item class="bg-amber">2222</swiper-item>
        <swiper-item class="bg-gradient-conic">2222</swiper-item>
        <swiper-item class="bg-sky">2222</swiper-item>
        <swiper-item class="bg-black">2222</swiper-item>
      </swiper>
    </view>
  </view>
</template>

<script lang="ts" setup>
import PLATFORM from '@/utils/platform'

defineOptions({
  name: 'Home',
})

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()
const author = ref('菲鸽')
const description = ref(
  'unibest 是一个集成了多种工具和技术的 uniapp 开发模板，由 uniapp + Vue3 + Ts + Vite4 + UnoCss + UniUI + VSCode 构建，模板具有代码提示、自动格式化、统一配置、代码片段等功能，并内置了许多常用的基本组件和基本功能，让你编写 uniapp 拥有 best 体验。',
)
// 测试 uni API 自动引入
onLoad(() => {
  console.log(author)
})
</script>

<style>
.main-title-color {
  color: #d14328;
}
</style>
