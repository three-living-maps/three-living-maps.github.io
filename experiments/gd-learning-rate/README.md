# 学习率不是“玄学”：一维线性回归的最小复现

配套《人工智能前沿与创新》课程的单页作业与领域地图节点 **D04 微积分与梯度下降**。

- 起点问题（D04 尚存问题）：步长（学习率）该怎么选？
- 对照节点：D12 特征与表示（为什么归一化会改变梯度下降）
- 记录入口：C04 学习率三档实验；证据分级：C05（本页实验为 **B 本组实测**，个人最小复现，组级复核仍待进行）
- 站点：<https://three-living-maps.github.io/#/domain> · <https://three-living-maps.github.io/#/ecology> · <https://three-living-maps.github.io/#/cognition>

## 问题

看视频时觉得“沿负梯度走”已经懂了，但用 NumPy 拟合 `y = 2x + 1` 时：

- `η = 0.1` 很顺利；
- `η = 1.0` 第 23 步 loss 越过 `1e9`；
- 把 `x` 乘 10、仍用 `η = 0.1`，第 6 步也发散。

同一个学习率，为什么有时行、有时炸？学习率不是单独的“经验数字”，而是相对于数据曲率的大小。

## 实验设置

- `x = np.linspace(0, 1, 50)`
- `y = 2x + 1 + ε`，`ε ~ N(0, 0.1²)`，随机种子 `7`
- 模型 `ŷ = wx + b`，全批量 MSE
- 初始化 `w = b = 0`，训练 300 步
- 只改变学习率或数据尺度；一次只改一个变量

| 条件 | η | 300 步后 loss | 结果 | 稳定上界 `2/λmax` |
|---|---:|---:|---|---:|
| x∈[0,1] | 0.01 | 0.0622 | 太慢（≈8×噪声下限） | 0.788 |
| x∈[0,1] | 0.1 | 0.00774 | 稳定 | 0.788 |
| x∈[0,1] | 1.0 | 第 23 步 >1e9 | 发散 | 0.788 |
| x×10 | 0.1 | 第 6 步 >1e9 | 发散 | 0.029 |
| z 标准化 | 0.1 | 0.00770 | 稳定 | 1.000 |

“噪声下限”约为 0.0077，是该数据上可达的最小 MSE。上表“第 N 步”指 loss 首次越过 `1e9` 的步数。

![loss 曲线](chart.svg)

## 为什么会有上界

记设计矩阵 `X = [x, 1]`，线性回归的 Hessian 为

```
H = (2/n) XᵀX
```

梯度下降的误差满足

```
e_{k+1} = (I − ηH) e_k
```

因此稳定的充要条件是每个特征方向都满足

```
|1 − ηλ_i| < 1   ⇔   0 < η < 2/λmax(H)
```

本实验：

- raw：`λmax = 2.5367`，上界 `0.7884`
- `x×10`：`λmax = 68.8430`，上界 `0.0291`
- z 标准化：`λmax = 2.0000`，上界 `1.0000`

这解释了反常：`x` 放大后，Hessian 的最大特征值变大，安全步长上界从 0.788 缩小到 0.029；原来的 0.1 已经越界。D04 的“步长怎么选”和 D12 的“归一化为什么改变梯度下降”由此接上。

参考：Goodfellow, Bengio & Courville, *Deep Learning* §8.2.1（Hessian 病态）；Ruder, *An overview of gradient descent optimization algorithms*；Boyd & Vandenberghe, *Convex Optimization* §9（稳定性与步长条件）。定理/教材推导为证据 A，本页实验为证据 B，视频/课程为证据 C。

## 复现

```bash
python -m pip install -r requirements.txt
python gd_experiment.py     # 重新生成 experiment_results.json
python make_chart.py        # 重新生成 chart.svg
```

输出中的 `final_loss`、`diverged_at`、Hessian 特征值和 `stable_lr_upper` 应稳定复现。

## 文件

- `gd_experiment.py`：数据、训练、Hessian 计算
- `experiment_results.json`：每步 loss 与汇总结果
- `make_chart.py`：根据结果画双面板 SVG
- `chart.svg`：报告中的 loss 曲线
