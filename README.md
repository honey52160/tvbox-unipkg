# tvbox-unipkg

TVBox 通用源：商用 jar 逆向转换的 JS 爬虫集合（标准 TVBox 配置格式，任何 TVBox 客户端与影视仓 App 均可加载）。

## 加载地址

- 在线（推荐影视仓 App，自动走镜像）: `https://raw.githubusercontent.com/honey52160/tvbox-unipkg/main/config.json`
- 本地导入（api 为绝对 URL 版）: `config.local.json`

## 内容

- 站点 298 个（其中 csp_ 爬虫站 71 个），lives/parses 等字段与上游一致
- **自包含**：上游引用文件（引擎 js / 规则 / token / jar / 直播表）已全部内化，相对路径引用本 repo
- `js/`：145 个爬虫 JS
  - **L2 精修**（api 已切换为 js 引用，出真实数据）: csp_Douban, csp_Yinyuetai
  - **L0 增强骨架**（真实端点/常量已解密内联，逻辑待精修）: 其余 143 个
- 已精修站点的 api 为 `./js/csp_Xxx.js`；未精修站点保持 `csp_Xxx` + 顶层 spider（jar 骨架兜底）

## 生成流水线

`tools/spider_jar2js/pipeline.py`（jadx 反编译 + XOR 解密 + L0 生成）→
`tools/spider_jar2js/localize_upstream.py`（上游引用文件内化）→
人工精修 L2 → `tools/spider_jar2js/build_unipkg.py`（合成本 repo 内容）。
