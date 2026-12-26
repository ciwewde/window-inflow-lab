# 窗前有风

把平开窗从 30° 推到 60°，进风量也会翻倍吗？在下面这组尺寸和固定压差下，估算进风量只增加了约 30%。继续推到 90°，又增加约 7%。

![同一压差下五组开窗方式的估算进风量，平开 60 度已达到平开 90 度的 93.6%](./windows.svg)

这是一个用原生 JavaScript 写的开窗通风估算样例。可以把尺寸、开角和压差输入 [airflow.mjs](./airflow.mjs) 复算，不需要安装依赖或调用云端服务。计算代码、校验和图解均由 OpenAI Codex 辅助制作。

## 复算一个结果

将本仓库中的两个 mjs 文件放在同一目录。用 Node.js 18 或更新版本运行 `node check.mjs`，会先做断言检查，再打印以下五组结果。修改压差可以直接调用 `fiveCases(1.2)`。

| 窗型 | 开启角度 | 流量系数 | 有效面积 m² | 估算进风量 m³/h |
| --- | ---: | ---: | ---: | ---: |
| 平开窗 | 30° | 0.3954 | 0.427 | 1537 |
| 平开窗 | 60° | 0.5129 | 0.554 | 1994 |
| 平开窗 | 90° | 0.5478 | 0.592 | 2130 |
| 上悬窗 | 0° | 0.0000 | 0.000 | 0 |
| 上悬窗 | 30° | 0.4485 | 0.484 | 1744 |

默认固定净开口宽 0.9 m、高 1.2 m。室外比室内高 0.6 Pa，空气密度按 1.2 kg/m³ 计算，此时 √(2Δp / ρ) 恰好为 1 m/s。用有效面积乘 3,600 就得到表格最后一列，运算采用未四舍五入的原值。

```js
import {estimate} from './airflow.mjs';

const a = estimate('side', 60, 0.6);
const b = estimate('side', 60, 2.4);
console.log(a.volume.toFixed(1), b.volume.toFixed(1));
```

只把压差调到四倍，估算进风量变为原来的两倍。若压差为零，即使窗扇仍然打开，在这个模型下也没有净进风。

## 为什么同样是 30°，两种窗的数值不同

这里假设按铰链长度除以转动半径选择窗型系数。平开窗用 1.2 / 0.9，上悬窗用 0.9 / 1.2，分别落在两档。流量系数随角度增加，逐渐接近各自的上限。

- 流量系数由 Cd = Cmax × (1 − exp(−M θ)) 得到，θ 以度表示。有效面积为净开口面积乘 Cd。
- 进风量采用 Q = 3,600 × 有效面积 × √(2Δp / ρ)。
- 系数来自[英国教育部 BB101 配套的 Discharge coefficient calculator](https://www.gov.uk/government/publications/classvent-and-classcool-school-ventilation-design-tool)。流量公式见 [CIBSE Journal，2016 年 5 月，第 40 页式 (1)](https://www.cibsejournal.com/archive/PDFs/CIBSE-Journal-2016-05.pdf#page=40)。

**适用边界**　这些是假设风正对墙面、另有排风通道且压差保持不变的独立示例。闭窗按完全密封计算，跳过 0° 与 10° 之间系数需要外推的区间。未模拟真实流场、纱窗、侧壁、缝隙渗风、热浮力和五金限位。示例不能用于工程设计、安全校核或判断现场换气是否达标。

Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

## 三维演示适配

在相同计算模型上，适配一组指定尺寸的五场景竖屏短片参考价 299 元，可旋转窗扇、切换开角和调节压差的离线交互页参考价 499 元。只需给出窗型、净开口尺寸和比较角度。公开讨论请用示例参数，无须上传私人图纸、地址或联系方式。
