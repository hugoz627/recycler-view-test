import { formatCount } from '../../utils/mock-data';

Component({
  options: {
    // 启用虚拟化节点，提升性能
    virtualHost: true,
    // 多 slot 支持
    multipleSlots: false
  },

  properties: {
    item: {
      type: Object,
      value: {}
    }
  },

  data: {
    likeCountText: '',
    commentCountText: '',
    shareCountText: '',
    _lastItemId: null  // 缓存上次的 item id，避免重复更新
  },

  lifetimes: {
    attached() {
      this.updateAllData();
    }
  },

  methods: {
    updateAllData() {
      const item = this.data.item;
      if (!item || !item.id) return;
      
      // 如果是同一个 item，不需要更新
      if (this.data._lastItemId === item.id) return;
      
      this.setData({
        likeCountText: formatCount(item.likeCount || 0),
        commentCountText: formatCount(item.commentCount || 0),
        shareCountText: formatCount(item.shareCount || 0),
        _lastItemId: item.id
      });
    },

    // 预览图片
    previewImage(e: any) {
      const { urls, index } = e.currentTarget.dataset;
      wx.previewImage({
        urls: urls,
        current: urls[index]
      });
    },

    // 点赞
    onLike(e: any) {
      const id = e.currentTarget.dataset.id;
      this.triggerEvent('like', { id });
    },

    // 评论
    onComment(e: any) {
      const id = e.currentTarget.dataset.id;
      this.triggerEvent('comment', { id });
    },

    // 转发
    onShare(e: any) {
      const id = e.currentTarget.dataset.id;
      this.triggerEvent('share', { id });
    }
  }
});

