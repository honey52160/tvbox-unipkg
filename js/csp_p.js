/*
 * L0 增强骨架 — 由 tools/spider_jar2js/pipeline.py 自动生成
 * 源类: com.github.catvod.spider.p
 * 模式: WEBVIEW(依赖 WebView，沙箱不可翻译，需接口分析)
 * 反编译: jadx 1.5.6 + merge XOR 字符串解密（真实常量已内联）
 *
 * 解密出的关键常量（截取）:
 *   Wogg.request shouldinter actionList is empty
 *   stopParse
 *   );                         return;                     }                     final String[] strArr = (String[]) arrayList.get(0);                     boolean zContains = strArr[0].contains(
 *   Wogg.request x5 onpagefinished action type:
 *   showing
 *   matchurl
 *   Wogg.request x5 onpagefinished matchurl:
 *   matchstr
 *   execjs
 *   , action:
 *   , onReceiveValue:
 *   null
 *   )) {                                                 return;                                             }                                             B.c0(str2.replace(
 *   , 
 *   ).replace(
 *   ));                                         }                                     };                                 } else if (strArr[0].contains(
 *   )) {                                     if (B.G(str) || B.I(str)) {                                         strA = 
 *   ;                                                     }                                                     if (str2.startsWith(
 *   )) {                                                         str2 = B.c0(str2.replace(
 *   ));                                                     }                                                     map.put(
 *
 * Java 声明的方法: onReceiveValue
 */

function csp_p() {
  this.cfg = '';
  this.extend = '';
}

csp_p.prototype.init = function (cfg) { this.cfg = cfg || ''; };

csp_p.prototype.homeContent = function (filter) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { class: [], filters: {} };
};

csp_p.prototype.homeVideoContent = function () {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_p.prototype.categoryContent = function (tid, pg, filter, extend) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { page: pg || 1, pagecount: 1, limit: 20, total: 0, list: [] };
};

csp_p.prototype.detailContent = function (ids) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_p.prototype.searchContent = function (key, quick) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_p.prototype.playerContent = function (flag, id, vipFlags) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { parse: 1, url: id, header: {} };
};

module.exports = csp_p;
