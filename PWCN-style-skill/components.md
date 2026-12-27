# PWCN 控件

所有功能页共用这一套。登录页、设置页、列表页使用同一套控件。

## 主按钮

```css
display: inline-flex;
align-items: center;
justify-content: center;
min-width: 8.5rem;
min-height: 2.45rem;
padding: 0 1.2rem;
border: 0;
border-radius: 999px;
background: #0285ff;
color: #fff;
font: inherit;
font-weight: 650;
```

悬停和聚焦：底改 `#0169cc`。用于登录、创建账号、保存、搜索提交、确认删除。

## 次按钮

透明或白底，墨色字，圆角 `999px`。页内「页面 / 讨论」属于这一类，最小高 `32px`，默认字色 `#5d5d5d`。

危险操作仍用主按钮尺寸，但先保证能找到；不要做成只有图标的小叉。

## 输入

```css
box-sizing: border-box;
width: 100%;
min-height: 2.45rem;
padding: 0 0.85rem;
border: 1px solid #d8d8dc;
border-radius: 12px;
background: #fff;
color: #0d0d0d;
font: inherit;
box-shadow: none;
```

聚焦：

```css
border-color: #0285ff;
box-shadow: 0 0 0 3px rgba(2, 133, 255, 0.16);
outline: none;
```

覆盖这些控件：`text`、`password`、`email`、`tel`、`search`、`number`、`url`、`date`、`file`、`textarea`、`select`，以及 **没有写 `type` 的 `input`**。很多旧表单的文本框不写 `type`，只写 `input[type="text"]` 会漏掉。

文本域同样 12px 圆角、白底、`1px solid #d8d8dc`，行高约 `1.6`。编辑器工具条与文本域拼在一起时，工具条上圆角 `12px 12px 0 0`。

搜索页里的搜索框用胶囊 `999px`，和页眉搜索同一家族。

## 表单

- 单列表单最大宽 `28rem`。窄于 `899px` 时拉满。
- 标签在上：`15px`、字重 600、下距 `0.35rem`。
- 字段间距约 `0.95rem`。
- 说明文字 `13px`、`#5d5d5d`、行高 `1.55`。
- 一组字段可放进白底 `16px` 圆角卡片，边 `1px solid #d8d8dc`，内边距约 `1rem`。
- 主提交在表单左下或字段下方，不要漂到右上角。

## 页签

设置页、搜索结果分类用胶囊页签，不要用旧式下划线页签。

- 默认：透明底，字 `#5d5d5d`，圆角 `999px`，内边距约 `0.35rem 0.8rem`
- 当前：底 `#e8f3ff`，字 `#0169cc`，字重 600
- 一排可换行，间距 `0.35rem`

## 卡片与列表行

列表页（全部页面、用户列表、链入页面、文件列表、分类成员）的每一项做成：

```css
margin: 0 0 0.4rem;
padding: 0.55rem 0.75rem;
border-radius: 12px;
background: #fff;
list-style: none;
```

外层列表去掉圆点和默认缩进。这些白卡片只用于**正文区**。侧栏导航保持透明底链接。

工具入口可以做成白底 `12px` 圆角卡片网格，内边距约 `0.85rem 1rem`。

搜索结果一条一张白卡片，圆角 `16px`，标题用强调蓝。

## 提示条

圆角 `16px`，内边距 `0.75rem 0.9rem`，`14px`。

| 种类 | 底 | 边 | 字 |
| --- | --- | --- | --- |
| 普通 / 警告 | `#ececee` 或白 | `#d8d8dc` | `#0d0d0d` |
| 错误 | `#fdecee` | `#f0c2c8` | `#8a1c2b` |
| 成功 | `#e8f6ee` | `#b7e0c6` | `#0f6b3c` |

## 表格

- 细线 `#d8d8dc`，不要斑马纹。
- 表头底 `#ececee`，字 `#0d0d0d`。
- 单元格内容保持可复制正文。
- 过宽时让表格自己横滑，不要改表结构。

## 正文链接

```css
color: #0285ff;
text-decoration: underline;
text-underline-offset: 0.16em;
text-decoration-color: rgba(2, 133, 255, 0.35);
```

悬停：字和线都改 `#0169cc`。已访问：`#0169cc`，仍带下划线。未创建：`#c4314b`。

导航、页签、按钮、侧栏链接去掉下划线，因为它们已经有底或位置信号。

## 账号菜单

- 触发器：人像图标，无边框。
- 菜单项：块级、`14px`、字重 600、圆角 `10px`、内边距 `0.5rem 0.7rem`。
- 悬停底 `#e2e2e5`。
- 点外面或 `Escape` 关闭。`ArrowDown` 打开并聚焦第一项。

## 图标

线框、圆角端点、描边约 `1.75`。页眉图标 `20×20`，热区 `36×36`。阅读类小图标 `12×12`，热区 `18×18`，颜色 `#b0b0b0`。

## 第三方控件库

若页面里有后加载的组件库，它的样式会盖过普通规则。处理时：

1. 先看计算后的样式，不要只看自己写的 CSS。
2. 用和组件库同级或更高的选择器覆盖布局，尤其是「输入和按钮必须同一行」这种结构。
3. 覆盖范围限制在主内容里，避免改到页眉按钮。

## 状态清单

每个可点控件都要有：默认、悬停、聚焦、当前/选中。禁用态降低对比，但仍能看出是控件。错误信息写在字段附近，不只靠红框。
