import { generateFeedList, FeedItem } from '../../utils/mock-data';

// 获取全局的 recycle-view 构造器
const createRecycleContext = require('miniprogram-recycle-view');

Page({
  data: {
    recycleList: [] as FeedItem[],
    batchSetRecycleData: '',
    recycleViewHeight: 0,
    // 用于 recycle-view 自动测量尺寸的隐藏渲染列表
    measureList: [] as FeedItem[],
    isLoading: true,
    hasMore: true,
    currentPage: 0,
    pageSize: 50
  },

  ctx: null as any,
  allData: [] as FeedItem[],

  onLoad() {
    // 计算可用高度
    const systemInfo = wx.getSystemInfoSync();
    const windowHeight = systemInfo.windowHeight;
    const recycleViewHeight = windowHeight;
    
    this.setData({
      recycleViewHeight
    });

    // 生成所有模拟数据
    this.allData = generateFeedList(500);
  },

  onReady() {
    // 初始化 recycle-view
    this.ctx = createRecycleContext({
      id: 'recycleView',
      dataKey: 'recycleList',
      page: this,
      // 启用“按条测量”模式：按 id 作为唯一键测量每一条真实高度
      itemSize: {
        props: ['id'],
        queryClass: 'feed-item-measure',
        dataKey: 'measureList',
        cacheKey: 'rv-measure-v1'
      }
    });

    // 加载第一页数据
    this.loadMoreData();
  },

  /**
   * 计算每个item的高度
   * 使用固定高度避免跳动
   */
  getItemSize(item: FeedItem): { width: number; height: number } {
    // 屏幕宽度，单位 px
    const systemInfo = wx.getSystemInfoSync();
    const screenWidthPx = systemInfo.windowWidth;
    const rpxToPx = screenWidthPx / 750;
    
    let heightRpx = 0;

    // 用户信息区域: 固定高度
    heightRpx += 104; // 80rpx avatar + 24rpx margin

    // 文本内容区域 - 使用更保守的估算
    const textLength = item.content.length;
    const lineHeight = 50; // 稍微增加以避免文本被截断
    const charsPerLine = 22; // 减少每行字符数，更保守
    const textLines = Math.ceil(textLength / charsPerLine);
    heightRpx += textLines * lineHeight + 24;

    // 多媒体区域 - 使用固定高度
    if (item.contentType === 'text-image' && item.images && item.images.length > 0) {
      const imageCount = item.images.length;
      if (imageCount === 1) {
        heightRpx += 424; // 400 + 24
      } else if (imageCount === 2 || imageCount === 3) {
        heightRpx += 224; // 200 + 24
      } else if (imageCount === 4) {
        heightRpx += 432; // 200*2 + 8 + 24
      } else if (imageCount <= 6) {
        heightRpx += 432; // 200*2 + 8 + 24
      } else {
        heightRpx += 640; // 200*3 + 8*2 + 24
      }
    } else if (item.contentType === 'text-video' && item.video) {
      heightRpx += 424; // 400 + 24
    }

    // 互动数据区域 - 固定高度
    heightRpx += 72; // 40 + 16 + 16

    // 操作按钮区域 - 固定高度
    heightRpx += 72; // 40 + 12 + 12 + 8

    // 卡片 padding 和 margin - 固定
    heightRpx += 84; // 32*2 + 20

    // 转换 rpx 为 px，向上取整
    const heightPx = Math.ceil(heightRpx * rpxToPx);

    return {
      width: screenWidthPx,
      height: heightPx
    };
  },

  /**
   * 加载更多数据
   */
  loadMoreData() {
    if (!this.data.hasMore) return;

    this.setData({ isLoading: true });

    setTimeout(() => {
      const start = this.data.currentPage * this.data.pageSize;
      const end = start + this.data.pageSize;
      const newData = this.allData.slice(start, end);

      if (newData.length > 0) {
        // 使用 ctx.append 追加数据
        this.ctx.append(newData);
        
        this.setData({
          currentPage: this.data.currentPage + 1,
          hasMore: end < this.allData.length,
          isLoading: false
        });
      } else {
        this.setData({
          hasMore: false,
          isLoading: false
        });
      }
    }, 100);
  },

  /**
   * 滚动到底部
   */
  onReachBottom() {
    this.loadMoreData();
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    // 重置数据
    this.setData({
      currentPage: 0,
      hasMore: true
    });

    // 清空 recycle-view
    if (this.ctx) {
      this.ctx.destroy();
      
      // 重新初始化
      this.ctx = createRecycleContext({
        id: 'recycleView',
        dataKey: 'recycleList',
        page: this,
        itemSize: this.getItemSize.bind(this)
      });
      
      // 加载第一页
      this.loadMoreData();
    }

    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  },

  /**
   * 点赞
   */
  onLike(e: any) {
    const { id } = e.detail;
    
    // 更新原始数据
    const dataIndex = this.allData.findIndex((item: FeedItem) => item.id === id);
    if (dataIndex !== -1) {
      const item = this.allData[dataIndex];
      item.isLiked = !item.isLiked;
      item.likeCount = item.isLiked ? item.likeCount + 1 : item.likeCount - 1;
      
      // 使用 ctx.update 更新列表中的这一项
      const recycleIndex = this.data.recycleList.findIndex((item: FeedItem) => item.id === id);
      if (recycleIndex !== -1) {
        this.ctx.update(recycleIndex, [this.allData[dataIndex]]);
      }

      wx.showToast({
        title: item.isLiked ? '已点赞' : '取消点赞',
        icon: 'none',
        duration: 800
      });
    }
  },

  /**
   * 评论
   */
  onComment(e: any) {
    wx.showToast({
      title: '评论功能开发中',
      icon: 'none',
      duration: 1000
    });
  },

  /**
   * 转发
   */
  onShare(e: any) {
    wx.showToast({
      title: '转发功能开发中',
      icon: 'none',
      duration: 1000
    });
  },

  /**
   * 页面卸载
   */
  onUnload() {
    // 销毁 recycle-view
    if (this.ctx) {
      this.ctx.destroy();
    }
  }
});
