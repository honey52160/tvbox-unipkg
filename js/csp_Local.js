/*
 * L0 增强骨架 — 由 tools/spider_jar2js/pipeline.py 自动生成
 * 源类: com.github.catvod.spider.Local
 * 模式: STRUCT_ONLY(无内置端点，逻辑依赖 ext/外部)
 * 反编译: jadx 1.5.6 + merge XOR 字符串解密（真实常量已内联）
 *
 * 解密出的关键常量（截取）:
 *   ?do=local&path=
 *   ;         }         vVar.l(strA);         vVar.o(this.a.format(Long.valueOf(file.lastModified())));         vVar.p(file.isDirectory() ? 
 *    : 
 *   );         return vVar;     }      private static v b(String str, String str2) {         v vVar = new v();         vVar.e(
 *   );         vVar.j(str2);         vVar.k(str);         vVar.l(
 *   );         vVar.m(
 *   );         vVar.n(str + 
 *    + str2);         return vVar;     }      public static Object[] proxy(Map<String, String> map) {         byte[] byteArray;         String str = new String(Base64.decode(map.get(
 *   ), 8));         Object[] objArr = new Object[3];         objArr[0] = 200;         objArr[1] = 
 *   ;         Bitmap bitmapCreateVideoThumbnail = ThumbnailUtils.createVideoThumbnail(str, 1);         if (bitmapCreateVideoThumbnail == null) {             byteArray = Base64.decode(
 *   .split(
 *   )) {                 if (file.isDirectory()) {                     arrayList3.add(a(file));                 } else if (B.H(file.getName()) || file.getName().toLowerCase().endsWith(
 *   http
 *   本地文件
 *   ));         File[] fileArrListFiles = new File(
 *   ).listFiles();         if (fileArrListFiles == null) {             arrayList = new ArrayList();         } else {             List listAsList = Arrays.asList(
 *   , 
 *   yyyy/MM/dd HH:mm:ss
 *   apk
 *   /ebookmp4/
 *
 * Java 声明的方法: categoryContent, detailContent, homeContent, init, playerContent
 */

function csp_Local() {
  this.cfg = '';
  this.extend = '';
}

csp_Local.prototype.init = function (cfg) { this.cfg = cfg || ''; };

csp_Local.prototype.homeContent = function (filter) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { class: [], filters: {} };
};

csp_Local.prototype.homeVideoContent = function () {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_Local.prototype.categoryContent = function (tid, pg, filter, extend) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { page: pg || 1, pagecount: 1, limit: 20, total: 0, list: [] };
};

csp_Local.prototype.detailContent = function (ids) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { list: [] };
};

csp_Local.prototype.searchContent = function (key, quick) {
  // Java 侧未声明该方法，按 TVBox 默认行为返回空结果
  return { list: [] };
};

csp_Local.prototype.playerContent = function (flag, id, vipFlags) {
  // L0: 结构已还原、常量已解密，逻辑待翻译（见文件头注释）
  return { parse: 1, url: id, header: {} };
};

module.exports = csp_Local;
