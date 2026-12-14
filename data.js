window.MAPS_DATA = {
  "topic": {
    "title": "数学与算法基础",
    "intro": "我们以「机器学习为什么需要数学」为主线问题，研究「数学与算法基础」这一方向：领域地图回答需要学哪些数学、各解决什么；生态地图回答去哪里学、用什么练；认知地图回答怎么确认自己真的懂了。我们选择「监督学习」作为典型任务，以「图像分类」作为直观的应用举例，并把基本问题扩展到模型评估、损失函数、特征表示等相邻问题；模型训练的完整细节与深度数学推导暂不展开。"
  },
  "maps": {
    "domain": {
      "id": "domain",
      "name": "领域地图",
      "accent": "blue",
      "purpose": "整理选题的知识结构与能力要求：有哪些基本问题？需要学会什么？下方关系网络把 7 个基本问题、6 个核心概念、4 个方法与工具，以及生态地图中的工具与资源连成一张网。",
      "categoryNote": "分类：基本问题 / 核心概念 / 方法与工具 · 点击网络节点或卡片查看详情"
    },
    "ecology": {
      "id": "ecology",
      "name": "生态地图",
      "accent": "green",
      "purpose": "整理学习资源、工具与社区，以及它们与领域知识的关系：去哪里学？用什么练？谁在推动这个方向？",
      "categoryNote": "分类：学习资源 / 工具与社区"
    },
    "cognition": {
      "id": "cognition",
      "name": "认知地图",
      "accent": "amber",
      "purpose": "记录探索与判断的方法：怎样理解、比较和检验？把调研变成自己的判断，并留下认识修正。",
      "categoryNote": "分类：问题分析 / 学习规划 / 认识修正"
    }
  },
  "feedbackTargetOptions": [
    "全站",
    "领域地图",
    "生态地图",
    "认知地图",
    "更新记录"
  ],
  "feedbackTypes": [
    "内容错误",
    "解释不清",
    "来源问题",
    "使用问题",
    "其他建议",
    "编辑建议"
  ],
  "entries": [
    {
      "id": "domain:supervised-learning",
      "map": "domain",
      "category": "基本问题",
      "name": "监督学习：从数据到规律",
      "summary": "让计算机从「输入—答案」成对的数据中，学会对新输入做出判断。",
      "status": "待深入学习",
      "num": "D01",
      "short": "监督学习",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注「为什么从数据能学出规律」——泛化能力、假设与证据记录。"
        },
        {
          "role": "AI 工程师",
          "text": "关注「怎么训练、怎么评估、出错怎么排查」——数据管道、训练与测试。"
        },
        {
          "role": "AI 设计师",
          "text": "关注「这个能力能解决什么真实需求」——用监督学习做什么产品。"
        }
      ],
      "detail": {
        "basic": [
          "监督学习解决的核心问题是——给定一批已经知道答案的样本（输入 + 标签），如何让计算机自动学出一个从输入到答案的映射规则，从而对新输入做出合理判断。它是理解「机器为什么能学会」的起点。"
        ],
        "relation": "它是「数学与算法基础」的枢纽问题：学出映射的过程，本质上是用线性代数表示数据、用概率描述不确定性、用梯度下降找最优参数——数学和算法都在这里汇聚。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "用于学习监督学习的数据与参数如何用矩阵表示。"
          },
          {
            "to": "domain:probability",
            "reason": "用于学习监督学习的输出如何用概率描述不确定性。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "监督学习通过梯度下降学出映射，二者直接相关。"
          },
          {
            "to": "ecosystem:ng-ml-course",
            "reason": "吴恩达《机器学习》课程系统讲解监督学习。"
          },
          {
            "to": "domain:generalization",
            "reason": "监督学习学出映射后，必须用泛化能力检验它是否真的有用。"
          },
          {
            "to": "domain:overfitting",
            "reason": "过拟合是监督学习最常见的失败形态。"
          },
          {
            "to": "domain:loss-function",
            "reason": "监督学习需要损失函数来定义「错多少」。"
          },
          {
            "to": "domain:classification-regression",
            "reason": "监督学习按输出形态分为分类与回归两类任务。"
          }
        ],
        "sources": [
          {
            "label": "待核实 —— 本组尚未逐条核对教材与论文，以下说明为演示初稿。",
            "url": null
          }
        ],
        "understanding": "能解释「输入 → 标签 → 学习映射」的基本流程，但尚未独立实现一次完整训练。",
        "application": "应用举例：图像分类（判断图片是猫还是狗）就是监督学习的典型例子——在本图仅作为「数学如何落到具体任务」的说明，不作为独立核心条目。",
        "questions": "为什么「用数据学习」比「手写规则」更通用？什么情况下监督学习会失效？",
        "learningEntry": "从一个最小例子（如线性回归拟合一条直线）入手，理解「数据—模型—损失—优化」的闭环。"
      }
    },
    {
      "id": "domain:linear-algebra",
      "map": "domain",
      "category": "核心概念",
      "name": "线性代数：矩阵与向量",
      "summary": "数据与变换的基本语言——向量表示数据，矩阵表示变换。",
      "status": "待深入学习",
      "num": "D02",
      "short": "线性代数",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注矩阵变换的数学性质，这是理论推导与证明的基石。"
        },
        {
          "role": "AI 工程师",
          "text": "关注矩阵运算在代码里怎么高效实现（NumPy、GPU 加速）。"
        },
        {
          "role": "AI 设计师",
          "text": "了解即可——重点是能读懂数据的表示，不必亲手推导。"
        }
      ],
      "detail": {
        "basic": [
          "向量把「一个对象」表示成一列数字，矩阵把「一组对象」或「一种变换」表示成数字表格。计算机处理的数据（图片、文字、特征）都可以写成向量或矩阵，很多运算本质上就是矩阵乘法。"
        ],
        "relation": "它是「数学基础」的地基：几乎所有数据表示、模型计算、乃至「学习」本身（参数更新）都被写成矩阵运算。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "监督学习的数据与参数都用矩阵表示。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "梯度下降的每一步都是矩阵运算。"
          },
          {
            "to": "ecosystem:3b1b",
            "reason": "3Blue1Brown 的可视化视频直接帮助理解线性代数。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "NumPy 是把矩阵运算跑起来的实践工具。"
          },
          {
            "to": "domain:representation",
            "reason": "特征与表示最终都要写成向量或矩阵，才能进入模型。"
          },
          {
            "to": "domain:numerical-computing",
            "reason": "矩阵乘法在机器上怎样高效执行，是线性代数的工程侧。"
          }
        ],
        "sources": [
          {
            "label": "待核实（本组尚未逐一核对教材章节）。",
            "url": null
          }
        ],
        "understanding": "知道矩阵、向量的用途，但具体运算与几何意义尚不熟练。",
        "application": "",
        "questions": "矩阵乘法的几何意义是什么？为什么它能表示「变换」？",
        "learningEntry": "配合 3Blue1Brown「线性代数的本质」视频建立几何直觉，再动手做矩阵运算。"
      }
    },
    {
      "id": "domain:probability",
      "map": "domain",
      "category": "核心概念",
      "name": "概率与统计：不确定性",
      "summary": "用概率描述「不确定」，用统计从数据中估计规律。",
      "status": "待深入学习",
      "num": "D03",
      "short": "概率统计",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注概率建模与统计推断的假设，理解结论在什么条件下成立。"
        },
        {
          "role": "AI 工程师",
          "text": "关注概率方法在系统里的稳定性与误差处理。"
        },
        {
          "role": "AI 设计师",
          "text": "关注「不确定性」如何影响产品决策与可信度的表达。"
        }
      ],
      "detail": {
        "basic": [
          "现实数据总带噪声和随机性。概率论提供描述不确定性的语言（分布、期望、条件概率），统计学提供从有限样本推断总体规律的方法（估计、假设检验）。模型的输出（如「70% 是猫」）本质就是一个概率。"
        ],
        "relation": "它是「算法基础」的另一半：理解模型为什么这样判断、判断有多大把握，都靠概率与统计。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "监督学习常用概率框架建模。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "损失函数常由概率推导而来。"
          },
          {
            "to": "ecosystem:ng-ml-course",
            "reason": "吴恩达课程覆盖概率在机器学习中的角色。"
          },
          {
            "to": "domain:loss-function",
            "reason": "交叉熵等损失函数来自概率与信息论的解释。"
          },
          {
            "to": "domain:unsupervised-learning",
            "reason": "无监督学习常用概率模型描述数据分布。"
          }
        ],
        "sources": [
          {
            "label": "待核实（本组尚未逐一核对教材章节）。",
            "url": null
          }
        ],
        "understanding": "能说出概率在模型中的大致用途，具体推导尚不熟练。",
        "application": "",
        "questions": "为什么模型输出的是「概率分布」而不是「一个确定答案」？",
        "learningEntry": "先理解条件概率与最大似然估计的基本思想。"
      }
    },
    {
      "id": "domain:gradient-descent",
      "map": "domain",
      "category": "核心概念",
      "name": "微积分与梯度下降：优化的核心",
      "summary": "梯度告诉「往哪调整参数能让误差变小」，梯度下降据此一步步逼近最优。",
      "status": "待深入学习",
      "num": "D04",
      "short": "梯度下降",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注优化为什么收敛、在什么条件下成立、有没有更好的优化理论。"
        },
        {
          "role": "AI 工程师",
          "text": "关注实现与调参、训练失败时如何排查，是工程里的高频环节。"
        },
        {
          "role": "AI 设计师",
          "text": "关注优化目标如何与真实需求对齐——损失函数该选什么。"
        }
      ],
      "detail": {
        "basic": [
          "训练模型 = 让「误差（损失函数）」尽可能小。微积分里的导数/梯度给出误差变化最快的方向，梯度下降算法沿着「负梯度」方向反复微调参数，直到误差不再明显下降。这是绝大多数「学习」算法的共同引擎。"
        ],
        "relation": "它是把前面所有数学串起来的「发动机」：线性代数负责表示，概率负责定义损失，梯度下降负责优化。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "梯度用矩阵运算计算。"
          },
          {
            "to": "domain:probability",
            "reason": "损失函数由概率定义。"
          },
          {
            "to": "domain:supervised-learning",
            "reason": "监督学习的训练过程就是梯度下降。"
          },
          {
            "to": "cognition:compare-methods",
            "reason": "为「如何比较两种优化方法」提供具体案例。"
          },
          {
            "to": "domain:loss-function",
            "reason": "梯度下降优化的对象就是损失函数。"
          },
          {
            "to": "domain:training-pipeline",
            "reason": "梯度下降是训练流程中的优化引擎。"
          },
          {
            "to": "ecosystem:3b1b",
            "reason": "3Blue1Brown 的微积分系列可帮助建立导数与梯度的直观理解。"
          },
          {
            "to": "domain:numerical-computing",
            "reason": "梯度下降的每一步都是批量矩阵运算，写法直接决定训练速度。"
          }
        ],
        "sources": [
          {
            "label": "待核实（本组尚未逐一核对教材章节）。",
            "url": null
          }
        ],
        "understanding": "能说出梯度下降的直观思想，具体推导与实现待学。",
        "application": "",
        "questions": "为什么沿「负梯度」走能让损失变小？步长（学习率）该怎么选？",
        "learningEntry": "用一个一元函数手动做几次梯度下降，直观感受「沿坡下降」。"
      }
    },
    {
      "id": "domain:data-annotation",
      "map": "domain",
      "category": "方法与工具",
      "name": "数据与标注：数据准备",
      "summary": "监督学习需要「带答案」的数据，标注与数据质量决定学习上限。",
      "status": "待核实",
      "num": "D05",
      "short": "数据与标注",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注数据偏差对结论的影响、样本的统计代表性。"
        },
        {
          "role": "AI 工程师",
          "text": "关注标注流程、质量检查与数据管道。"
        },
        {
          "role": "AI 设计师",
          "text": "关注标注成本、用户体验、数据隐私与伦理。"
        }
      ],
      "detail": {
        "basic": [
          "监督学习需要成对的「输入 + 标签」，标注就是把标签附加到数据上的过程。数据质量、标注一致性、数据规模，直接决定模型能学到什么。"
        ],
        "relation": "它是「从数学到落地」的一环：再好的算法，没有干净、带标注的数据也学不出东西。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "监督学习以带标注的数据为前提。"
          },
          {
            "to": "ecosystem:kaggle",
            "reason": "Kaggle 提供大量已标注的公开数据集。"
          },
          {
            "to": "domain:train-val-test",
            "reason": "数据划分的质量取决于数据来源与标注一致性。"
          },
          {
            "to": "domain:overfitting",
            "reason": "数据量不足或标注噪声会加重过拟合。"
          },
          {
            "to": "domain:representation",
            "reason": "标注与原始数据决定了可以构造哪些特征。"
          }
        ],
        "sources": [
          {
            "label": "待核实 —— 本组尚未逐条核对教材与工具文档。",
            "url": null
          }
        ],
        "understanding": "理解标注的基本概念与重要性，尚未实际参与过完整的数据标注流程。",
        "application": "",
        "questions": "数据量、数据质量、标注质量，哪个对结果影响更大？",
        "learningEntry": "从公开数据集入手，了解标注格式后再尝试标注少量数据。"
      }
    },
    {
      "id": "domain:course-path",
      "map": "domain",
      "category": "方法与工具",
      "name": "能力与课程路径",
      "summary": "为了沿某方向成长，需要什么能力、哪些课程、学完能做什么。",
      "status": "待核实",
      "num": "D06",
      "short": "能力与课程",
      "role": "AI 设计师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "对照数理基础、人工智能核心理论、科研训练等要求选课。"
        },
        {
          "role": "AI 工程师",
          "text": "对照计算系统、智能系统实现、部署优化与项目推进等要求选课。"
        },
        {
          "role": "AI 设计师",
          "text": "对照人本问题发现、人机协同设计、工程原型与价值判断等要求选课。"
        }
      ],
      "detail": {
        "basic": [
          "课程关联帮助回答：为了沿某个方向成长，我需要形成什么能力？哪些课程帮助我？学完之后可以尝试什么？按「培养要求 → 具体能力 → 课程内容 → 概念或工具 → 后续实践」的顺序组织。"
        ],
        "relation": "它是领域地图的「学习路径」出口，把前面的概念、方法、工具和「以后在哪里学」串起来，呼应三条成长路线。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "「数理基础」这条能力线包含线性代数。"
          },
          {
            "to": "domain:supervised-learning",
            "reason": "「核心理论」这条能力线以监督学习为代表。"
          },
          {
            "to": "domain:training-pipeline",
            "reason": "「工程实现」能力线对应完整的训练流程。"
          }
        ],
        "sources": [
          {
            "label": "待核实 —— 培养方案、课程大纲与教师说明尚未核对，课程名称不得仅凭课名猜测。",
            "url": null
          }
        ],
        "understanding": "框架已建立，但本校真实课程尚未填入，全部标「待核实」。",
        "application": "",
        "questions": "本校培养方案对「数学与算法基础」方向的具体能力要求是什么？",
        "learningEntry": "对照本校培养方案与课程大纲，按三条路线分别补充真实课程名称。",
        "framework": {
          "title": "填写框架",
          "items": [
            "科学家取向：数理基础 → 人工智能核心理论 → 科研训练（对应课程待核实）",
            "工程师取向：计算系统 → 智能系统实现 → 部署优化与项目推进（对应课程待核实）",
            "设计师取向：人本问题发现 → 人机协同设计 → 工程原型与价值判断（对应课程待核实）"
          ],
          "note": "由小组按真实情况填写；允许暂未填写，不虚构经历。"
        }
      }
    },
    {
      "id": "domain:generalization",
      "map": "domain",
      "category": "基本问题",
      "name": "模型评估与泛化：训练得好，不等于用得好",
      "summary": "训练集上的好成绩只能说明模型记住了这些样本；泛化才说明它学到了可迁移的规律。",
      "status": "待深入学习",
      "num": "D07",
      "short": "模型评估",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注泛化误差的来源、假设空间与统计学习理论。"
        },
        {
          "role": "AI 工程师",
          "text": "关注数据划分、交叉验证、线上监控与回滚。"
        },
        {
          "role": "AI 设计师",
          "text": "关注模型在真实场景里出错时，产品如何提示与兜底。"
        }
      ],
      "detail": {
        "basic": [
          "模型在训练数据上表现好，只代表它拟合了这批样本。真正关心的是它在没见过的数据上是否仍然可靠，这种能力叫泛化。评估就是用模型没参与训练的数据去检验它，而不是让训练集给自己打分。"
        ],
        "relation": "它把「监督学习」从「能不能拟合」推进到「可不可信」，并把概率统计、数据划分、评估指标与过拟合等条目串在一起。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "监督学习学出映射后，必须评估它能否泛化。"
          },
          {
            "to": "domain:train-val-test",
            "reason": "数据划分是评估泛化最直接的方法。"
          },
          {
            "to": "domain:metrics",
            "reason": "泛化能力最终要用具体指标度量。"
          },
          {
            "to": "domain:overfitting",
            "reason": "过拟合是泛化失败的典型形态。"
          },
          {
            "to": "domain:training-pipeline",
            "reason": "评估是训练流程中的固定环节。"
          },
          {
            "to": "ecosystem:kaggle",
            "reason": "Kaggle 的公开数据与评测方式可用于练习评估。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（训练误差与泛化误差的区别）；具体教材、章节与页码待核实。",
            "url": null
          }
        ],
        "understanding": "能说出训练集与测试集的区别，尚未独立设计并完成一次完整评估。",
        "application": "",
        "questions": "为什么不能只看训练准确率？测试集反复用来调参，为什么会让评估失真？",
        "learningEntry": "拿一份公开数据做一次训练/测试划分，分别记录两个误差，观察差距。"
      }
    },
    {
      "id": "domain:overfitting",
      "map": "domain",
      "category": "基本问题",
      "name": "过拟合与欠拟合：模型为什么会「背答案」或「学不会」",
      "summary": "模型太复杂会记住噪声，太简单又抓不住规律；泛化就是在这两端之间取舍。",
      "status": "待深入学习",
      "num": "D08",
      "short": "过拟合",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注模型容量、样本复杂度与泛化界。"
        },
        {
          "role": "AI 工程师",
          "text": "关注早停、正则化、数据增强等可操作手段。"
        },
        {
          "role": "AI 设计师",
          "text": "关注「模型在某类用户上总出错」是否意味着数据覆盖不足。"
        }
      ],
      "detail": {
        "basic": [
          "过拟合是训练表现好、新数据表现差，常见原因是模型相对数据太复杂，把噪声也学了进去；欠拟合是连训练数据都学不好，常见原因是模型太简单、特征不足或训练不充分。二者不是非黑即白，而是一条连续的复杂度曲线。"
        ],
        "relation": "它是「模型评估与泛化」的反面证据，也把数据量、特征表示、正则化与训练流程连接起来。",
        "related": [
          {
            "to": "domain:generalization",
            "reason": "过拟合是泛化能力变差的典型原因。"
          },
          {
            "to": "domain:bias-variance",
            "reason": "偏差—方差框架解释了过拟合与欠拟合的来源。"
          },
          {
            "to": "domain:data-annotation",
            "reason": "数据量不足或标注噪声会加重过拟合。"
          },
          {
            "to": "domain:supervised-learning",
            "reason": "过拟合是监督学习训练中必须识别的问题。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（过拟合、欠拟合与模型复杂度）；具体教材与章节待核实。",
            "url": null
          }
        ],
        "understanding": "能说出两种失败形态的直观区别，尚未亲手复现过一条过拟合曲线。",
        "application": "",
        "questions": "数据越多就越不会过拟合吗？怎么区分「过拟合」与「数据分布变了」？",
        "learningEntry": "用同一个模型分别训练到很复杂与很简单，比较训练误差和验证误差的差距。"
      }
    },
    {
      "id": "domain:loss-function",
      "map": "domain",
      "category": "基本问题",
      "name": "损失函数：怎样用数学定义「预测错了」",
      "summary": "把「错多少」写成一个可优化的数，模型才知道该往哪个方向改。",
      "status": "待深入学习",
      "num": "D09",
      "short": "损失函数",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注损失函数的假设与统计解释（例如最大似然）。"
        },
        {
          "role": "AI 工程师",
          "text": "关注损失实现、数值稳定性与训练是否收敛。"
        },
        {
          "role": "AI 设计师",
          "text": "关注损失目标与真实业务目标是否一致。"
        }
      ],
      "detail": {
        "basic": [
          "损失函数把预测值与真实答案的差距压缩成一个数值。回归常用均方误差，分类常用交叉熵。训练的过程，就是寻找一组参数，让训练数据上的平均损失尽可能小。"
        ],
        "relation": "它是「概率」「微积分」「梯度下降」之间的接口：概率帮助我们说明为什么选这个损失，微积分给出下降方向，梯度下降负责执行。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "监督学习的训练目标由损失函数定义。"
          },
          {
            "to": "domain:probability",
            "reason": "交叉熵等损失可以从概率与最大似然的角度解释。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "梯度下降沿着损失函数的负梯度更新参数。"
          },
          {
            "to": "domain:classification-regression",
            "reason": "分类与回归通常搭配不同的损失函数。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "可以用 NumPy 手写并验证损失函数的计算。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（均方误差、交叉熵）；具体教材、章节与推导待核实。",
            "url": null
          }
        ],
        "understanding": "能说出损失是「误差的数值化」，交叉熵的具体形式尚需学习。",
        "application": "",
        "questions": "为什么分类任务常用交叉熵，而不是直接优化准确率？损失低就一定代表业务效果好么？",
        "learningEntry": "用 NumPy 手写均方误差，再对一条直线拟合做几次参数更新。"
      }
    },
    {
      "id": "domain:classification-regression",
      "map": "domain",
      "category": "基本问题",
      "name": "分类与回归：预测标签，还是预测数值",
      "summary": "输出离散类别叫分类，输出连续数值叫回归；任务形态不同，损失与指标也不同。",
      "status": "待深入学习",
      "num": "D10",
      "short": "分类与回归",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注不同任务背后的概率假设与可辨识性。"
        },
        {
          "role": "AI 工程师",
          "text": "关注输出层、损失函数与评估指标的具体搭配。"
        },
        {
          "role": "AI 设计师",
          "text": "关注「预测什么」如何影响产品交互与用户预期。"
        }
      ],
      "detail": {
        "basic": [
          "分类预测样本属于哪一类（例如猫/狗、正常/异常），回归预测一个连续数值（例如房价、温度）。分类常输出各类别的概率，再取最大或按阈值判定；回归直接输出数值。二者的输出空间不同，损失函数与评估指标也应不同。"
        ],
        "relation": "它把抽象的「监督学习」拆成两类具体任务，并决定后面选哪种损失、哪种指标；图像分类只是分类任务的一个应用举例。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "分类与回归是监督学习的两种基本任务形态。"
          },
          {
            "to": "domain:loss-function",
            "reason": "不同任务形态需要选择匹配的损失函数。"
          },
          {
            "to": "domain:metrics",
            "reason": "分类与回归使用不同的评估指标。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（分类与回归任务的区别）；具体教材与章节待核实。",
            "url": null
          }
        ],
        "understanding": "能区分两类任务的输出，尚未比较过同一数据上两种建模方式。",
        "application": "",
        "questions": "把回归问题强行当分类做，会丢失什么？分类输出概率后，阈值该怎么定？",
        "learningEntry": "找一份同时包含类别标签与数值标签的数据，分别做一次分类与回归。"
      }
    },
    {
      "id": "domain:unsupervised-learning",
      "map": "domain",
      "category": "基本问题",
      "name": "无监督学习：没有标签时，机器能学到什么",
      "summary": "没有标准答案，也能从数据中发现分组、低维结构与异常。",
      "status": "待深入学习",
      "num": "D11",
      "short": "无监督学习",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注聚类与降维的目标函数、假设与可解释性。"
        },
        {
          "role": "AI 工程师",
          "text": "关注大规模数据的相似度计算与工程实现。"
        },
        {
          "role": "AI 设计师",
          "text": "关注用户分群、内容组织等「没有标签」的产品问题。"
        }
      ],
      "detail": {
        "basic": [
          "无监督学习不使用人工标签，常见任务是聚类（把相似样本分到一组）、降维（用更少的维度保留主要结构）与密度估计（描述数据分布）。它常被用于探索数据、压缩表示，或为后续监督学习准备特征。"
        ],
        "relation": "它补上「没有答案」这一半问题，与概率统计、线性代数（降维）和特征表示直接相连，也提醒我们监督学习只是机器学习的一部分。",
        "related": [
          {
            "to": "domain:probability",
            "reason": "无监督学习常用概率模型描述数据分布。"
          },
          {
            "to": "domain:linear-algebra",
            "reason": "降维与相似度计算都依赖向量和矩阵运算。"
          },
          {
            "to": "domain:representation",
            "reason": "无监督方法常被用来学习数据的低维表示。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（聚类、降维与密度估计）；具体算法与出处待核实。",
            "url": null
          }
        ],
        "understanding": "知道无监督学习「不用标签」，对具体算法与评价方式尚不了解。",
        "application": "",
        "questions": "没有标签时，怎么判断聚类结果「好不好」？降维丢掉的信息会不会正好是有用的？",
        "learningEntry": "用一份不带标签的数据做一次聚类，观察分组是否与直觉一致。"
      }
    },
    {
      "id": "domain:representation",
      "map": "domain",
      "category": "基本问题",
      "name": "特征与表示：数据该以什么形式进入模型",
      "summary": "模型看到的不是「猫」或「一句话」，而是被编码成的向量、矩阵与特征。",
      "status": "待深入学习",
      "num": "D12",
      "short": "特征与表示",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注表示的可分性、不变性与理论保证。"
        },
        {
          "role": "AI 工程师",
          "text": "关注特征工程、归一化、嵌入与数据管道。"
        },
        {
          "role": "AI 设计师",
          "text": "关注输入形式如何影响可用性、公平性与隐私。"
        }
      ],
      "detail": {
        "basic": [
          "原始数据（像素、文本、表格）要先转成数值表示，模型才能计算。选择哪些特征、如何缩放、如何把类别或文本编码成向量，都会影响模型能学到什么。表示得好，简单模型也可能有效；表示得差，复杂模型也难救。"
        ],
        "relation": "它把线性代数里的向量与矩阵同真实数据接上，是数据标注、无监督学习与模型效果之间的桥梁，也是「数学如何落到数据」的第一站。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "向量与矩阵是数据表示的基本语言。"
          },
          {
            "to": "domain:data-annotation",
            "reason": "原始数据与标注质量决定了可以构造哪些特征。"
          },
          {
            "to": "domain:unsupervised-learning",
            "reason": "无监督学习常用来发现数据的低维表示。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "NumPy 是把数据组织成数组并做特征运算的常用工具。"
          }
        ],
        "sources": [
          {
            "label": "机器学习与特征工程的通行内容；具体教材、工具文档与章节待核实。",
            "url": null
          }
        ],
        "understanding": "知道数据要转成数值，尚未系统比较过不同表示对结果的影响。",
        "application": "",
        "questions": "特征越多一定越好吗？为什么归一化会改变梯度下降的表现？",
        "learningEntry": "对同一份数据做两种不同编码，比较模型效果的差异。"
      }
    },
    {
      "id": "domain:train-val-test",
      "map": "domain",
      "category": "核心概念",
      "name": "训练集、验证集与测试集：怎样诚实地评估",
      "summary": "训练集负责学，验证集负责选，测试集只在最后用一次。",
      "status": "待深入学习",
      "num": "D13",
      "short": "数据划分",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注划分方式对结论有效性的影响（例如数据泄漏）。"
        },
        {
          "role": "AI 工程师",
          "text": "关注划分脚本、交叉验证与版本管理。"
        },
        {
          "role": "AI 设计师",
          "text": "关注评估结果如何被解释给非技术同伴。"
        }
      ],
      "detail": {
        "basic": [
          "训练集用于拟合参数，验证集用于选择模型和调超参数，测试集只在最终评估时使用，用来模拟「没见过的数据」。如果反复用测试集调参，测试结果就会被间接「学进去」，不再诚实。数据划分还要避免泄漏：同一来源的样本不应同时出现在训练与测试中。"
        ],
        "relation": "它是「模型评估与泛化」的具体操作方法，把数据标注、评估指标与过拟合串成一条可执行的评估链。",
        "related": [
          {
            "to": "domain:generalization",
            "reason": "划分数据是为了估计模型在未见数据上的表现。"
          },
          {
            "to": "domain:metrics",
            "reason": "不同集合上的指标要分开记录和解释。"
          },
          {
            "to": "domain:overfitting",
            "reason": "验证集与测试集的差距能暴露过拟合。"
          },
          {
            "to": "domain:data-annotation",
            "reason": "划分前要检查数据来源与标注一致性。"
          },
          {
            "to": "domain:training-pipeline",
            "reason": "数据划分是训练流程的固定步骤。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（训练/验证/测试划分、数据泄漏）；具体教材与章节待核实。",
            "url": null
          }
        ],
        "understanding": "知道三种集合的用途，尚未处理过真实数据中的泄漏问题。",
        "application": "",
        "questions": "数据很少时怎么办？交叉验证和一次性划分各有什么代价？",
        "learningEntry": "为一组数据写一个可复现的划分脚本，并记录每份数据的来源。"
      }
    },
    {
      "id": "domain:metrics",
      "map": "domain",
      "category": "核心概念",
      "name": "评估指标：准确率、精确率与召回率",
      "summary": "同一个模型，换一个指标，结论可能完全不同。",
      "status": "待深入学习",
      "num": "D14",
      "short": "评估指标",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注指标背后的统计含义与置信区间。"
        },
        {
          "role": "AI 工程师",
          "text": "关注指标实现、阈值选择与线上监控。"
        },
        {
          "role": "AI 设计师",
          "text": "关注指标与用户价值是否一致（漏报和误报哪个更伤）。"
        }
      ],
      "detail": {
        "basic": [
          "准确率是预测正确的比例；精确率是「预测为正的样本里真正为正」的比例；召回率是「真正为正的样本里被找出来」的比例。类别不平衡时，准确率可能很高却没有实际价值，需要结合精确率、召回率、F1 或混淆矩阵一起看。"
        ],
        "relation": "它把「评估」落到可计算的度量上，也把概率输出、判定阈值与业务目标连起来；指标选错，优化方向就会错。",
        "related": [
          {
            "to": "domain:generalization",
            "reason": "指标是衡量泛化表现的具体尺度。"
          },
          {
            "to": "domain:train-val-test",
            "reason": "指标必须在正确的数据划分上计算。"
          },
          {
            "to": "domain:classification-regression",
            "reason": "分类与回归需要不同的指标。"
          },
          {
            "to": "ecosystem:kaggle",
            "reason": "Kaggle 竞赛会明确指定评测指标。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（混淆矩阵、精确率、召回率与 F1）；具体教材与章节待核实。",
            "url": null
          }
        ],
        "understanding": "能说出三个指标的定义，尚未在类别不平衡数据上实际比较过。",
        "application": "",
        "questions": "医疗筛查与垃圾邮件过滤，应该分别更看重精确率还是召回率？阈值变化如何同时影响两者？",
        "learningEntry": "用一份不平衡数据计算混淆矩阵与三个指标，比较它们给出的结论。"
      }
    },
    {
      "id": "domain:bias-variance",
      "map": "domain",
      "category": "核心概念",
      "name": "偏差、方差与正则化：模型复杂度怎么权衡",
      "summary": "偏差高会欠拟合，方差高会过拟合；正则化用一点偏差换更小的方差。",
      "status": "待深入学习",
      "num": "D15",
      "short": "偏差与方差",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注偏差—方差分解的假设与适用范围。"
        },
        {
          "role": "AI 工程师",
          "text": "关注 L1/L2、早停、dropout 等正则化手段的代价。"
        },
        {
          "role": "AI 设计师",
          "text": "关注「简单可解释」与「准确但复杂」之间的产品取舍。"
        }
      ],
      "detail": {
        "basic": [
          "偏差衡量模型系统性偏离真实规律的程度，方差衡量模型对训练数据扰动的敏感程度。模型越复杂，方差通常越大；正则化通过惩罚过大的参数或限制模型自由度，用少量偏差换取更小的方差，从而提升泛化。"
        ],
        "relation": "它给「过拟合与欠拟合」提供理论语言，也连接概率统计与优化；正则化是训练流程里常见的开关。",
        "related": [
          {
            "to": "domain:overfitting",
            "reason": "高方差对应过拟合，是正则化要缓解的问题。"
          },
          {
            "to": "domain:probability",
            "reason": "偏差—方差分解来自对误差的统计分解。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "正则项会改变优化的目标函数与梯度。"
          }
        ],
        "sources": [
          {
            "label": "机器学习教材的通行内容（偏差—方差权衡、L1/L2 正则化）；具体推导与出处待核实。",
            "url": null
          }
        ],
        "understanding": "能说出「高偏差欠拟合、高方差过拟合」的直觉，尚未做过分解放实验。",
        "application": "",
        "questions": "正则化系数越大越好吗？为什么 L1 常被说成能产生稀疏解？",
        "learningEntry": "在同一模型上调节正则化强度，观察训练误差与验证误差如何一起变化。"
      }
    },
    {
      "id": "domain:training-pipeline",
      "map": "domain",
      "category": "方法与工具",
      "name": "训练流程：从数据到可用模型",
      "summary": "定任务 → 备数据 → 选模型与损失 → 训练 → 评估 → 调参 → 记录。",
      "status": "待深入学习",
      "num": "D16",
      "short": "训练流程",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注每一步的假设是否成立、结果是否可复现。"
        },
        {
          "role": "AI 工程师",
          "text": "关注流水线、自动化、版本与部署。"
        },
        {
          "role": "AI 设计师",
          "text": "关注失败时如何回退、如何向用户解释。"
        }
      ],
      "detail": {
        "basic": [
          "一个可复现的训练流程通常包括：明确任务与指标、准备并划分数据、选择模型与损失函数、用优化算法训练、在验证集上调参、在测试集上做最终评估，最后记录配置与结果。流程的价值在于减少「只改一个地方却不知道哪里变了」的混乱。"
        ],
        "relation": "它把领域地图里的问题、概念与工具串成一条可执行路径，也是「能力与课程路径」的实践出口。",
        "related": [
          {
            "to": "domain:data-annotation",
            "reason": "数据准备与标注是流程的起点。"
          },
          {
            "to": "domain:generalization",
            "reason": "流程中的评估环节用于检验泛化。"
          },
          {
            "to": "domain:train-val-test",
            "reason": "数据划分决定了评估是否诚实。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "优化算法是训练环节的引擎。"
          },
          {
            "to": "domain:experiment-record",
            "reason": "流程跑完后需要留下可复现的记录。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "NumPy 可用于实现最小训练闭环。"
          },
          {
            "to": "ecosystem:kaggle",
            "reason": "Kaggle Notebook 提供了现成的训练与评估环境。"
          }
        ],
        "sources": [
          {
            "label": "机器学习工程实践的通行流程；具体教材、课程与工具文档待核实。",
            "url": null
          }
        ],
        "understanding": "能复述流程的各个环节，尚未独立跑通一次端到端训练。",
        "application": "",
        "questions": "哪一步最容易被跳过，却最影响结论？小数据集也需要完整流程吗？",
        "learningEntry": "用 NumPy 或课程代码跑通一次「划分—训练—评估—记录」的最小闭环。"
      }
    },
    {
      "id": "domain:experiment-record",
      "map": "domain",
      "category": "方法与工具",
      "name": "实验记录与复现：让结果可被检验",
      "summary": "记下数据、代码、参数与随机种子，别人才可能复现，自己才可能解释。",
      "status": "待深入学习",
      "num": "D17",
      "short": "实验复现",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注实验设计、对照条件与结论边界。"
        },
        {
          "role": "AI 工程师",
          "text": "关注配置管理、随机种子与结果归档。"
        },
        {
          "role": "AI 设计师",
          "text": "关注如何把一次实验结果讲清楚，而不是只展示最好看的一张图。"
        }
      ],
      "detail": {
        "basic": [
          "训练结果会受数据版本、代码、超参数、随机种子与硬件影响。把配置、指标、曲线与结论记录下来，才能区分「方法有效」与「碰巧跑出好结果」，也方便未来复查。"
        ],
        "relation": "它把领域地图的「训练流程」与认知地图的「证据分级」「认识修正」接上，是「活地图」持续更新的证据来源。",
        "related": [
          {
            "to": "domain:training-pipeline",
            "reason": "实验记录是训练流程的最后一步，也是下一次迭代的起点。"
          },
          {
            "to": "domain:generalization",
            "reason": "只有可复现的评估，才能判断泛化结论是否可信。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "学习率等优化参数需要通过实验记录来比较。"
          },
          {
            "to": "cognition:evidence-grading",
            "reason": "实验记录是「B 级证据（本组实测）」的主要来源。"
          },
          {
            "to": "cognition:lr-experiment",
            "reason": "学习率实验完成后，结果应记录在这里。"
          }
        ],
        "sources": [
          {
            "label": "实验记录与可复现研究的通行做法；具体规范与工具待核实。",
            "url": null
          }
        ],
        "understanding": "知道要记录配置，尚未形成固定的实验记录模板。",
        "application": "",
        "questions": "只记录最终指标够不够？随机种子为什么会影响结论？",
        "learningEntry": "为下一次训练建一个记录模板：数据版本、代码、参数、指标、曲线、结论、待验证问题。"
      }
    },
    {
      "id": "domain:numerical-computing",
      "map": "domain",
      "category": "核心概念",
      "name": "数值计算与性能：向量化",
      "summary": "同一段数学，写成循环还是数组运算，速度可差千倍——差别在数据怎么放、循环由谁执行。",
      "status": "待深入学习",
      "num": "D18",
      "short": "数值计算",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注数值误差、算法复杂度与可复现性，判断结论在什么精度下成立。"
        },
        {
          "role": "AI 工程师",
          "text": "关注向量化、dtype、内存布局与编译内核，是训练提速与排查性能问题的高频环节。"
        },
        {
          "role": "AI 设计师",
          "text": "了解即可——重点是知道「写法会影响成本与响应速度」，不必亲手调优。"
        }
      ],
      "detail": {
        "basic": [
          "同一段数学（如矩阵乘法），在 Python 里可以写成三重循环，也可以写成 A @ B；结果相同，耗时却可能相差上千倍。差别不在数学，而在数据怎么放、循环由谁执行：NumPy 数组是同类型、连续内存的 ndarray，循环由预编译的 C/Fortran 内核（BLAS/LAPACK）完成；Python 原生 list 里的每个数都是独立对象，循环每一步都要经过解释器拆箱、类型检查与函数调用。",
          "向量化（vectorization）就是把「对每个元素做同一件事」写成数组整体运算，让循环下沉到编译代码；广播（broadcasting）让不同形状的数组按规则对齐，避免手写复制。二者是 NumPy 性能的两条腿，也是「纸上的线性代数」与「机器上的线性代数」之间的桥。"
        ],
        "relation": "它补上了 D02 线性代数与 E04 NumPy 之间缺失的一层：线性代数说明矩阵乘法是什么，数值计算说明它在机器上怎样被高效执行。没有这一层，「矩阵在代码里就是数组」只是一句口号；有了它，才能解释为什么写法会带来数量级的性能差，也才能理解梯度下降里的批量矩阵运算为何可行。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "矩阵、向量在机器上对应 ndarray：同型、连续、可按块运算。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "梯度下降的每次参数更新都是批量矩阵运算，向量化写法直接决定训练速度。"
          },
          {
            "to": "domain:representation",
            "reason": "特征写成向量/矩阵后，能否高效计算取决于 dtype 与内存布局。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "NumPy 是这一层的标准实现；本组用 A @ B 与 np.dot 做了三档计时。"
          },
          {
            "to": "cognition:matmul-experiment",
            "reason": "300×300 矩阵乘三写法实验记录了本组对这一层的实测证据。"
          }
        ],
        "sources": [
          {
            "label": "NumPy 官方文档：What is NumPy?（Why is NumPy fast?）",
            "url": "https://numpy.org/doc/stable/user/whatisnumpy.html"
          },
          {
            "label": "NumPy 官方文档：Broadcasting",
            "url": "https://numpy.org/doc/stable/user/basics.broadcasting.html"
          },
          {
            "label": "本组实验：300×300 矩阵乘三写法计时与旋转矩阵验证（2026-12-14，见 C06）",
            "url": null
          }
        ],
        "understanding": "已用 300×300 矩阵乘实测三种写法：纯 Python 三重循环 0.9179 s、逐行 np.dot 0.0022 s、A @ B 0.00068 s（约 1356×）；旋转矩阵 R(90°)@v 误差 6e-17。能解释「同型连续内存 + 预编译内核」是主因，但尚未系统学习 BLAS 分块、缓存与多线程细节。",
        "application": "矩阵乘法、批量梯度计算、图像与特征矩阵变换；也是理解 GPU 加速与深度学习框架底层算子的入口。",
        "questions": "广播在什么规模下会因中间数组过大反而变慢？float32/float64 与 C 序/F 序对速度的影响有多大？",
        "learningEntry": "先复跑 C06 的三档计时，再读 NumPy 文档「Why is NumPy fast?」与 Broadcasting，最后用向量化重写一次梯度下降。"
      }
    },
    {
      "id": "ecosystem:waytoagi",
      "map": "ecology",
      "category": "学习资源",
      "name": "WaytoAGI",
      "summary": "面向 AI 学习者的综合性资源入口。",
      "status": "待阅读",
      "num": "E01",
      "short": "WaytoAGI",
      "role": "AI 设计师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "从中寻找前沿综述与理论线索。"
        },
        {
          "role": "AI 工程师",
          "text": "从中寻找工具与实现教程。"
        },
        {
          "role": "AI 设计师",
          "text": "从中寻找案例、灵感与产品思路。"
        }
      ],
      "detail": {
        "basic": [
          "WaytoAGI（https://www.waytoagi.com/）是一个综合性 AI 学习资源入口，汇集大模型与 AI 相关的教程、工具与信息。需要说明：它是通用 AI 学习资源入口，并非机器视觉专业机构。"
        ],
        "relation": "可作为本选题之外、面向「大模型与 AI 学习」的信息补充来源，帮助我们了解 AI 全貌与前沿动态。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "当需要了解 AI 全貌或寻找学习路线时，可作补充入口（关系待进一步核实）。"
          }
        ],
        "sources": [
          {
            "label": "入口：https://www.waytoagi.com/（本组尚未阅读具体材料，标为「待阅读」）。",
            "url": "https://www.waytoagi.com/（本组尚未阅读具体材料"
          }
        ],
        "understanding": "本组目前只确认该入口公开可访问，尚未阅读其具体内容，不形成任何阅读收获。",
        "application": "",
        "questions": "该入口的哪些板块与本选题（数学与算法基础）相关，尚待阅读后确认。",
        "learningEntry": "后续可补充具体材料标题、直接链接、阅读日期、本组理解与原始出处。"
      }
    },
    {
      "id": "ecosystem:3b1b",
      "map": "ecology",
      "category": "学习资源",
      "name": "3Blue1Brown",
      "summary": "用可视化动画讲解数学的公开视频系列。",
      "status": "待阅读",
      "num": "E02",
      "short": "3Blue1Brown",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "用它建立数学直觉，辅助理解抽象概念。"
        },
        {
          "role": "AI 工程师",
          "text": "理解底层运算的几何意义，帮助排查直觉上的困惑。"
        },
        {
          "role": "AI 设计师",
          "text": "学习「把复杂概念可视化」的表达方式。"
        }
      ],
      "detail": {
        "basic": [
          "3Blue1Brown（Grant Sanderson 制作）是一系列用动画直观解释数学概念的公开视频，其中「线性代数的本质」系列被广泛用于建立对矩阵、向量、线性变换的直观理解。"
        ],
        "relation": "直接帮助理解领域地图中的「线性代数：矩阵与向量」概念，是连接「生态资源」与「领域知识」的桥梁。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "帮助理解线性代数（矩阵、向量、变换）的直观含义。"
          }
        ],
        "sources": [
          {
            "label": "3Blue1Brown 官网「线性代数的本质」专题",
            "url": "https://www.3blue1brown.com/topics/linear-algebra"
          },
          {
            "label": "3Blue1Brown 官方 Bilibili 空间",
            "url": "https://space.bilibili.com/88461692"
          }
        ],
        "understanding": "已核对官网专题页与 B 站官方空间，确认「线性代数的本质」系列存在且可访问；尚未逐集观看，不写观看收获。",
        "application": "",
        "questions": "「线性代数的本质」第 1–4 集（向量、线性变换、矩阵乘法、行列式）与 D02/D18 直接相关，待观看后补笔记。",
        "learningEntry": "可先看「线性代数的本质」前几集，配合领域地图的「线性代数」条目。"
      }
    },
    {
      "id": "ecosystem:ng-ml-course",
      "map": "ecology",
      "category": "学习资源",
      "name": "吴恩达《机器学习》课程",
      "summary": "广为人知的机器学习入门课程。",
      "status": "待核实",
      "num": "E03",
      "short": "吴恩达课程",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "系统学习监督学习等核心理论。"
        },
        {
          "role": "AI 工程师",
          "text": "跟做课程实验代码，掌握实现套路。"
        },
        {
          "role": "AI 设计师",
          "text": "了解 AI 能力的边界与适用范围。"
        }
      ],
      "detail": {
        "basic": [
          "由吴恩达主讲的机器学习课程（如 Coursera 上的 Machine Learning Specialization），以清晰易懂的方式覆盖监督学习、无监督学习等核心概念，是经典的入门路径之一。"
        ],
        "relation": "覆盖领域地图中「监督学习」「概率与统计」等核心概念，可作为系统学习的课程资源。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "课程系统讲解监督学习。"
          },
          {
            "to": "domain:probability",
            "reason": "课程会涉及必要的概率统计基础，可与领域地图对照学习。"
          }
        ],
        "sources": [
          {
            "label": "Coursera 平台课程，具体课程名与链接待核实。",
            "url": null
          }
        ],
        "understanding": "本组了解该课程的知名度与大致内容范围，尚未逐课学习。",
        "application": "",
        "questions": "课程当前版本与旧版（吴恩达早期课程）的侧重点差异，待核实。",
        "learningEntry": "可作为「系统学习」选项，与「边做边学」的实践路线互为补充。"
      }
    },
    {
      "id": "ecosystem:numpy",
      "map": "ecology",
      "category": "工具与社区",
      "name": "NumPy",
      "summary": "Python 下做矩阵运算、处理数据的标准库。",
      "status": "已核实",
      "num": "E04",
      "short": "NumPy",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "用它验证数学推导、快速做数值实验。"
        },
        {
          "role": "AI 工程师",
          "text": "日常数值计算与数据处理的工具。"
        },
        {
          "role": "AI 设计师",
          "text": "了解即可，重点是知道它能处理什么。"
        }
      ],
      "detail": {
        "basic": [
          "NumPy 提供高效的数组（ndarray）与矩阵运算，是 Python 科学计算生态的基石。把数据组织成数组、做向量化计算、加载与预处理数据，都离不开它。",
          "本组在 2026-12-14 用它完成 300×300 矩阵乘三写法计时：A @ B 比纯 Python 三重循环快约 1356 倍；官方文档把原因归为 vectorization（循环下沉到预编译 C 代码）与 broadcasting。"
        ],
        "relation": "它是「数学基础」的实践入口：线性代数里的矩阵、向量在代码里就是 NumPy 数组，能把纸上的数学跑起来；也是 D18「数值计算与性能」的默认实现——同一矩阵乘，A @ B 与纯 Python 循环可差上千倍。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "矩阵、向量在代码里就是 NumPy 数组。"
          },
          {
            "to": "domain:gradient-descent",
            "reason": "可用 NumPy 实现梯度下降。"
          },
          {
            "to": "domain:numerical-computing",
            "reason": "向量化与编译内核正是 NumPy 快的机制层。"
          },
          {
            "to": "cognition:matmul-experiment",
            "reason": "本组用三种写法对同一矩阵乘计时，验证了这条关联。"
          },
          {
            "to": "cognition:evidence-grading",
            "reason": "实验结论按 A/B/C/D 分级，本组实测为 B 级。"
          }
        ],
        "sources": [
          {
            "label": "NumPy 官方文档：What is NumPy?（含 Why is NumPy fast?）",
            "url": "https://numpy.org/doc/stable/user/whatisnumpy.html"
          },
          {
            "label": "NumPy 官方文档：Broadcasting",
            "url": "https://numpy.org/doc/stable/user/basics.broadcasting.html"
          },
          {
            "label": "本组实验记录 C06（2026-12-14，300×300 矩阵乘三写法计时）",
            "url": null
          }
        ],
        "understanding": "已用它完成 300×300 矩阵乘与旋转矩阵验证：A @ B 0.00068 s，纯 Python 三重循环 0.9179 s（约 1356×）；R(90°)@v 与 (0,1) 的最大误差 6e-17。官方文档与实测一致：主因是向量化把循环下沉到预编译代码，加上 ndarray 的同型连续内存。",
        "application": "",
        "questions": "原问题「为什么 NumPy 的数组运算比 Python 原生循环快很多？」已由实验回答（B 级证据，见 C06）；新问题：广播在什么规模下会因中间数组过大反而变慢？",
        "learningEntry": "先复跑 C06 的三档计时，再读官方文档「Why is NumPy fast?」与 Broadcasting，最后用向量化重写一次梯度下降。"
      }
    },
    {
      "id": "ecosystem:kaggle",
      "map": "ecology",
      "category": "工具与社区",
      "name": "Kaggle",
      "summary": "提供公开数据集、教程与竞赛的数据科学社区。",
      "status": "待核实",
      "num": "E05",
      "short": "Kaggle",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "找公开数据做实验、对比方法。"
        },
        {
          "role": "AI 工程师",
          "text": "练手、打比赛、阅读开源方案。"
        },
        {
          "role": "AI 设计师",
          "text": "观察数据驱动的产品思路。"
        }
      ],
      "detail": {
        "basic": [
          "Kaggle 是一个机器学习与数据科学社区，提供大量公开数据集、在线 Notebook 环境、教程和竞赛，是获取数据与练习的常用平台。"
        ],
        "relation": "提供领域地图各概念落地所需的数据与练习环境，是把「数据与标注」和「监督学习」串起来的外部资源。",
        "related": [
          {
            "to": "domain:data-annotation",
            "reason": "平台上的数据集展示了真实标注的格式与规模。"
          }
        ],
        "sources": [
          {
            "label": "kaggle.com，具体数据集链接待核实。",
            "url": null
          }
        ],
        "understanding": "本组了解平台功能，尚未实际完成一个竞赛或完整练习。",
        "application": "",
        "questions": "平台上的入门数据集与本选题的匹配程度，待使用后确认。",
        "learningEntry": "可选择一个入门数据集，在 Notebook 中跑通「读数据 → 训练 → 评估」流程。"
      }
    },
    {
      "id": "cognition:compare-methods",
      "map": "cognition",
      "category": "问题分析",
      "name": "如何比较两种方法",
      "summary": "一个结构化的「方法比较」分析框架。",
      "status": "待填写",
      "num": "C01",
      "short": "如何比较两种方法",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "关注对照实验设计与证据充分性。"
        },
        {
          "role": "AI 工程师",
          "text": "关注工程指标、实现成本与可维护性。"
        },
        {
          "role": "AI 设计师",
          "text": "关注用户体验、场景适用性与取舍。"
        }
      ],
      "detail": {
        "basic": [
          "当面对两种方法（如两种优化算法、两条学习路线）时，用固定维度来比较，避免凭感觉下结论。这是一个分析框架，需要使用者针对具体问题填写。"
        ],
        "relation": "对应领域地图中的「微积分与梯度下降」，也呼应课堂的「系统观、发展观」——比较时要看条件、看依据。",
        "related": [
          {
            "to": "domain:gradient-descent",
            "reason": "可作为「比较两种优化方法」的具体案例对象。"
          }
        ],
        "sources": [
          {
            "label": "本组自拟的教学分析框架（属本组理解，非他人观点）。",
            "url": null
          }
        ],
        "understanding": "待填写（本组尚未针对具体问题完成一次真实比较）。",
        "application": "",
        "questions": "",
        "learningEntry": "可拿「梯度下降的不同变体」做第一次比较练习。",
        "framework": {
          "title": "填写框架",
          "items": [
            "比较的问题是什么？（明确比较对象与目的）",
            "比较条件是什么？（相同数据、相同目标、相同资源约束？）",
            "依据是什么？（实验、教材、论文、他人经验？）",
            "当前判断是什么？（哪个更适合当前场景？）",
            "局限是什么？（这个判断在什么条件下可能不成立？）"
          ],
          "note": "由小组按真实情况填写；允许暂未填写，不虚构经历。"
        }
      }
    },
    {
      "id": "cognition:interest-ability-opportunity",
      "map": "cognition",
      "category": "学习规划",
      "name": "兴趣、能力与机会的关系",
      "summary": "用「兴趣—能力—机会」框架梳理个人成长方向。",
      "status": "待填写",
      "num": "C02",
      "short": "兴趣、能力与机会的关系",
      "role": "AI 设计师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "用它选定自己愿意深入的理论方向。"
        },
        {
          "role": "AI 工程师",
          "text": "用它选定要掌握的技术栈与工具。"
        },
        {
          "role": "AI 设计师",
          "text": "用它选定想解决的真实问题域。"
        }
      ],
      "detail": {
        "basic": [
          "这是一个「学习规划」填写框架，引导我们把模糊的「想学」拆成可执行的具体项。它本身不预设答案，需要使用者自己填写。"
        ],
        "relation": "帮助我们判断：在「数学与算法基础」这条路上，自己的兴趣点、已有能力和可用的机会分别是什么。",
        "related": [
          {
            "to": "domain:linear-algebra",
            "reason": "用于定位自己最需要补齐的数学基础。"
          },
          {
            "to": "ecosystem:ng-ml-course",
            "reason": "可作为「可利用的课程机会」之一填入框架。"
          }
        ],
        "sources": [
          {
            "label": "本组自拟的教学填写框架（属本组理解，非他人观点）。",
            "url": null
          }
        ],
        "understanding": "这是待填写的示例框架，本组尚未填入真实个人情况（不虚构经历）。",
        "application": "",
        "questions": "",
        "learningEntry": "使用者可对照领域地图与生态地图，逐项填写自己的答案。",
        "framework": {
          "title": "填写框架",
          "items": [
            "我对什么具体问题感兴趣？（例如：想让程序从数据中自动学到规律）",
            "已经具备哪些能力？（例如：会一点 Python，了解矩阵）",
            "还需要补充什么？（例如：梯度下降、损失函数）",
            "可以利用哪些课程、资料或实践机会？（例如：吴恩达课程、3Blue1Brown 视频、Kaggle 练习）",
            "下一步准备完成什么具体任务？（例如：用 NumPy 跑通一次线性回归）"
          ],
          "note": "由小组按真实情况填写；允许暂未填写，不虚构经历。"
        }
      }
    },
    {
      "id": "cognition:belief-revision",
      "map": "cognition",
      "category": "认识修正",
      "name": "一次认识修正",
      "summary": "记录「原来的理解 → 变化来源 → 现在的理解」。",
      "status": "已核实",
      "num": "C03",
      "short": "一次认识修正",
      "role": "AI 设计师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "记录假设如何被新证据修正。"
        },
        {
          "role": "AI 工程师",
          "text": "记录实现认知如何被测试与故障复盘修正。"
        },
        {
          "role": "AI 设计师",
          "text": "记录需求理解如何被使用反馈修正。"
        }
      ],
      "detail": {
        "basic": [
          "认识修正是「活地图」的核心——把「我们原来以为」与「现在理解」的差异记录下来，说明是什么资料、尝试或反馈带来了变化。允许暂未填写，不虚构认识变化。"
        ],
        "relation": "呼应课堂的「发展观」——认识会随新证据调整；也说明三张地图会随学习持续更新。",
        "related": [
          {
            "to": "domain:supervised-learning",
            "reason": "可记录对「机器学习」这个概念认识的修正。"
          },
          {
            "to": "cognition:lr-experiment",
            "reason": "实验结果是认识修正的典型素材来源。"
          },
          {
            "to": "cognition:matmul-experiment",
            "reason": "本次认识修正的主要素材来源。"
          },
          {
            "to": "domain:numerical-computing",
            "reason": "修正后的理解落在「数值计算与性能」这一层。"
          }
        ],
        "sources": [
          {
            "label": "本组自拟的教学填写框架（属本组理解，非他人观点）。",
            "url": null
          },
          {
            "label": "本组实验记录 C06（2026-12-14，300×300 矩阵乘三写法计时）",
            "url": null
          }
        ],
        "understanding": "已填写（2026-12-14）：原以为 Python 与线性代数只是「先修课 + 调库」两件事；经 D02→E04 追问、C06 实验（0.9179 s → 0.00068 s，约 1356×）与旋转矩阵验证，修正为「同一种数学对象的两种载体」——纸上是符号推导，代码里是同型连续内存 + 预编译内核。",
        "application": "",
        "questions": "这次修正还缺哪些证据？广播的内存边界会不会推翻「向量化总是更快」？",
        "learningEntry": "已填写一次（2026-12-14）；下一次出现「原来想错了 / 想窄了」时，继续在这条记录后追加，而不是覆盖旧判断。",
        "framework": {
          "title": "填写框架（已按本次追问填写）",
          "items": [
            "原来的理解：Python 与线性代数只是「先修课 + 调库」的关系，数学课推公式、编程课调库，是两件事。",
            "变化来源：D02→E04 跨图追问；300×300 矩阵乘三写法实测（0.9179 s / 0.0022 s / 0.00068 s）；旋转矩阵 R(90°)@v 数值验证。",
            "现在的理解：同一种数学对象的两种载体——纸上是符号推导，代码里是同型连续内存 + 预编译内核；写法即思维。",
            "仍不知道：广播导致中间数组过大的临界规模；GPU/多线程下这个比例如何变化。"
          ],
          "note": "记录时间 2026-12-14；实验条件、结果与推翻条件见 C06。"
        }
      }
    },
    {
      "id": "cognition:lr-experiment",
      "map": "cognition",
      "category": "认识修正",
      "name": "学习率三档实验（待实验）",
      "summary": "同一数据、同一模型，只改学习率，用真实损失曲线检验「步长怎么选」。",
      "status": "待实验",
      "num": "C04",
      "short": "学习率三档实验（待实验）",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "学习「对照实验」的规范：只改一个变量，其余条件固定。"
        },
        {
          "role": "AI 工程师",
          "text": "亲手跑实验、记录曲线，是最直接的工程训练。"
        },
        {
          "role": "AI 设计师",
          "text": "实验结果如何呈现给他人，直接影响结论的说服力。"
        }
      ],
      "detail": {
        "basic": [
          "这是本组计划开展的真实实验（尚未进行，不预填数据）。做法：用 NumPy 对同一个简单回归数据集、同一个模型初始化，只改学习率（如 0.01 / 0.1 / 1.0 三档），记录每档的损失曲线，比较「太小、合适、太大」三种形态的差异。"
        ],
        "relation": "把领域地图「微积分与梯度下降」里的抽象问题「学习率怎么选」变成一次可观察、可被推翻的真实检验，是把数学概念落到动手实践的关键一步。",
        "related": [
          {
            "to": "domain:gradient-descent",
            "reason": "实验直接检验梯度下降中学习率的作用。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "用 NumPy 实现实验代码。"
          },
          {
            "to": "cognition:belief-revision",
            "reason": "实验结果可成为一次真实认识修正的素材。"
          }
        ],
        "sources": [
          {
            "label": "实验方案参考了常见教学做法（最小化对照实验：固定数据与初始化、只改学习率），具体参考材料待核实；全部数据须由本组实际运行后填写。",
            "url": null
          }
        ],
        "understanding": "待实验 —— 本组尚未运行该实验，以下记录框架留空，不预填任何数据。",
        "application": "",
        "questions": "三档学习率的曲线分别长什么样？「太大就炸」的临界点在哪里？做完才知道。",
        "learningEntry": "实验完成后把曲线图、运行步数、观察结论填入下方记录框架，并在更新记录中登记版本。",
        "framework": {
          "title": "填写框架",
          "items": [
            "实验条件（待填写）：数据集、模型结构、初始化方式、每档学习率取值、运行步数",
            "实验结果（待填写）：三档各自的损失曲线（数值或截图）、是否发散",
            "观察与判断（待填写）：三档形态差异、本组对「学习率怎么选」的当前结论",
            "推翻条件（待填写）：什么结果出现时说明这个结论错了",
            "尚存问题（待填写）：实验没回答的问题"
          ],
          "note": "由小组按真实情况填写；允许暂未填写，不虚构经历。"
        }
      }
    },
    {
      "id": "cognition:evidence-grading",
      "map": "cognition",
      "category": "问题分析",
      "name": "证据分级框架（教学示例）",
      "summary": "给每条结论标证据级别：A 定理 / B 实验 / C 二手 / D 猜测。",
      "status": "待填写",
      "num": "C05",
      "short": "证据分级框架（教学示例）",
      "role": "AI 科学家",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "分级是科研训练的基本功：结论的可靠度取决于证据级别。"
        },
        {
          "role": "AI 工程师",
          "text": "排查问题时分清「实测现象」与「听说」，避免被猜测带偏。"
        },
        {
          "role": "AI 设计师",
          "text": "向他人展示方案时，标明依据级别能建立可信度。"
        }
      ],
      "detail": {
        "basic": [
          "本组采用的分析纪律：给地图中每条结论标注证据级别——A 定理/教材严格推导、B 本组实验实测、C 二手资料（教程、视频、AI 回答）、D 本组猜测。冲突不靠辩论解决，跑一个最小实验当裁判；AI 给出的解释默认降为 C 级，须另行核对。2026-12-14 已完成对 D18/E04 相关结论的首次分级，其余条目待继续。"
        ],
        "relation": "呼应课堂「系统观、发展观」中「依据什么判断」的要求，也约束本组在使用 AI 与二手资料时保持核实习惯，与本站大量「待核实」标注配套。",
        "related": [
          {
            "to": "domain:gradient-descent",
            "reason": "作为第一条试标注的条目。"
          },
          {
            "to": "cognition:lr-experiment",
            "reason": "B 级证据（本组实验）的主要来源。"
          },
          {
            "to": "cognition:matmul-experiment",
            "reason": "首次分级的 B 级证据来源。"
          }
        ],
        "sources": [
          {
            "label": "分级思想源自科研训练的通行做法（证据等级观念），具体表述为本组自拟（属本组理解，非他人观点）。",
            "url": null
          },
          {
            "label": "本组实验记录 C06（2026-12-14，首次分级的 B 级证据）",
            "url": null
          }
        ],
        "understanding": "已完成首次分级（2026-12-14）：D18/E04 的「向量化 + 编译内核」标 B（本组实验）＋ C（官方文档）；「矩阵乘法 = 复合变换」标 A（标准结论＋数值佐证）；内存估算标 D（本组估算，未逐项核对）。全图逐条分级仍待继续。",
        "application": "",
        "questions": "",
        "learningEntry": "从「梯度下降」条目开始，试着给它当前的说明标注证据级别，再逐步推广到全图。",
        "framework": {
          "title": "填写框架",
          "items": [
            "结论是什么？（一句可检验的话）",
            "证据级别是什么？（A 定理 / B 实验 / C 二手 / D 猜测）",
            "证据具体是什么？（出处、实验编号或原文）",
            "与冲突结论怎么办？（跑最小实验当裁判，不靠辩论）"
          ],
          "note": "由小组按真实情况填写；允许暂未填写，不虚构经历。"
        }
      }
    },
    {
      "id": "cognition:matmul-experiment",
      "map": "cognition",
      "category": "认识修正",
      "name": "矩阵乘三写法实验（已完成）",
      "summary": "同一 300×300 矩阵乘，只改写写法：纯循环 / 逐行 dot / A @ B，实测约 1356× 差距。",
      "status": "已核实",
      "num": "C06",
      "short": "矩阵乘实验",
      "role": "AI 工程师",
      "roles": [
        {
          "role": "AI 科学家",
          "text": "用对照实验检验「向量化为何快」，把解释变成可复现的证据。"
        },
        {
          "role": "AI 工程师",
          "text": "亲手计时、记录环境与结果，是性能排查最基本的训练。"
        },
        {
          "role": "AI 设计师",
          "text": "理解「写法会影响成本与响应速度」，在方案取舍时能问对问题。"
        }
      ],
      "detail": {
        "basic": [
          "这是本组 2026-12-14 实际运行的对照实验：固定矩阵规模（300×300，随机种子 42）与运行环境（Python 3.12.14 / NumPy 2.3.5），只改「怎么写」，每种写法重复 3 次取最优。",
          "三种写法：①纯 Python 三重循环（list-of-list）；②外层循环 + 每行 np.dot（半向量化）；③A @ B（全向量化，走 BLAS 内核）。三种写法的结果一致（小矩阵逐元素最大误差 0）。"
        ],
        "relation": "把 E04 的「为什么 NumPy 快」与 D18 的「向量化/编译内核」从解释变成可复现的实测；实验结果回填 C03 的认识修正，并按 C05 标为 B 级证据。",
        "related": [
          {
            "to": "domain:numerical-computing",
            "reason": "实验直接检验向量化与编译内核带来的性能差。"
          },
          {
            "to": "ecosystem:numpy",
            "reason": "用 NumPy 的 A @ B、np.dot 完成三档计时。"
          },
          {
            "to": "cognition:evidence-grading",
            "reason": "实验结果按 A/B/C/D 分级，本实验为 B 级。"
          },
          {
            "to": "cognition:belief-revision",
            "reason": "实验结果是这次认识修正的主要素材。"
          }
        ],
        "sources": [
          {
            "label": "实验脚本 exp_matmul.py 与输出 exp_result.json（随作业提交；2026-12-14 运行）",
            "url": null
          }
        ],
        "understanding": "三种写法结果一致；耗时 0.9179 s / 0.0022 s / 0.00068 s，全向量化约为纯循环的 1/1356。半向量化已快约 417×，说明主要开销在 Python 解释器与对象拆装箱；全向量化再快约 3.3×，来自 BLAS 编译内核与连续内存。旋转矩阵 R(90°)@v 与 (0,1) 的最大误差 6e-17，R⁴ 与单位阵误差 2.4e-16。",
        "application": "",
        "questions": "广播在什么规模下会因中间数组过大反而变慢？float32 与 float64、C 序与 F 序对这三档数字的影响有多大？",
        "learningEntry": "复跑脚本并改 N=100/300/600，观察三档差距是否随规模变化；再用向量化重写一次梯度下降。",
        "framework": {
          "title": "实验记录框架（已填写）",
          "items": [
            "实验条件：300×300 随机矩阵（种子 42）；Python 3.12.14 / NumPy 2.3.5；每种写法重复 3 次取最优；只改写写法。",
            "实验结果：纯循环 0.9179 s；逐行 np.dot 0.0022 s；A @ B 0.00068 s；全向量化约为纯循环的 1/1356；结果一致性最大误差 0。",
            "观察与判断：半向量化已快约 417×，说明主要开销在 Python 解释器与对象拆装箱；全向量化再快约 3.3×，来自 BLAS 编译内核与连续内存。",
            "推翻条件：若在相同规模、相同环境下纯循环与 A @ B 的差距小于 10×，或结果不一致，则本结论不成立。",
            "尚存问题：广播的内存边界；float32/float64 与内存序的影响；GPU/多线程下的比例。"
          ],
          "note": "B 级证据（本组实测）；脚本与原始输出随作业附上。"
        }
      }
    }
  ],
  "versions": [
    {
      "version": "v0.9",
      "date": "2026-12-14",
      "summary": "依据「Python 与线性代数」追问更新：领域地图新增 D18 数值计算与性能（只增不删）；生态地图补实 NumPy/3Blue1Brown 来源；认知地图新增 C06 矩阵乘实验并填写 C03。",
      "details": {
        "scope": "领域地图（仅新增）、生态地图、认知地图、更新记录、README/CONTRIBUTING 计数",
        "changes": [
          "领域地图新增 D18「数值计算与性能：向量化」（核心概念），并在 D02、D04 的相关条目中新增指向 D18 的关联（未删除任何原有条目或关联）；",
          "生态地图 E04 NumPy：补官方文档链接，回答「为什么 NumPy 快」并把 300×300 三写法实测写入当前理解；状态改为已核实；",
          "生态地图 E02 3Blue1Brown：补官网与 B 站官方链接，状态改为待阅读；",
          "认知地图新增 C06「矩阵乘三写法实验（已完成）」，记录条件、结果、推翻条件与尚存问题；",
          "认知地图 C03「一次认识修正」按本次追问填写：从「两门课」修正为「同一对象的两种载体」；",
          "C05 证据分级记录首次分级结果（B+C / B / A / D）。"
        ],
        "reason": "把作业中的追问与实测证据回填地图：补上 D02 与 E04 之间缺失的「数值计算/性能」层，让「矩阵在代码里就是数组」从口号变成可核查的机制与数据。",
        "issues": [
          "D18 尚未系统学习 BLAS 分块、缓存与多线程细节，状态仍为待深入学习；",
          "E02 仅核对链接可访问，尚未逐集观看；",
          "广播内存边界、float32/float64 与 GPU 比例尚未实验。"
        ],
        "next": [
          "用 N=100/300/600 复跑三档计时，补规模曲线；",
          "观看 3B1B 线性代数前四集并补笔记；",
          "把 C05 的 A/B/C/D 分级推广到其余条目。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.8",
      "date": "2026-11-14",
      "summary": "采用深空科技风底子重建站点外壳；领域地图改为可交互关系网络；全站内容统一为数学与算法基础条目；新增公开编辑入口。",
      "details": {
        "scope": "全站：外壳、首页、领域地图、生态地图、认知地图、更新记录、参与编辑",
        "changes": [
          "保留新底子的深空科技风视觉层、路由与详情面板；",
          "领域地图改为可交互关系网络：21 个节点 / 52 条关联，基本问题 7 条；",
          "全站条目沿用 v0.7 的数学与算法基础内容（D01–D17 + 生态 / 认知条目），并适配新数据结构；",
          "新增「参与编辑」页：公开 GitHub 编辑入口、修改建议、浏览器本地 JSON 草稿与预览；",
          "新增关系网络与编辑页的深色样式；",
          "修复新底子 HTML 中资源加载顺序与页脚预览文案。"
        ],
        "reason": "在保留新底子视觉与路由的前提下，用关系网络替换原算法领域卡片，并把全站内容统一到「数学与算法基础」主线，同时把编辑入口公开给所有访问者。",
        "issues": [
          "GitHub 网页编辑需要账号；匿名访客只能在浏览器本地编辑、复制或提交修改建议，不能直接改写线上文件。",
          "新底子的反馈页使用本地 localStorage 演示云服务，跨设备反馈尚未接入。",
          "生态 / 认知条目的来源标注仍为待核实，需要小组逐条核对。"
        ],
        "next": [
          "邀请组员加入组织并完成一次真实编辑 / PR；",
          "接入真实的跨设备反馈后端；",
          "继续核对 D07–D17 与生态条目的来源。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.7",
      "date": "2026-11-13",
      "summary": "站点迁入 GitHub 组织 three-living-maps，公开地址改为 https://three-living-maps.github.io/；地图与关系网络内容不变。",
      "details": {
        "scope": "全站、更新记录",
        "changes": [
          "公开仓库从个人测试仓库迁移到组织 three-living-maps",
          "网站地址改为 https://three-living-maps.github.io/",
          "反馈仓库切换为组织仓库",
          "用 GitHub 组织作为公用维护入口，成员可以各自登录、共同维护，网址不再包含个人账号。",
          "站点文件移到组织仓库根目录，由 GitHub Pages 直接发布。",
          "反馈页的 GitHub Issue 链接与列表切换为组织仓库。",
          "地图、关系网络与 D07–D17 条目的内容保持不变。"
        ],
        "reason": "让网站拥有中性的公开地址，并让多个维护者用各自账号协作，而不是共用个人账号。",
        "issues": [
          "需要邀请组员进入组织或仓库；GitHub Issue 反馈仍需要 GitHub 账号。"
        ],
        "next": [
          "邀请组员加入组织；完成一次真实 Issue 提交与回复；继续核对 D07–D17 来源。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.6",
      "date": "2026-11-13",
      "summary": "站点改为 GitHub Pages 独立托管；反馈改为 GitHub Issues，地图与关系网络内容保持不变。",
      "details": {
        "scope": "全站、反馈与建议、更新记录",
        "changes": [
          "站点从原发布平台迁移到 GitHub Pages 静态托管",
          "反馈功能改为 GitHub Issue 预填提交与公开列表",
          "新增仓库 README 与 GitHub Actions 自动发布工作流",
          "移除原发布平台的云 SDK 与 publishableKey；浏览地图、更新记录不再依赖任何云服务。",
          "反馈页改为：填写后打开预填好的 GitHub Issue，公开可查、跨设备；没有 GitHub 账号时可复制反馈内容。",
          "新增 GitHub Actions 工作流：推送 main 后自动部署 site/ 到 GitHub Pages。",
          "更新首页版本、托管说明与「怎么用」；待办补充仓库协作与 Issue 验证项。",
          "原有地图、关系网络与 D07–D17 条目的内容不变。"
        ],
        "reason": "摆脱只读发布链接的限制，让站点可以被任何设备访问，并通过 Git 仓库协作维护。",
        "issues": [
          "GitHub Issue 反馈需要 GitHub 账号；该版本当时部署在临时仓库 111，已在 v0.7 迁入组织 three-living-maps。"
        ],
        "next": [
          "邀请组员成为仓库协作者；完成一次真实 Issue 提交与回复；继续核对 D07–D17 条目的教材来源。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.5",
      "date": "2026-11-13",
      "summary": "领域地图改为可交互关系网络；基本问题由 1 条扩充到 7 条，并新增核心概念、方法与工具条目及生态节点关联。",
      "details": {
        "scope": "领域地图、首页、更新记录",
        "changes": [
          "领域地图新增 D07–D17 共 11 个条目",
          "领域地图改为关系网络：节点按基本问题 / 核心概念 / 方法与工具分组，关联用连线表示",
          "生态地图的 NumPy、Kaggle、3Blue1Brown、吴恩达课程接入领域网络",
          "基本问题由 1 条扩充为 7 条：新增模型评估与泛化、过拟合与欠拟合、损失函数、分类与回归、无监督学习、特征与表示。",
          "新增核心概念：训练/验证/测试划分、评估指标、偏差方差与正则化。",
          "新增方法与工具：训练流程、实验记录与复现。",
          "领域地图顶部新增关系网络图：实线表示领域内关联，虚线表示通往生态工具与资源的关联；悬停高亮直接邻居，点击节点查看详情。",
          "网络图提供分类聚焦（基本问题 / 核心概念 / 方法与工具 / 生态节点）与「显示全部」重置。",
          "详情面板的「相关条目」改为双向展示：本条指向的条目与指向本条的条目都会列出。"
        ],
        "reason": "回应大作业对「把知识与工具连接起来、形成网状关系」的要求，并补足「基本问题」这一层，让领域地图先回答「为什么学」，再落到概念、方法与工具。",
        "issues": [
          "新增 11 个条目的专业表述为小组理解初稿，教材页码与外部来源仍待核实；关系网络采用固定布局算法，条目继续增加后需复查连线密度与手机端可读性。"
        ],
        "next": [
          "逐条核对 D07–D17 的教材来源；为关键关联补充具体例子；收集同学对网络图可读性的反馈并调整布局。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.4",
      "date": "2026-11-07",
      "summary": "新增主线问题与状态图例；跨图路径补逐段理由；认知地图新增学习率实验与证据分级框架；待办升级为独立视图。",
      "details": {
        "scope": "首页、认知地图、更新记录",
        "changes": [
          "首页 hero 新增主线问题「机器学习为什么需要数学」",
          "首页新增状态图例板块（四种状态的准确含义）",
          "跨图路线每一步补充「为什么连到这里」的逐段理由",
          "认知地图新增 C04「学习率三档实验（待实验）」与 C05「证据分级框架」",
          "待补充清单升级为独立待办视图（按真实内容/平台技术分组）",
          "主线问题贯穿首页说明，三张地图分别回答「学什么/去哪学/怎么想清楚」。",
          "C04 为本组计划开展的真实实验记录框架，全部字段标「待实验/待填写」，不预填任何数据。",
          "C05 为分析纪律框架（A 定理/B 实验/C 二手/D 猜测），同样待本组实际执行。",
          "跨图路径从「路线级描述」细化到「逐段理由」，直接回应 PDF 第七节「重要关联必须能够解释」。",
          "待办视图从更新记录页独立出来，首页可直达。"
        ],
        "reason": "对照同选题优秀作品，补齐主线问题、真实案例框架、路径解释、状态语义、待办管理五个缺口。",
        "issues": [
          "C04 实验未实际运行；C05 分级未实际标注；主线问题的表述为本组自拟初稿，可在后续认识修正中调整。"
        ],
        "next": [
          "小组实际运行学习率实验并填写 C04；对现有条目做证据分级；填写分工与培养方案信息。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.3",
      "date": "2026-11-07",
      "summary": "新增三条成长路线视角与课程路径；跨图探索路线提到首页；条目加可见编号；待补充内容清单显性化。",
      "details": {
        "scope": "领域地图、生态地图、认知地图、首页、更新记录",
        "changes": [
          "全部 14 个条目新增「主要视角」与「三条成长路线怎么看」",
          "领域地图新增 D06「能力与课程路径」条目",
          "首页新增「跨图探索路线」板块",
          "全部条目标注可见编号 D01–D06 / E01–E05 / C01–C03",
          "每个条目标注主要视角（AI 科学家 / 工程师 / 设计师），详情面板展开三条成长路线分别怎么看。",
          "领域地图新增「能力与课程路径」条目，按培养要求→能力→课程→概念工具→实践组织（课程名待核实）。",
          "首页新增「跨图探索路线」板块，三条路线可点击直达对应条目详情。",
          "条目卡片加可见短编号，便于互评时指认。",
          "更新记录页顶部新增「待补充真实内容」清单。"
        ],
        "reason": "对照优秀同类作品与 PDF 要求，补齐三条成长路线、课程关联、跨图关联展示等缺口。",
        "issues": [
          "各条目专业内容仍为演示初稿，标「待核实」；三角色分工内容为教学示例，待本组结合自身理解修订。"
        ],
        "next": [
          "补充本校真实课程与培养方案；核实各条目来源；填写认知地图真实记录与组员分工。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.2",
      "date": "2026-11-07",
      "summary": "领域地图条目重做为数学/算法内容；补全首页选题说明与使用说明；补充反馈存储说明、分类依据与验收自检清单。",
      "details": {
        "scope": "领域地图、生态地图、认知地图、首页",
        "changes": [
          "领域地图重做：监督学习、线性代数、概率与统计、微积分与梯度下降、数据与标注（原「图像分类/目标检测/图像分割/数据标注」示例条目全部重做）",
          "生态地图：新增 NumPy 条目，关联更新到新的领域条目",
          "认知地图：三张填写框架的关联更新到新的领域条目",
          "领域地图条目从视觉任务示例，重做为贴合「数学与算法基础」主题的内容；视觉任务仅作「监督学习」的应用举例。",
          "首页补全选题一段话说明（研究什么 / 帮助理解什么 / 典型任务 / 暂不展开）。",
          "首页新增「怎么用」板块与键盘操作说明。",
          "首页补充反馈存储现状说明（云共享存储、跨设备可见）。",
          "三张地图分类说明补充依据 PDF 要求的文字。",
          "新增验收自检清单 CHECKLIST.md，作为「检查结果」的依据。"
        ],
        "reason": "对照同类作品与 PDF 要求，纠正选题与条目不匹配的问题，完善首页信息与自检依据。",
        "issues": [
          "各条目专业内容仍为演示初稿，标「待核实」，尚未逐条核对来源。"
        ],
        "next": [
          "补充课程关联（培养方案 → 能力 → 课程）；核实各条目来源；填写组员分工。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    },
    {
      "version": "v0.1",
      "date": "2026-11-07",
      "summary": "首次发布基础版原型：搭建三张地图与六个页面，建立跨地图关联，接入共享反馈。",
      "details": {
        "scope": "领域地图、生态地图、认知地图",
        "changes": [
          "领域地图：图像分类、目标检测、图像分割、数学基础、数据与标注",
          "生态地图：WaytoAGI、3Blue1Brown、吴恩达课程、PyTorch、Kaggle",
          "认知地图：如何比较两种方法、兴趣能力机会、一次认识修正",
          "建立「分类 → 条目卡片 → 点击查看详情 → 跳转关联条目」的交互结构。",
          "实现一组跨地图浏览路径：图像分类 → PyTorch → 如何比较两种方法。",
          "接入共享反馈数据库（提交 + 查看 + 按地图/状态筛选）。"
        ],
        "reason": "作为课程大作业第一阶段基础版，先建立可用的框架与少量示例内容。",
        "issues": [
          "三张地图的示例内容为演示初稿，专业内容标注「待核实」，尚未逐条核对来源。"
        ],
        "next": [
          "补充课程关联（培养方案 → 能力 → 课程），完善生态地图的前沿入口，填写认知地图真实记录。"
        ],
        "members": "待填写",
        "check": "待测试",
        "feedbackIds": []
      }
    }
  ]
};
