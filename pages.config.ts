import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'
import { tabBar } from './src/tabbar/config'

export default defineUniPages({
  globalStyle: {
    navigationStyle: 'default',
    navigationBarTitleText: 'unibest',
    navigationBarBackgroundColor: '#f8f8f8',
    navigationBarTextStyle: 'black',
    backgroundColor: '#FFFFFF',
  },
  easycom: {
    autoscan: true,
    custom: {
      '^fg-(.*)': '@/components/fg-$1/fg-$1.vue',
      '^wd-(.*)': 'wot-design-uni/components/wd-$1/wd-$1.vue',
      '^(?!z-paging-refresh|z-paging-load-more)z-paging(.*)':
        'z-paging/components/z-paging$1/z-paging$1.vue',
    },
  },
  // tabbar 的配置统一在 “./src/tabbar/config.ts” 文件中
  // tabBar: tabBar as any,
   tabBar: {
    color: '#999999',
    selectedColor: '#018d71',
    backgroundColor: '#F8F8F8',
    borderStyle: 'black',
    height: '50px',
    fontSize: '10px',
    iconWidth: '44px',
    spacing: '3px',
    list: [
      {
        iconPath: 'static/tabbar/tr_tab_home_normal.png',
        selectedIconPath: 'static/tabbar/tr_tab_home_select.png',
        pagePath: 'pages/index/index',
        text: 'Home',
      },
      {
        iconPath: 'static/tabbar/tr_tab_category_normal.png',
        selectedIconPath: 'static/tabbar/tr_tab_category_select.png',
        pagePath: 'pages/discover/discover',
        text: 'Discover',
      },
      {
        iconPath: 'static/tabbar/tr_tab_msg_normal.png',
        selectedIconPath: 'static/tabbar/tr_tab_msg_select.png',
        pagePath: 'pages/message/message',
        text: 'Message',
      },
      {
        iconPath: 'static/tabbar/tr_tab_me_normal.png',
        selectedIconPath: 'static/tabbar/tr_tab_me_select.png',
        pagePath: 'pages/me/me',
        text: 'Me',
      },
    ],
  },
   pages: [
    {
      path: 'pages/about/about',
      type: 'page',
      style: {
        navigationBarTitleText: 'About',
      },
    },
    {
      path: 'pages/me/meAbout',
      type: 'page',
      style: {
        navigationBarTitleText: 'About us',
      },
    },
    {
      path: 'pages/me/meCollect',
      type: 'page',
      layout: 'default',
      style: {
        navigationBarTitleText: 'My Collect',
      },
    },
    {
      path: 'pages/me/meLike',
      type: 'page',
      layout: 'default',
      style: {
        navigationBarTitleText: 'My Like',
      },
    },
    {
      path: 'pages/me/meSetting',
      type: 'page',
      layout: 'default',
      style: {
        navigationBarTitleText: 'Setting',
      },
    },
    {
      path: 'pages/me/meRecharge',
      type: 'page',
      layout: 'default',
      style: {
        navigationBarTitleText: 'Recharge Center',
      },
    },
  ],
})
