/*
 * L2 人工精修 — 音悦台爬虫（com.github.catvod.spider.Yinyuetai 完整复刻）
 *
 * 逆向链: pg_upgraded.jar → jadx 1.5.6 反编译 → merge XOR 字符串解密 → 逻辑移植
 * 字段解密: id/headImg/title/content/name（merge.p038y.a.a 双参循环 XOR）
 * 端点实测: video-api.yinyuetai.com 200 可用（channelVideos/listByArtist/video/get）
 *           search-api.yinyuetai.com DNS 已死（NXDOMAIN）→ searchContent 优雅返回空
 * 分类: 4 频道硬编码 channelId（华语/欧美/韩语/日语，与解密常量一致）
 * 跳转协议: 歌手聚合入口 vod_id 以 $$${pg} 结尾 → categoryContent 产 $$$act 条目
 *           → detailContent 走 listByArtist 取该歌手全部 MV；
 *           vod_actor 内嵌 [a=cr:{"id":...,"name":...}/]歌手名[/a] TVBox 跳转 markup
 * 沙箱契约: module.exports 导出构造函数；await req() 异步；方法可返回 Promise
 * 行为对齐: playerContent 直接透传直链 + UA；分页 p(pg, 50000, 20, MAX) 与原 jar 一致
 */
function csp_Yinyuetai() {
  this.cfg = '';
  this.extend = '';
}

var YYT_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36';
var YYT_VIDEO_API = 'https://video-api.yinyuetai.com';
// 原 jar 的 search-api.yinyuetai.com 域名已失效（NXDOMAIN）；保留定义便于日后端点恢复
var YYT_SEARCH_API = 'https://search-api.yinyuetai.com';
var YYT_TG_FROM = 'TG:https://t.me/TVBoxxoo @wexfnw 王二小放牛娃';

/* 跳转 markup: [a=cr:{"id":"<id>$<pic>$<name>$${pg}","name":"<name>}/]<name>[/a] */
function yytCrLink(artistId, name, pic) {
  var jumpId = artistId + '$$$' + pic + '$$$' + name + '$$${pg}';
  return '[a=cr:{"id":"' + jumpId + '","name":"' + name + '"}/]' + name + '[/a]';
}

function yytHeaders() {
  return { 'User-Agent': YYT_UA };
}

async function yytGetJson(url) {
  var resp = await req(url, { headers: yytHeaders() });
  if (resp.code >= 400) {
    throw new Error('音悦台接口 HTTP ' + resp.code);
  }
  return JSON.parse(resp.content);
}

csp_Yinyuetai.prototype.init = function (cfg) { this.cfg = cfg || ''; };

csp_Yinyuetai.prototype.homeContent = function (filter) {
  return {
    class: [
      { type_id: '6998499728862334976', type_name: '华语' },
      { type_id: '6951459197061984256', type_name: '欧美' },
      { type_id: '6998475633361805312', type_name: '韩语' },
      { type_id: '6997855138153095168', type_name: '日语' }
    ],
    filters: {}
  };
};

csp_Yinyuetai.prototype.categoryContent = async function (tid, pg, filter, extend) {
  var typeId = String(tid);
  var page = parseInt(String(pg), 10) || 1;
  try {
    // 歌手聚合入口: tid = artistId$$$pic$$$name$$${pg} → 产出一个 $$$act 条目
    if (typeId.endsWith('$$${pg}')) {
      var parts = typeId.split('$$$');
      var artistId = parts[0];
      var artistPic = parts[1];
      var artistName = parts[2];
      return {
        list: [{
          vod_id: artistId + '$$$' + artistName + '$$$' + artistPic + '$$$act',
          vod_name: artistName,
          vod_pic: artistPic,
          vod_remarks: ''
        }],
        page: 1, pagecount: 1, limit: 1, total: 1
      };
    }
    if (extend && extend.cateId) {
      typeId = String(extend.cateId);
    }
    var offset = (page - 1) * 20;
    var data = await yytGetJson(YYT_VIDEO_API + '/video/explore/channelVideos?channelId=' +
      typeId + '&detailType=2&size=20&offset=' + offset);
    var items = data.data || [];
    var list = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      list.push({
        vod_id: String(it.id),
        vod_name: it.title || '',
        vod_pic: it.headImg || '',
        vod_remarks: it.content || ''
      });
    }
    return { list: list, page: page, pagecount: 50000, limit: 20, total: 2147483647 };
  } catch (e) {
    return { list: [], page: page, pagecount: 0, limit: 20, total: 0 };
  }
};

csp_Yinyuetai.prototype.detailContent = async function (ids) {
  var id = Array.isArray(ids) ? String(ids[0]) : String(ids);
  try {
    if (id.endsWith('$$$act')) {
      // 歌手页: id = artistId$$$name$$$pic$$$act → listByArtist 取全部 MV
      var seg = id.split('$$$');
      var artistId = seg[0];
      var artistName = seg[1];
      var artistPic = seg[2];
      var data = await yytGetJson(YYT_VIDEO_API + '/video/listByArtist?artistId=' + artistId +
        '&sinceId=0&size=999');
      var items = data.data || [];
      var playUrls = [];
      for (var i = 0; i < items.length; i++) {
        var clip = items[i].fullClip || {};
        var urls = clip.urls || [];
        if (urls.length > 0) {
          playUrls.push((items[i].title || '') + '$' + urls[0].url);
        }
      }
      var vod = {
        vod_id: id,
        vod_name: artistName,
        vod_actor: yytCrLink(artistId, artistName, artistPic),
      };
      if (playUrls.length > 0) {
        vod.vod_play_from = YYT_TG_FROM;
        vod.vod_play_url = playUrls.join('#');
      }
      return { list: [vod] };
    }
    // 普通 MV 详情: video/get
    var data2 = await yytGetJson(YYT_VIDEO_API + '/video/get?id=' + id);
    var v = data2.data || {};
    var vod2 = {
      vod_id: id,
      vod_name: v.title || '',
      vod_pic: v.headImg || '',
      vod_content: YYT_TG_FROM + (v.content || '')
    };
    // 歌手跳转 markup（首个歌手 + 逗号拼接后续），与原 jar vod_actor 行为一致
    var artists = v.artists || [];
    var actorLinks = [];
    for (var j = 0; j < artists.length; j++) {
      actorLinks.push(yytCrLink(String(artists[j].id), artists[j].name || '', artists[j].headImg || ''));
    }
    if (actorLinks.length > 0) {
      vod2.vod_actor = actorLinks.join(',');
    }
    // fullClip.urls: display → url（url 内可能含 # 分隔多地址，原样保留）
    var clipUrls = (v.fullClip || {}).urls || [];
    var froms = [];
    var urls2 = [];
    for (var k = 0; k < clipUrls.length; k++) {
      froms.push(clipUrls[k].display || ('线路' + (k + 1)));
      urls2.push(clipUrls[k].url || '');
    }
    if (froms.length > 0) {
      vod2.vod_play_from = froms.join('$$$');
      vod2.vod_play_url = urls2.join('$$$');
    }
    return { list: [vod2] };
  } catch (e) {
    return { list: [] };
  }
};

csp_Yinyuetai.prototype.searchContent = async function (key, quick) {
  // 原 jar 走 search-api.yinyuetai.com（POST get_search_result.json），该域名已 NXDOMAIN。
  // 忠实保留请求逻辑，失败时优雅返回空列表，不影响聚合搜索其他站点。
  try {
    var body = JSON.stringify({
      searchType: 'MV', key: String(key), sinceId: 0, size: 20, requestTagRows: []
    });
    var resp = await req(YYT_SEARCH_API + '/search/get_search_result.json', {
      method: 'POST',
      headers: { 'User-Agent': YYT_UA, 'content-type': 'application/json; charset=utf-8' },
      body: body
    });
    if (resp.code >= 400) {
      return { list: [] };
    }
    var data = JSON.parse(resp.content);
    var items = data.data || [];
    var list = [];
    for (var i = 0; i < items.length; i++) {
      list.push({
        vod_id: String(items[i].id),
        vod_name: items[i].title || '',
        vod_pic: items[i].headImg || '',
        vod_remarks: items[i].content || ''
      });
    }
    return { list: list };
  } catch (e) {
    return { list: [] };
  }
};

csp_Yinyuetai.prototype.playerContent = function (flag, id, vipFlags) {
  // 直链透传（原 jar: Result.url = id, header = UA）
  return {
    url: String(id),
    header: { 'User-Agent': YYT_UA }
  };
};

module.exports = csp_Yinyuetai;
