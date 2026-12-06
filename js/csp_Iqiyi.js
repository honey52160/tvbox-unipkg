/*
 * L0 增强骨架 — 由 tools/spider_jar2js/pipeline.py 自动生成
 * 源类: com.github.catvod.spider.Iqiyi
 * 模式: URL_ONLY(有真实端点，逻辑待读)
 * 反编译: jadx 1.5.6 + merge XOR 字符串解密（真实常量已内联）
 *
 * 解密出的真实 URL:
 *   https://pcw-api.iqiyi.com/video/video/videoinfowithuser/%s?agent_type=1&authcookie=&subkey=%s&subscribe=1
 *   https://pcw-api.iqiyi.com/albums/album/avlistinfo?aid=
 *   https://www.iqiyi.com/
 *   https://search.video.iqiyi.com/o?if=html5&pageNum=1&pos=1&pageSize=24&site=iqiyi&key=
 *
 * 解密出的关键常量（截取）:
 *   name
 *   , arrayList);     }      public String categoryContent(String str, String str2, boolean z, HashMap map) {         return 
 *   ;             String str8 = 
 *   ;             char c = 0;             String str9 = (String) list.get(0);             JsonObject asJsonObject = s.d(iqiyi.getJson(String.format(
 *   , str9, str9))).getAsJsonObject().getAsJsonObject(
 *   );             JsonObject asJsonObject2 = asJsonObject.getAsJsonObject(
 *   );             String strA = a(asJsonObject2.getAsJsonArray(
 *   ));             String strA2 = a(asJsonObject2.getAsJsonArray(
 *   ));             String asString = asJsonObject.get(
 *   ) == null ? 
 *    : asJsonObject.get(
 *   ).getAsJsonArray().get(0).getAsString();             int asInt = asJsonObject.get(
 *   ).getAsInt();             String asString2 = asJsonObject.get(
 *   ).getAsString();             String asString3 = asJsonObject.get(
 *   ).getAsString();             String str10 = asJsonObject.get(
 *   ).getAsString().split(
 *   )[0];             String strJoin = 
 *   ;             if (asInt == 1) {                 strJoin = asJsonObject.get(
 *   ).getAsString() + 
 *    + asJsonObject.get(
 *
 * Java 声明的方法: categoryContent, detailContent, getJson, homeContent, playerContent, searchContent
 */

function csp_Iqiyi() {
  this.cfg = '';
  this.extend = '';
}

csp_Iqiyi.prototype.init = function (cfg) { this.cfg = cfg || ''; };

csp_Iqiyi.prototype.homeContent = function (filter) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { class: [], filters: {} };
};

csp_Iqiyi.prototype.homeVideoContent = function () {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_Iqiyi.prototype.categoryContent = function (tid, pg, filter, extend) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { page: pg || 1, pagecount: 1, limit: 20, total: 0, list: [] };
};

csp_Iqiyi.prototype.detailContent = function (ids) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { list: [] };
};

csp_Iqiyi.prototype.searchContent = function (key, quick) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { list: [] };
};

csp_Iqiyi.prototype.playerContent = function (flag, id, vipFlags) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { parse: 1, url: id, header: {} };
};

module.exports = csp_Iqiyi;
