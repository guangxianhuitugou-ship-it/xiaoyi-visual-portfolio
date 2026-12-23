const framework = {
  tracks: {
    unified: {
      label:'六阶段统一方法',
      intro:'两条创作线共享一条制作链路。从需求开始，经生成、精修和交付，最终将有效方法沉淀为下一项目可复用的资产。',
      stages:[
        {title:'需求拆解',action:'明确题材或品类、品牌调性、目标人群、使用场景、平台规格与交付清单，规划任务优先级。',output:'项目 Brief · 视觉方向 · 任务清单',evidence:'AI 漫剧项目清单；四个电商品牌的品类、调性与成套物料范围。'},
        {title:'资料与视觉设定',action:'整理剧本或产品资料、参考图与品牌资料，确定角色、场景、产品外观、配色、字体和画面风格。',output:'角色与场景设定 · 产品参考 · 风格板',evidence:'FOLDTRAIL 九张多角度参考、VELUNE 四款香型、VOLT DISTRICT 三款配色。',caseId:'foldtrail'},
        {title:'提示词与生成',action:'把镜头或商品卖点拆分为可执行的提示词，选择文本、图像和视频生成模型，批量生成并筛选可用素材。',output:'关键帧 · 摄影与视频素材 · 可复用资产',evidence:'AI 漫剧 10 条视频片段；四个品牌的摄影、模特、微距、海报和创意广告。'},
        {title:'后期精修与整合',action:'修复画面瑕疵并统一质感、色调、字体与版式，完成图文整合、剪辑、字幕、音效与成片。',output:'成片 · 海报 · 主图 · 详情页 · A+ 页面',evidence:'三个品牌八屏详情页长图、户外 A+ 长图和 AI 漫剧成片。',caseId:'beauty'},
        {title:'审核修改与交付',action:'按产品还原、系列一致性、平台规格和镜头连贯度质检，配合反馈进行调整并整理交付版本。',output:'定稿 · 交付清单 · 版本说明',evidence:'《宠物沟通师》一改与二改；《弥天记》无水印、预告和有片尾版本。',caseId:'pet'},
        {title:'复盘沉淀与 Skill 化',action:'记录有效提示词、工作流、版式规范与质检方法，将重复使用的内容沉淀为模板和通用 Skill。',output:'SOP · 提示词模板 · 资产库 · 质检清单',evidence:'多角度产品参考、香型与配色规范、详情页版式和镜头交付版本。',caseId:'velune'}
      ]
    },
    commercial: {
      label:'AI 电商视觉',
      intro:'从产品与品牌认知开始，逐步锁定外观、卖点、视觉规范与场景，然后生产可用于不同渠道的成套物料。',
      stages:[
        {title:'产品与品牌分析',action:'读取产品信息，明确卖点、目标人群、品牌调性、平台规格和所需视觉物料。',output:'品牌与产品 Brief · 卖点清单',evidence:'美妆的人物与质感、护手霜香型、运动鞋配色、户外推车结构。',caseId:'volt'},
        {title:'产品参考资产',action:'先固定产品外观、标识、配色、材质和结构，建立后续生成可反复调用的产品参考。',output:'多角度产品图 · 色彩与包装规范',evidence:'FOLDTRAIL 9 张参考资产，包含五个视角、织物、车架、转向与折叠。',caseId:'foldtrail'},
        {title:'卖点与场景生成',action:'把产品卖点转化为摄影主题、人物动作、使用场景或产品结构镜头，生成不同用途的视觉素材。',output:'商业摄影 · 微距 · 人物/模特 · 场景图',evidence:'美妆上妆与刷头特写；VELUNE 手部护理；VOLT DISTRICT 运动场景。',caseId:'velune'},
        {title:'成套视觉与后期',action:'统一色彩、字体、质感和信息层级，将素材整理成产品摄影、海报、主图、详情页、A+ 与广告视频。',output:'系列设计物料 · 电商长图 · 动态广告',evidence:'玫瑰本色八屏详情页、VOLT DISTRICT 品牌视觉、FOLDTRAIL 亚马逊 A+。',caseId:'beauty'},
        {title:'审核与平台交付',action:'检查产品外观还原、各物料卖点清晰度、系列一致性及平台规格，输出完整交付。',output:'主图 · 海报 · 详情长图 · 视频定稿',evidence:'四个品牌的真实商品图、长图、系列海报与广告视频。',caseId:'volt'},
        {title:'品牌资产与模板复用',action:'归档产品参考、品牌色彩与包装、版式、提示词及检查标准，减少新品类的生成偏差。',output:'品牌规范 · 产品参考库 · 详情模板',evidence:'VELUNE 四款香型与包装规则；FOLDTRAIL 多角度资产库。',caseId:'foldtrail'}
      ]
    },
    film: {
      label:'AI 漫剧',
      intro:'以团队的剧本、分镜和审片要求为依据，围绕镜头连续性、角色一致性与版本交付进行生成和合成。',
      stages:[
        {title:'剧本与分镜拆解',action:'理解剧本与集数节奏，将剧情拆为角色、场景、动作、情绪、景别及镜头时长，并配合排期。',output:'镜头清单 · 制作排期',evidence:'《班超传》《岳飞传》《弥天记》《宠物沟通师》四部作品。',caseId:'banchao'},
        {title:'角色与场景设定',action:'围绕人物身份、表情、服饰、道具和场景光影、色调确定统一的视觉方向。',output:'角色参考 · 场景参考 · 镜头风格',evidence:'历史古装、玄幻和萌宠项目中的人物与场景风格。',caseId:'yuefei'},
        {title:'镜头提示词与生成',action:'把镜头拆为主体、动作、构图、光线、风格、运镜等提示词，使用参考图或关键帧控制连续性并生成视频。',output:'镜头提示词 · 关键帧 · 视频片段',evidence:'现有四部 AI 漫剧共 10 条视频片段。',caseId:'mitian'},
        {title:'后期精修与合成',action:'修复画面瑕疵，统一色调和质感，完成剪辑、镜头衔接、配音、音效、字幕及片尾输出的项目链路。',output:'成片片段 · 镜头与视听整合',evidence:'已有带片尾和无水印的成片、预告等版本。',caseId:'mitian'},
        {title:'审片与版本交付',action:'对齐审片意见，进行必要修改，根据用途组织一改、二改、无水印、预告或有片尾版本。',output:'修改版本 · 正片与预告 · 版本清单',evidence:'《宠物沟通师》一改/二改；《弥天记》无水印、预告、有片尾。',caseId:'pet'},
        {title:'镜头与版本沉淀',action:'整理角色和场景参考、有效镜头提示词、资产及修改记录，以便下一集或下一项目复用。',output:'角色与镜头库 · 提示词模板 · 交付清单',evidence:'《班超传》二改与分段片段、《宠物沟通师》一改和二改。',caseId:'banchao'}
      ]
    }
  },
  assets:[
    {title:'产品参考资产',description:'先建立多角度结构参考，再用于商品图、A+ 与 CGI，保持不同产出中的产品外观一致。',caseId:'foldtrail',example:'FOLDTRAIL · 9 张参考'},
    {title:'品牌规范资产',description:'香型、配色、包装、字体与品牌应用形成统一规则，复用于摄影、海报、主图和详情。',caseId:'velune',example:'VELUNE · 4 款香型'},
    {title:'成套版式资产',description:'将完整详情页与 A+ 长图整理为可复用的信息层级和版式模板。',caseId:'volt',example:'VOLT DISTRICT · 8 屏详情'},
    {title:'镜头与版本资产',description:'按角色、场景、镜头提示词和审片版本组织素材，有效方法可用于后续镜头。',caseId:'mitian',example:'弥天记 · 3 个交付版本'}
  ],
  skillStructure:['适用场景','输入要求','操作步骤','工具与模型','提示词与参数','质量检查','输出示例','使用边界']
};
