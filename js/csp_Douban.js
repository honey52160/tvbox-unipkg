/*
 * L2 人工精修 — 豆瓣爬虫（com.github.catvod.spider.Douban 完整复刻）
 *
 * 逆向链: pg_upgraded.jar → jadx 1.5.6 反编译 → merge XOR 字符串解密 → 逻辑移植
 * 端点修正: 原 homeContent 用 api.douban.com（实测 403 已失效），
 *           统一改用 frodo.douban.com（实测 200，apikey 不变）
 * 沙箱契约: module.exports 导出构造函数；方法可返回 Promise（req 异步）
 * 行为对齐: 无 searchContent/detailContent/playerContent（原 jar 亦无），
 *           vod_id 使用 msearch: 协议，由上层聚合搜索处理
 */
function csp_Douban() {
  this.extend = '';
  this.b = ''; // ext 第二段：筛选配置地址（原逻辑 s.d(GET(this.b))，通常为空）
}

var API_KEY = '0ac44ae016490db2204ce0a042db2916';
var HEADERS = {
  'Referer': 'https://servicewechat.com/wx2f9b06c1de1ccfca/84/page-frame.html',
  'User-Agent': 'Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/53.0.2785.143 Safari/537.36 MicroMessenger/7.0.9.501 NetType/WIFI MiniProgramEnv/Windows WindowsWechat'
};
var PIC_SUFFIX = '@Referer=https://api.douban.com/@User-Agent=' +
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36';
// 分类: type_id 与分类名一一对应（原 jar 解密常量）
var CATEGORIES = [
  ['hot_gaia', '热门电影'],
  ['tv_hot', '热播剧集'],
  ['show_hot', '热播综艺'],
  ['movie', '电影筛选'],
  ['tv', '电视筛选'],
  ['rank_list_movie', '电影榜单'],
  ['rank_list_tv', '电视剧榜单'],
  ['book_hot', '书籍榜单'],
  ['book', '书籍筛选']
];

csp_Douban.prototype.init = function (cfg) {
  var text = String(cfg || '');
  var parts = text.split('$$$');
  // 原逻辑第一段给 Ali 初始化（沙箱无 Ali，跳过）
  this.b = parts.length > 1 ? parts[1] : parts[0];
};

/** extend 里除 sort 外的值逗号连接去尾（原 b() + B.b0，作 tags 参数） */
function tagsOf(extend) {
  var parts = [];
  if (extend && typeof extend === 'object') {
    for (var k in extend) {
      if (Object.prototype.hasOwnProperty.call(extend, k) && k !== 'sort') {
        parts.push(String(extend[k]));
      }
    }
  }
  var joined = parts.join(',');
  return joined.length > 1 ? joined.slice(0, joined.length - 1) : joined;
}

/** JSON 数组 → TVBox vod 列表（原 c()：msearch: 前缀 + 评分备注） */
function mapItems(arr) {
  var list = [];
  if (!Array.isArray(arr)) {
    return list;
  }
  for (var i = 0; i < arr.length; i++) {
    var it = arr[i] || {};
    var pic = '';
    try {
      pic = String((it.pic || {}).normal || '') + PIC_SUFFIX;
    } catch (e) {
      pic = '';
    }
    var remarks = '';
    try {
      remarks = '评分：' + String((it.rating || {}).value);
    } catch (e2) {
      remarks = '';
    }
    list.push({
      vod_id: 'msearch:' + String(it.id || ''),
      vod_name: String(it.title || '').replace(' 第', '第'),
      vod_pic: pic,
      vod_remarks: remarks
    });
  }
  return list;
}

function getJson(url) {
  return req(url, { headers: HEADERS }).then(function (r) {
    return JSON.parse(r.content || r);
  });
}

csp_Douban.prototype.homeContent = function (filter) {
  var classes = [];
  for (var i = 0; i < CATEGORIES.length; i++) {
    classes.push({ type_id: CATEGORIES[i][0], type_name: CATEGORIES[i][1] });
  }
  var url = 'https://frodo.douban.com/api/v2/subject_collection/subject_real_time_hotest/items?apikey=' + API_KEY;
  return getJson(url).then(function (data) {
    return {
      class: classes,
      list: mapItems(data.subject_collection_items || []),
      filters: {}
    };
  }).catch(function (e) {
    log('Douban.homeContent 失败: ' + e);
    return { class: classes, list: [], filters: {} };
  });
};

csp_Douban.prototype.homeVideoContent = function () {
  return { list: [] };
};

csp_Douban.prototype.categoryContent = function (tid, pg, filter, extend) {
  var page = parseInt(String(pg || '1'), 10) || 1;
  var start = (page - 1) * 20;
  var ext = extend || {};
  var sortT = ext['sort'] === undefined || ext['sort'] === null ? 'T' : String(ext['sort']);
  var tags = tagsOf(ext);
  var url = null;
  var arrKey = 'items';

  switch (String(tid)) {
    case 'hot_gaia': {
      var sortHot = ext['sort'] === undefined || ext['sort'] === null ? 'recommend' : String(ext['sort']);
      var area = ext['area'] === undefined || ext['area'] === null ? '全部' : String(ext['area']);
      url = 'https://frodo.douban.com/api/v2/movie/hot_gaia?apikey=' + API_KEY +
        '&sort=' + encodeURIComponent(sortHot) + '&area=' + encodeURIComponent(area) +
        '&start=' + start + '&count=20';
      break;
    }
    case 'tv_hot':
    case 'show_hot':
    case 'book_hot': {
      var type = ext['type'] === undefined || ext['type'] === null ? String(tid) : String(ext['type']);
      url = 'https://frodo.douban.com/api/v2/subject_collection/' + type + '/items?apikey=' + API_KEY +
        '&start=' + start + '&count=20';
      arrKey = 'subject_collection_items';
      break;
    }
    case 'rank_list_movie': {
      var rankM = ext['榜单'] === undefined || ext['榜单'] === null ? 'movie_real_time_hotest' : String(ext['榜单']);
      url = 'https://frodo.douban.com/api/v2/subject_collection/' + rankM + '/items?apikey=' + API_KEY +
        '&start=' + start + '&count=20';
      arrKey = 'subject_collection_items';
      break;
    }
    case 'rank_list_tv': {
      var rankT = ext['榜单'] === undefined || ext['榜单'] === null ? 'tv_real_time_hotest' : String(ext['榜单']);
      url = 'https://frodo.douban.com/api/v2/subject_collection/' + rankT + '/items?apikey=' + API_KEY +
        '&start=' + start + '&count=20';
      arrKey = 'subject_collection_items';
      break;
    }
    case 'movie':
      url = 'https://frodo.douban.com/api/v2/movie/recommend?apikey=' + API_KEY +
        '&sort=' + encodeURIComponent(sortT) + '&tags=' + encodeURIComponent(tags) +
        '&start=' + start + '&count=20';
      break;
    case 'tv':
      url = 'https://frodo.douban.com/api/v2/tv/recommend?apikey=' + API_KEY +
        '&sort=' + encodeURIComponent(sortT) + '&tags=' + encodeURIComponent(tags) +
        '&start=' + start + '&count=20';
      break;
    case 'book':
      url = 'https://frodo.douban.com/api/v2/book/recommend?apikey=' + API_KEY +
        '&sort=' + encodeURIComponent(sortT) + '&tags=' + encodeURIComponent(tags) +
        '&start=' + start + '&count=20';
      break;
    default:
      url = 'https://frodo.douban.com/api/v2/movie/recommend?apikey=' + API_KEY +
        '&sort=' + encodeURIComponent(sortT) + '&tags=' + encodeURIComponent(tags) +
        '&start=' + start + '&count=20';
      break;
  }

  return getJson(url).then(function (data) {
    return {
      page: page,
      pagecount: 2147483647,
      limit: 20,
      total: 2147483647,
      list: mapItems(data[arrKey] || [])
    };
  }).catch(function (e) {
    log('Douban.categoryContent(' + tid + ') 失败: ' + e);
    return { page: page, pagecount: 1, limit: 20, total: 0, list: [] };
  });
};

csp_Douban.prototype.detailContent = function (ids) {
  return { list: [] };
};

csp_Douban.prototype.searchContent = function (key, quick) {
  return { list: [] };
};

csp_Douban.prototype.playerContent = function (flag, id, vipFlags) {
  return { parse: 1, url: id, header: {} };
};

module.exports = csp_Douban;
