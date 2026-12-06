/*
 * L0 增强骨架 — 由 tools/spider_jar2js/pipeline.py 自动生成
 * 源类: com.github.catvod.spider.Proxy
 * 模式: URL_ONLY(有真实端点，逻辑待读)
 * 反编译: jadx 1.5.6 + merge XOR 字符串解密（真实常量已内联）
 *
 * 解密出的真实 URL:
 *   http://127.0.0.1:
 *   http://127.0.0.1
 *   http://REFLECTION_ADDR:
 *
 * 解密出的关键常量（截取）:
 *   http://127.0.0.1:
 *   /proxy?do=fmck
 *   ok
 *   Found local server port 
 *   http://127.0.0.1
 *   /proxy
 *   http://REFLECTION_ADDR:
 *   do
 *   thunder
 *   pikpak
 *   webdav
 *   uc
 *   yd
 *   yt
 *   115
 *   ali
 *   hdh
 *   bili
 *   fmck
 *   live
 *
 * （无 public 方法）
 */

function csp_Proxy() {
  this.cfg = '';
  this.extend = '';
}

csp_Proxy.prototype.init = function (cfg) { this.cfg = cfg || ''; };

csp_Proxy.prototype.homeContent = function (filter) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { class: [], filters: {} };
};

csp_Proxy.prototype.homeVideoContent = function () {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_Proxy.prototype.categoryContent = function (tid, pg, filter, extend) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { page: pg || 1, pagecount: 1, limit: 20, total: 0, list: [] };
};

csp_Proxy.prototype.detailContent = function (ids) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_Proxy.prototype.searchContent = function (key, quick) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_Proxy.prototype.playerContent = function (flag, id, vipFlags) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { parse: 1, url: id, header: {} };
};

module.exports = csp_Proxy;
