
    const issues = [
      {
        name: "制冰机不出冰",
        module: "制冰机 / 中控机",
        conclusion: "重点查看制冰机连接、传感器反馈和出冰通道。",
        checks: [
          ["制冰机电源线连接", "manual", "电源线、插排、适配器和接线端子是否连接正常。", "检查电源线、插排、电源适配器和接线端子。"],
          ["制冰机网线连接", "manual", "网线是否松动、接触不良或插错口。", "检查制冰机网线、网口和交换机连接，重新插紧后刷新设备状态。"],
          ["制冰机通讯状态", "bad", "已查询制冰机通讯状态，当前通讯异常。", "线上查询制冰机心跳、指令下发记录和设备回执；若持续无响应，再安排现场检查网络链路。"],
          ["制冰机工作状态", "bad", "已查询制冰机当前状态，设备未处于可正常出冰状态。", "线上查询制冰机是否在线、是否故障、是否缺水、冰仓是否满、是否正在制冰；若状态异常，按返回状态处理。"],
          ["制冰机传感器状态", "bad", "已查询制冰机传感器上报状态，当前存在异常上报。", "线上查询缺水、冰满/冰仓、出冰完成等传感器状态；如果状态与现场不一致，再安排人工核查传感器或反馈线。"],
          ["传感器线路", "manual", "缺水、冰仓或出冰状态相关传感器线路是否异常。", "检查缺水、冰仓、出冰完成等传感器线路。"],
          ["出冰通道", "manual", "出冰通道是否堵冰或卡冰。", "检查出冰口和出冰通道是否堵冰、卡冰；清理后重新测试出冰。"]
        ]
      },
      {
        name: "出冰称重负数",
        module: "制冰机 / 称重传感器",
        conclusion: "通常优先判断称重传感器读数异常。",
        checks: [
          ["称重传感器状态", "manual", "读数存在漂移、跳变或零点异常。", "重新校准称重传感器；仍异常时检查连接或更换传感器。"],
          ["称重台状态", "manual", "称重台是否有异物、受力异常或杯子未放正。", "清理称重台异物，并确认杯子完整压在称重台上。"]
        ]
      },
      {
        name: "提示咖啡机奶罐空，实际奶袋有奶",
        module: "咖啡机 / 原料状态",
        conclusion: "重点排查吸奶管、奶路进气/堵塞、奶泵阀门和检测误报。",
        checks: [
          ["吸奶管插入状态", "manual", "吸奶管是否插到底。", "重新插好吸奶管，确认吸奶管插入奶袋底部并能接触到奶液。"],
          ["奶管连接状态", "manual", "奶管是否弯折、脱落、漏气或接口松动。", "检查奶管走线、接口和密封状态，重新插紧或更换异常奶管。"],
          ["奶路进空气", "manual", "奶路是否进空气。", "执行奶路排气/预充流程，直到管路内奶液连续稳定。"],
          ["奶路堵塞", "manual", "奶路是否因奶液残留凝结导致堵塞。", "执行奶路清洗流程；堵塞严重时拆检或更换相关管路。"],
          ["奶泵/阀门状态", "manual", "奶泵是否启动、阀门是否正常开合。", "检查奶泵运转声音、阀门开合动作和相关连接；异常时安排检修或更换部件。"],
          ["是否检测到奶液进入管路", "manual", "奶液是否正常进入管路。", "检查吸奶管是否插到底、奶管是否进空气或堵塞，并确认管路内是否有连续奶液。"]
        ]
      },
      {
        name: "晨起首单、长时间停单后抽不上奶",
        module: "咖啡机 / 奶路",
        conclusion: "老版本固件长时间停机后可能出现奶路残留空气，导致首次启动气阻、回流、抽奶失败或明显偏弱。",
        checks: [
          ["咖博士固件版本", "manual", "咖啡机固件是否为最新版本。", "升级咖博士最新版本，优化咖啡机抽奶逻辑。"],
          ["奶路排气和牛奶测试", "manual", "奶路是否存在空气残留或管路不通畅。", "执行奶路排气操作，并启动牛奶测试验证管路通畅度。"],
          ["管路接头和奶管", "manual", "管路接头是否松动、奶管是否积垢老化或破损。", "紧固管路接头；奶管内壁积垢、老化或破损时直接更换奶管。"],
          ["单向阀", "manual", "频繁故障点位是否存在单向阀异常。", "对频繁故障点位进行检修，必要时更换单向阀。"]
        ]
      },
      {
        name: "咖啡机缺水",
        module: "咖啡机 / 水路",
        conclusion: "重点排查水源、进水链路、水路进空气、泵阀执行和检测误报。",
        checks: [
          ["水桶/水箱余量", "manual", "水桶或水箱是否真的没水。", "补水或更换水桶后，再重新触发咖啡机水位刷新。"],
          ["吸水管插入状态", "manual", "吸水管是否插到底。", "重新插好吸水管，确认吸水管插入水桶/水箱底部。"],
          ["进水管连接状态", "manual", "进水管是否弯折、脱落、未插紧或堵塞。", "检查进水管走线、接口和通畅情况，重新插紧或更换异常管路。"],
          ["过滤器/接头状态", "manual", "过滤器或接头是否堵塞。", "清理或更换过滤器、接头，确认水可以正常进入咖啡机。"],
          ["水路进空气", "manual", "水路是否进空气。", "执行水路排气/预充流程，直到进水连续稳定。"],
          ["水泵/进水阀", "manual", "水泵是否启动、进水阀是否正常开合。", "检查水泵运转声音、进水阀开合动作和相关连接；异常时安排检修或更换部件。"],
          ["是否检测到水进入管路", "manual", "水是否正常进入管路。", "检查吸水管、进水管、过滤器和接头，确认管路内是否有连续进水。"]
        ]
      },
      {
        name: "萃取错误",
        module: "咖啡机 / 萃取模块",
        conclusion: "重点查看咖啡豆/粉、萃取参数和设备回执。",
        checks: [
          ["咖啡豆/粉余量", "manual", "咖啡豆或咖啡粉是否不足。", "检查咖啡豆/粉余量，补充后重新执行制作。"],
          ["萃取参数配置", "ok", "已查询当前饮品萃取参数，配置未发现异常。", "核对粉量、水量、萃取时间、压力等参数是否符合配方要求。"],
          ["咖啡机制作回执", "bad", "咖啡机返回萃取失败回执。", "线上查询咖啡机制作指令回执和失败原因，按回执错误码处理。"]
        ]
      },
      {
        name: "机械臂/机器人不取餐或无响应",
        module: "机械臂 / 中控机",
        conclusion: "先确认咖啡是否制作完成，再看机械臂在线、取餐任务下发和可执行状态。",
        checks: [
          ["咖啡是否制作完成", "guide", "请查询订单链路，确认咖啡是否已经制作完成。", "切换到取单号排查，输入取单号查看订单状态、咖啡机制作回执和制作完成时间。"],
          ["机械臂是否在线", "ok", "机械臂当前在线。", "如果离线，检查控制器、电源、网络连接和本地机械臂服务。"],
          ["取餐任务是否下发给机械臂", "bad", "取餐任务未成功到达机械臂控制器。", "检查中控机到机械臂控制器的任务下发链路和接口返回。"],
          ["机械臂是否处于可执行状态", "bad", "已查询机械臂运行状态，当前不允许执行取餐任务。", "线上查询机械臂是否空闲、是否在原点/安全点、是否存在报警或急停状态；异常时先复位或解除阻断状态。"],
          ["机械臂未回到原点/安全点", "manual", "机械臂当前位置和现场是否有阻挡。", "确认现场无阻挡后执行复位/回原点。"]
        ]
      },
      {
        name: "咖啡机做完咖啡，不会放到杯托上",
        module: "咖啡机 / 机械臂 / 中控机",
        conclusion: "重点查看杯托是否被占用、是否有异物、传感器是否误报、状态是否及时更新，以及上一单状态是否清理。",
        checks: [
          ["上一杯没有被取走", "manual", "杯托上是否确实有上一杯咖啡未取走。", "确认杯托上是否有上一杯未取走；取走后重新执行放杯流程。"],
          ["杯托有异物", "manual", "杯托位置是否有异物阻挡。", "清理杯托位置的异物后，重新执行放杯流程。"],
          ["杯托到位/占用传感器误报", "bad", "已查询杯托到位/占用传感器状态，当前存在疑似误报。", "线上查询杯托到位和占用传感器上报；如果现场为空但仍上报占用，检查传感器或反馈线路。"],
          ["上一单状态没有清理", "guide", "请查询上一单订单链路，确认是否存在杯托占用状态残留。", "切换到取单号排查，输入上一单取单号查看订单状态、杯托占用状态和状态清理记录。"]
        ]
      },
      {
        name: "正常取餐，运营中心显示制作完成未取",
        module: "订单状态 / 中控机 / 云端",
        conclusion: "引导通过订单链路查看取餐完成事件和订单状态流转。",
        checks: [
          ["根据订单查询", "guide", "请根据订单查询链路，确认取餐完成事件和订单状态是否已更新。", "切换到取单号排查，输入取单号查看取餐完成事件、中控机订单状态回写和云端订单状态。"]
        ]
      },
      {
        name: "KDS运营中心重启不生效",
        module: "KDS / 工控机",
        conclusion: "重点查询 KDS 服务状态。",
        checks: [
          ["KDS 服务", "bad", "KDS 进程状态异常。", "查看 KDS 服务状态和最近重启记录。"]
        ]
      },
      {
        name: "点单屏白屏",
        module: "点单屏 / 工控机",
        conclusion: "运营侧重点看应用进程状态和当前版本是否最新。",
        checks: [
          ["点单屏应用进程", "bad", "点单屏应用未正常运行或启动后卡死。", "重启点单屏应用进程；仍白屏时查看崩溃日志。"],
          ["软件版本", "manual", "点单屏软件版本是否需要更新。", "进入运维部署面板，在 KDS 程序中找到对应店铺，执行点单屏软件版本更新，更新完成后重启点单屏应用。"]
        ]
      },
      {
        name: "菜单屏黑屏",
        module: "菜单屏 / 屏幕硬件",
        conclusion: "先排查连接问题，再判断是否需要现场检修。",
        checks: [
          ["连接问题", "manual", "电源、HDMI/屏线或信号源连接是否异常。", "检查电源线、适配器、插排、HDMI/屏线和信号源。"],
          ["疑似硬件故障", "manual", "平台无法直接确认屏幕硬件故障。", "连接检查无异常但仍黑屏时，创建现场检修单。"]
        ]
      },
      {
        name: "图片不加载",
        module: "屏幕资源 / 配置",
        conclusion: "检查图片资源地址和是否配置图片。",
        checks: [
          ["图片资源地址", "manual", "图片资源地址是否正确。", "检查图片资源地址是否填写正确、是否能正常访问，以及对应图片是否已上传。"],
          ["是否配置图片", "manual", "该位置是否已经配置图片。", "检查运营配置中是否已配置图片；未配置时补充图片配置，并确认已应用到对应设备。"]
        ]
      },
      {
        name: "屏幕图片被拉长，渲染不正常",
        module: "屏幕连接 / 分辨率识别",
        conclusion: "开发总结指向视频数据线松动导致分辨率识别异常。",
        checks: [
          ["视频数据线连接状态", "manual", "视频数据线是否松动或接触不良。", "重新插好 HDMI/视频数据线，确认连接稳定。"],
          ["屏幕分辨率识别状态", "bad", "识别分辨率与实际屏幕不一致。", "设置为当前屏幕对应的正确分辨率，保存后重启显示服务或设备。"]
        ]
      },
      {
        name: "舱门不升降",
        module: "舱门 / 门控 / 传感器",
        conclusion: "重点排查线路、螺丝松动、异物和传感器。",
        checks: [
          ["线路连接状态", "manual", "控制线、反馈线或接线端子是否松动。", "检查舱门控制线、反馈线和接线端子。"],
          ["舱门螺丝松动", "manual", "固定螺丝或结构件是否松动。", "现场紧固舱门螺丝和结构件。"],
          ["舱门处有异物", "manual", "是否有异物阻挡。", "如果有异物，清理舱门轨道、门缝和升降路径。"],
          ["传感器", "manual", "限位或到位传感器是否异常。", "检查上/下限位传感器、安装位置和反馈线。"]
        ]
      },
      {
        name: "灯光电源不生效",
        module: "灯光 / 电源 / 门控",
        conclusion: "按机器状态、指令下发、中控机执行、PLC/继电器输出和现场灯具链路排查。",
        checks: [
          ["机器状态是否允许控制灯光", "bad", "已查询当前机器状态，当前机器状态值不是 4，不满足灯光电源控制条件。", "线上查询机器状态值是否为 4；不是 4 时，先处理机器状态异常，再重新下发灯光控制。"],
          ["灯光控制指令是否下发", "ok", "云端已生成灯光电源控制指令，并下发到中控机。", "若未下发，检查运营中心操作记录、云端控制接口返回和指令下发记录。"],
          ["中控机是否执行灯光控制", "bad", "中控机收到灯光控制指令后未完成本地执行。", "线上查询中控机指令接收、任务执行和本地返回结果。"],
          ["PLC/继电器输出状态", "bad", "已查询 PLC/继电器输出状态，当前未确认控制输出成功。", "线上查询 PLC 指令执行结果和继电器输出状态；无输出时检查 PLC 通讯和控制程序。"],
          ["灯光电源连接状态", "manual", "电源线、插头或接线端子是否松动。", "检查灯光电源线、插头和接线端子。"],
          ["灯具状态", "manual", "灯具本体是否损坏。", "电源和控制正常但仍不亮时，安排现场检查灯具。"]
        ]
      },
      {
        name: "自动开店失败",
        module: "云端 / 中控机 / 咖啡机 / 机械臂",
        conclusion: "当前自动开店主要受咖啡机和机械臂状态影响。",
        checks: [
          ["开店计划是否触发", "ok", "当前门店开店计划已按时间触发。", "若未触发，检查营业时间、节假日配置和计划任务记录。"],
          ["中控机是否执行开店", "bad", "中控机收到开店指令后未完成本地执行。", "检查中控机本地服务、任务队列和执行程序。"],
          ["咖啡机在线/故障状态", "bad", "咖啡机在线但存在阻断开店的故障。", "查看咖啡机故障码并处理阻断项。"],
          ["机械臂在线/故障状态", "ok", "机械臂在线，未查询到阻断开店的故障。", "若异常，检查机械臂控制器、本地服务、急停/报警状态。"]
        ]
      },
      {
        name: "提前出奶",
        module: "咖啡机 / 配方 / 制作流程",
        conclusion: "已有明确解决方案，按既有方案联系开发执行脚本。",
        checks: [
          ["执行既有解决脚本", "todo", "该问题已有明确解决方案。", "联系开发按已有解决方案执行脚本，执行完成后重新验证出奶时机是否正常。"]
        ]
      },
      {
        name: "洗过机，又弹要求洗机",
        module: "咖啡机 / 清洗状态",
        conclusion: "重点查看清洗是否完成、清洗方式是否一致。",
        checks: [
          ["咖啡机清洗完成状态", "bad", "已查询咖啡机清洗状态，当前未确认清洗完成。", "线上查询咖啡机清洗流程是否执行完成；未完成时重新执行完整清洗流程。"],
          ["清洗方式是否一致", "bad", "已查询系统要求的清洗方式和实际完成的清洗方式，当前不一致。", "线上查询系统设置的清洗方式和咖啡机实际完成的清洗方式；不一致时按要求的清洗方式重新执行。"]
        ]
      },
      {
        name: "运营中心操作闭店，没有闭店成功",
        module: "运营中心 / 云端 / 中控机",
        conclusion: "重点查看运营操作是否生效、闭店指令是否下发、中控机是否执行，以及门店状态是否完成变更。",
        checks: [
          ["运营中心闭店操作记录", "ok", "已查询到运营中心闭店操作记录。", "线上查询操作人、操作时间、目标门店和接口返回结果；没有操作记录时重新发起闭店。"],
          ["云端闭店指令下发状态", "bad", "已查询云端闭店指令，当前闭店指令下发失败。", "线上查询云端闭店接口返回、任务记录和消息下发记录；失败时按接口错误原因处理。"],
          ["中控机闭店执行状态", "bad", "已查询中控机闭店执行记录，当前未完成闭店执行。", "线上查询中控机是否收到闭店指令、是否执行闭店流程、是否返回执行结果。"],
          ["未完成订单状态", "ok", "当前未查询到阻断闭店的未完成订单。", "线上查询是否存在待制作、制作中、待取餐或异常未处理订单；存在时先处理订单再闭店。"],
          ["门店营业状态", "bad", "已查询门店营业状态，当前仍未变更为闭店状态。", "线上刷新门店营业状态；如果闭店链路已完成但状态未更新，检查状态同步任务和缓存。"]
        ]
      },
      {
        name: "压盖时杯子频繁打翻",
        module: "压盖机构 / 杯托 / 机械臂",
        conclusion: "优先排查落盖位置偏差与压盖同轴度，再校准机械臂 XY 轴对齐。",
        checks: [
          ["落盖位置偏差", "manual", "落盖位置是否偏离杯口中心。", "先校准落盖工位，确保落盖位置与压盖工位同轴，避免杯子压盖瞬间受力不均被带倒。"],
          ["压盖同轴度", "manual", "压盖下压中心是否与杯口中心同轴。", "检查压盖工位和落盖工位是否同轴；不同轴时先调整工位位置，再重新测试压盖。"],
          ["机械臂 XY 轴对齐", "manual", "机械臂放杯位置是否与落盖/压盖工位对齐。", "在落盖工位校准完成后，重新校准机械臂 XY 轴对齐，确保杯子放置中心与压盖中心一致。"]
        ]
      },
      {
        name: "压盖不紧",
        module: "机械臂 / 压盖机构 / 杯盖",
        conclusion: "按 XY 轴对齐、杯子/盖子规格和下压动作参数排查。",
        checks: [
          ["XY 轴是否对齐", "manual", "盖子与机械臂是否同轴。", "校准 XY 轴对齐；如果盖子与机械臂不同轴，仅调整 Z 轴无法保证受力均匀，容易出现单边压不紧。"],
          ["杯子/盖子规格", "manual", "杯口是否变形、盖子规格是否匹配。", "更换标准杯子和标准杯盖后重新测试，排除杯口变形或盖子规格不符导致的压合间隙异常。"],
          ["下压动作参数", "manual", "Z 轴下压速度或压合动作是否导致盖子回弹。", "降低 Z 轴下压速度，或新增前压后压分步压合动作，减少冲击力导致的盖子回弹。"]
        ]
      },
      {
        name: "机械臂频繁压停",
        module: "机械臂 / 点位 / 现场环境",
        conclusion: "按点位偏差、行程过压和动作单一三个方向排查。",
        checks: [
          ["点位偏差", "manual", "XY 轴不同轴或落盖位置偏移。", "重新校准落盖位置与压盖点位。"],
          ["行程过压", "manual", "Z 轴下压行程过深，可能触发过载保护。", "回调 Z 轴终点，以盖子恰好盖紧为标准。"],
          ["动作单一", "manual", "单次下压冲击力过大。", "新增前压后压分步动作，降低瞬间负载。"]
        ]
      },
      {
        name: "夹杯不准",
        module: "机械臂 / 夹具 / 杯托",
        conclusion: "优先重标 TCP，再检查夹爪、零点和台面补偿。",
        checks: [
          ["TCP 标定", "manual", "机械臂 TCP 是否偏移。", "优先重新标定 TCP，确认夹爪中心与杯子中心对齐。"],
          ["夹爪松动/胶垫磨损", "manual", "夹爪是否松动、胶垫是否磨损。", "检查夹爪固定状态和胶垫磨损情况；松动时紧固，磨损时更换胶垫。"],
          ["零点偏移", "manual", "机械臂零点是否轻微偏移。", "检查机械臂零点位置；如存在轻微偏移，重新校准零点。"],
          ["用户坐标补偿", "manual", "台面不平是否导致夹杯位置偏差。", "台面不平时开启用户坐标补偿，并重新验证夹杯位置。"]
        ]
      },
      {
        name: "机械臂抖动、速度不稳",
        module: "机械臂 / 运动参数 / 机构",
        conclusion: "按加速度参数、关节螺丝和供电波动排查。",
        checks: [
          ["加速度参数", "manual", "机械臂加速度参数是否过高。", "降低加速度参数，观察机械臂运行是否恢复平稳。"],
          ["关节螺丝", "manual", "机械臂关节螺丝是否松动。", "检查并紧固机械臂关节螺丝。"],
          ["供电是否波动", "manual", "机械臂供电是否存在波动。", "检查机械臂供电电压、电源线和电源模块，确认供电稳定。"]
        ]
      }
    ];

    const stores = [
      { id: "S001", name: "上海静安大悦城店", controllerId: "C1001", deviceId: "D1001" },
      { id: "S002", name: "上海虹桥枢纽店", controllerId: "C1002", deviceId: "D1002" },
      { id: "S003", name: "杭州西湖银泰店", controllerId: "C1003", deviceId: "D1003" },
      { id: "S004", name: "南京新街口店", controllerId: "C1004", deviceId: "D1004" },
      { id: "S005", name: "苏州中心店", controllerId: "C1005", deviceId: "D1005" }
    ];

    let mode = "order";
    let selectedIssue = null;
    let selectedStore = stores[0];

    const resultArea = document.getElementById("resultArea");
    const querySection = document.getElementById("querySection");
    const queryToggleBtn = document.getElementById("queryToggleBtn");
    const querySummary = document.getElementById("querySummary");
    const storeField = document.getElementById("storeField");
    const storeInput = document.getElementById("storeInput");
    const storeClearBtn = document.getElementById("storeClearBtn");
    const storeMenu = document.getElementById("storeMenu");
    const orderField = document.getElementById("orderField");
    const issueField = document.getElementById("issueField");
    const orderInput = document.getElementById("orderInput");
    const issueInput = document.getElementById("issueInput");
    const issueTimeRangeInput = document.getElementById("issueTimeRangeInput");
    const issueDaySwitch = document.getElementById("issueDaySwitch");
    const issueCategoryBar = document.getElementById("issueCategoryBar");
    const issueList = document.getElementById("issueList");
    const orderError = document.getElementById("orderError");
    const issueError = document.getElementById("issueError");
    const savedResults = {
      order: null,
      issue: null
    };
    let confirmedIssueStartTime = "";
    let confirmedIssueEndTime = "";
    let selectedIssueDay = "today";
    let draftIssueStartTime = "00:00";
    let draftIssueEndTime = "00:00";
    let selectedIssueCategory = "全部";
    const issueCategories = ["全部", "咖啡机", "制冰机", "机械臂", "屏幕/KDS", "舱门灯光", "运营中心"];
    const issueTimeRangeLimitMs = 2 * 24 * 60 * 60 * 1000;

    function statusPill(state) {
      if (state === "ok") return '<span class="pill green">正常</span>';
      if (state === "bad") return '<span class="pill red">异常</span>';
      if (state === "manual") return '<span class="pill gray">请人工核查</span>';
      if (state === "guide") return '<span class="pill amber">需查询订单</span>';
      if (state === "todo") return '<span class="pill amber">联系开发</span>';
      return '<span class="pill amber">待处理</span>';
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function getSelectedStore() {
      if (selectedStore) return selectedStore;
      const keyword = storeInput.value.trim().toLowerCase();
      const matched = stores.find(store => `${store.name} ${store.id}`.toLowerCase().includes(keyword));
      selectedStore = matched || stores[0];
      storeInput.value = selectedStore.name;
      renderStoreOptions();
      return selectedStore;
    }

    function getFilteredStores(showAll = false) {
      const keyword = storeInput.value.trim().toLowerCase();
      if (showAll || !keyword) return stores;
      return stores.filter(store => `${store.name} ${store.id}`.toLowerCase().includes(keyword));
    }

    function renderStoreOptions(showAll = false) {
      storeField.classList.toggle("has-value", !!storeInput.value.trim());
      const list = getFilteredStores(showAll);
      storeMenu.innerHTML = list.length ? list.map(store => `
        <button class="select-option ${selectedStore && selectedStore.id === store.id ? "active" : ""}" type="button" data-store-id="${store.id}">
          ${escapeHtml(store.name)}
        </button>
      `).join("") : '<div class="empty-option">未匹配到门店</div>';
      storeMenu.querySelectorAll(".select-option").forEach(option => {
        option.addEventListener("click", () => {
          selectedStore = stores.find(store => store.id === option.dataset.storeId);
          storeInput.value = selectedStore.name;
          storeField.classList.add("has-value");
          storeField.classList.remove("open");
          savedResults.order = null;
          savedResults.issue = null;
          renderStoreOptions();
          renderSavedResult();
        });
      });
    }

    function openStoreMenu() {
      renderStoreOptions(true);
      storeField.classList.add("open");
      storeField.classList.add("focused");
    }

    function closeStoreMenu() {
      storeField.classList.remove("open");
      storeField.classList.remove("focused");
      if (!selectedStore) {
        getSelectedStore();
      }
    }

    function toDatetimeLocal(date) {
      const pad = value => String(value).padStart(2, "0");
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }

    function formatHm(date) {
      const pad = value => String(value).padStart(2, "0");
      return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }

    function hmToMinutes(hm) {
      const [hour, minute] = hm.split(":").map(Number);
      return hour * 60 + minute;
    }

    function minutesToHm(totalMinutes) {
      const safeMinutes = Math.max(0, Math.min(1439, Number(totalMinutes)));
      const hour = Math.floor(safeMinutes / 60);
      const minute = safeMinutes % 60;
      return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    }

    function nearestStepMinute(totalMinutes, mode = "floor") {
      const safeMinutes = Math.max(0, Math.min(1439, Number(totalMinutes)));
      const value = mode === "ceil" ? Math.ceil(safeMinutes / 5) * 5 : Math.floor(safeMinutes / 5) * 5;
      return Math.max(0, Math.min(1439, value));
    }

    function buildTimeOptions(maxMinute) {
      const max = nearestStepMinute(maxMinute);
      const options = [];
      for (let minute = 0; minute <= max; minute += 5) {
        options.push(minutesToHm(minute));
      }
      return options.length ? options : ["00:00"];
    }

    function parseIssueTime(value) {
      if (!value) return new Date(Date.now() - 30 * 60 * 1000);
      const [datePart, timePart] = value.split("T");
      const [year, month, day] = datePart.split("-").map(Number);
      const [hour, minute] = timePart.split(":").map(Number);
      return new Date(year, month - 1, day, hour, minute);
    }

    function formatIssueTime(value) {
      if (!value) return "最近半小时";
      const [datePart, timePart] = value.split("T");
      const [year, month, day] = datePart.split("-");
      return `${year}年${month}月${day}日 ${timePart}`;
    }

    function formatIssueTimeRange(start, end) {
      return `${formatIssueTime(start)} - ${formatIssueTime(end)}`;
    }

    function getDayDate(day) {
      const date = new Date();
      if (day === "yesterday") date.setDate(date.getDate() - 1);
      date.setHours(0, 0, 0, 0);
      return date;
    }

    function getIssueDayBounds(day) {
      const start = getDayDate(day);
      const end = new Date(start);
      if (day === "today") {
        end.setTime(Date.now());
      } else {
        end.setHours(23, 59, 0, 0);
      }
      return { start, end };
    }

    function getTodayRecentRange(hours = 2) {
      const end = new Date();
      const start = new Date(end.getTime() - hours * 60 * 60 * 1000);
      const todayStart = getDayDate("today");
      if (start < todayStart) start.setTime(todayStart.getTime());
      return { start, end };
    }

    function buildIssueDate(day, hm) {
      const [hour, minute] = hm.split(":").map(Number);
      const date = getDayDate(day);
      date.setHours(hour, minute, 0, 0);
      return date;
    }

    function getIssueMaxMinute(day) {
      if (day === "today") {
        const now = new Date();
        return now.getHours() * 60 + now.getMinutes();
      }
      return 1439;
    }

    function getIssueMinDate() {
      return new Date(Date.now() - issueTimeRangeLimitMs);
    }

    function getIssueMaxDate() {
      return new Date();
    }

    function clampIssueDate(date) {
      const minDate = getIssueMinDate();
      const maxDate = getIssueMaxDate();
      if (date < minDate) return minDate;
      if (date > maxDate) return maxDate;
      return date;
    }

    function setIssueTimeRange(startDate, endDate) {
      const start = clampIssueDate(startDate);
      const end = clampIssueDate(endDate);
      const safeStart = start <= end ? start : end;
      const safeEnd = start <= end ? end : start;
      const todayBounds = getIssueDayBounds("today");
      const todayStart = todayBounds.start.getTime();
      const tomorrowStart = todayStart + 24 * 60 * 60 * 1000;
      selectedIssueDay = safeStart.getTime() >= todayStart && safeEnd.getTime() < tomorrowStart ? "today" : "yesterday";
      confirmedIssueStartTime = toDatetimeLocal(safeStart);
      confirmedIssueEndTime = toDatetimeLocal(safeEnd);
      issueTimeRangeInput.value = `${formatHm(safeStart)} - ${formatHm(safeEnd)}`;
      renderIssueDaySwitch();
    }

    function openTimePicker() {
      if (window.openVantTimePicker) {
        window.openVantTimePicker({
          start: confirmedIssueStartTime ? parseIssueTime(confirmedIssueStartTime) : null,
          end: confirmedIssueEndTime ? parseIssueTime(confirmedIssueEndTime) : null,
          day: selectedIssueDay
        });
      }
    }

    function renderIssueDaySwitch() {
      issueDaySwitch.querySelectorAll(".day-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.day === selectedIssueDay);
      });
    }

    function setMode(nextMode) {
      mode = nextMode;
      document.querySelectorAll(".mode-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.mode === mode);
      });
      orderField.classList.toggle("hidden", mode !== "order");
      issueField.classList.toggle("hidden", mode !== "issue");
      clearFieldError(orderField);
      clearFieldError(issueField);
      renderSavedResult();
    }

    function clearFieldError(field) {
      field.classList.remove("error");
    }

    function showFieldError(field, message) {
      field.classList.add("error");
      const box = field === orderField ? orderError : issueError;
      if (box) box.textContent = message;
    }

    function renderEmptyResult(message) {
      resultArea.innerHTML = `<div class="result-empty">${message}</div>`;
    }

    function renderSavedResult() {
      const saved = savedResults[mode];
      if (saved) {
        resultArea.innerHTML = saved.html;
        return;
      }
      renderEmptyResult(mode === "order"
        ? "请输入取单号后开始排查，系统会展示订单链路和状态流转。"
        : "请输入或选择故障现象后开始排查，系统会展示对应的自动排查结果。");
    }

    function getQuerySummaryText() {
      const store = getSelectedStore();
      if (mode === "order") {
        const orderNo = orderInput.value.trim();
        return `门店：${store.name}；排查方式：取单号；取单号：${orderNo || "未输入"}`;
      }
      return `门店：${store.name}；排查方式：故障现象；故障现象：${selectedIssue ? `${getIssueCode(selectedIssue)} ${selectedIssue.name}` : "未选择"}`;
    }

    function setQueryCollapsed(collapsed) {
      querySection.classList.toggle("collapsed", collapsed);
      queryToggleBtn.textContent = collapsed ? "展开" : "收起";
      if (collapsed) {
        querySummary.textContent = getQuerySummaryText();
      }
    }

    function scrollToPageTop() {
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 80);
    }

    function getIssueCategory(issue) {
      const text = `${issue.name} ${issue.module}`;
      if (text.includes("运营中心") || text.includes("订单状态") || text.includes("自动开店") || text.includes("闭店")) return "运营中心";
      if (text.includes("制冰机")) return "制冰机";
      if (text.includes("机械臂") || text.includes("机器人")) return "机械臂";
      if (text.includes("屏") || text.includes("KDS")) return "屏幕/KDS";
      if (text.includes("舱门") || text.includes("灯光")) return "舱门灯光";
      if (text.includes("咖啡机") || text.includes("萃取") || text.includes("洗机") || text.includes("出奶")) return "咖啡机";
      return "运营中心";
    }

    function getIssueCode(issue) {
      const index = issues.findIndex(item => item.name === issue.name);
      return `故障${String(index + 1).padStart(3, "0")}`;
    }

    function renderIssueCategories() {
      issueCategoryBar.innerHTML = issueCategories.map(category => `
        <button class="category-btn ${category === selectedIssueCategory ? "active" : ""}" type="button" data-category="${category}">
          ${category}
        </button>
      `).join("");
      issueCategoryBar.querySelectorAll(".category-btn").forEach(button => {
        button.addEventListener("click", () => {
          selectedIssueCategory = button.dataset.category;
          if (selectedIssue && selectedIssueCategory !== "全部" && getIssueCategory(selectedIssue) !== selectedIssueCategory) {
            selectedIssue = null;
          }
          renderIssueCategories();
          renderIssueList();
        });
      });
    }

    function getFilteredIssues() {
      const text = issueInput.value.trim().toLowerCase();
      return issues.filter(item => {
        const matchedCategory = selectedIssueCategory === "全部" || getIssueCategory(item) === selectedIssueCategory;
        const issueCode = getIssueCode(item).toLowerCase();
        const issueCodeNumber = issueCode.replace("故障", "");
        const matchedText = !text || `${issueCode} ${issueCodeNumber} ${item.name} ${item.module} ${item.conclusion}`.toLowerCase().includes(text);
        return matchedCategory && matchedText;
      });
    }

    function renderIssueList() {
      const list = getFilteredIssues();
      issueList.innerHTML = list.length ? list.map(item => `
        <button class="issue-card ${selectedIssue && selectedIssue.name === item.name ? "active" : ""}" type="button" data-name="${item.name}">
          <div class="issue-card-name"><span class="issue-code">${getIssueCode(item)}</span>${item.name}</div>
        </button>
      `).join("") : '<div class="empty-option">未匹配到故障现象</div>';
      issueList.querySelectorAll(".issue-card").forEach(card => {
        card.addEventListener("click", () => {
          selectedIssue = issues.find(item => item.name === card.dataset.name);
          clearFieldError(issueField);
          renderIssueList();
        });
      });
    }

    function renderOrderResult(orderNo, store) {
      const orderInfo = {
        orderId: `ORD-${store.id}-${orderNo}`,
        createdAt: "2026-07-29 10:31:00",
        productName: "冰拿铁"
      };
      const steps = [
        {
          time: "10:31:00",
          state: "ok",
          title: "C 端 -> 云端",
          action: "用户在点单屏完成下单，C 端将订单信息提交到云端。",
          record: `${store.name}（${store.id}）新增订单 ${orderInfo.orderId}，商品为${orderInfo.productName}。`,
          change: "订单状态：无 -> 待支付/待确认。",
          solution: "订单已正常创建，无需处理，继续查看后续支付和制作链路。"
        },
        {
          time: "10:31:02",
          state: "ok",
          title: "云端 ↻ 订单状态",
          action: "云端确认支付结果，并将订单推进到待制作状态。",
          record: "云端记录支付成功，订单进入制作前置流程。",
          change: "支付状态：待支付 -> 支付成功；订单状态：待支付 -> 已支付/待制作。",
          solution: "支付和订单状态推进正常，无需处理，继续查看订单下发链路。"
        },
        {
          time: "10:31:03",
          state: "ok",
          title: "云端 -> 中控机",
          action: "云端通过 MQTT 将订单制作消息下发给门店中控机。",
          record: `Topic：store/${store.id}/controller/${store.controllerId}/order/create；中控机已收到订单创建消息。`,
          change: "订单状态：待制作 -> 已下发。",
          solution: "消息已正常下发，无需处理；如后续未接单，再检查中控机订阅和本地服务。",
          message: `{
  "msgType": "ORDER_CREATE",
  "orderNo": "${orderNo}",
  "storeId": "${store.id}",
  "controllerId": "${store.controllerId}",
  "source": "order_screen",
  "items": [{"sku": "latte_ice", "name": "${orderInfo.productName}", "qty": 1}],
  "payStatus": "success"
}`
        },
        {
          time: "10:31:04",
          state: "ok",
          title: "中控机 -> 本地订单",
          action: "中控机接收云端订单消息，并写入本地订单和任务队列。",
          record: "本地订单新增，本地任务队列新增制作任务，并向云端回写接单 ACK 成功。",
          change: "本地任务状态：无 -> 待制作；云端接单确认：无 -> ACK 成功。",
          solution: "中控机接单正常，无需处理，继续查看 KDS 和设备制作链路。"
        },
        {
          time: "10:31:05",
          state: "ok",
          title: "中控机 -> KDS",
          action: "中控机将订单同步到 KDS，用于展示和推进制作任务。",
          record: `KDS 新增制作任务，商品为${orderInfo.productName}。`,
          change: "KDS 任务状态：无 -> 待制作。",
          solution: "KDS 同步正常，无需处理；如 KDS 不展示订单，再检查 KDS 服务和订单同步记录。"
        },
        {
          time: "10:31:20",
          state: "ok",
          title: "中控机 -> 咖啡机",
          action: "中控机向咖啡机下发饮品制作指令。",
          record: "咖啡机指令记录新增，咖啡机返回已接收制作指令。",
          change: "咖啡机制作状态：无 -> 已接收制作指令。",
          solution: "咖啡机已接收制作指令，无需处理，继续查看制作完成回执。"
        },
        {
          time: "10:32:08",
          state: "ok",
          title: "咖啡机 -> 中控机",
          action: "咖啡机完成饮品制作，并向中控机回传制作完成结果。",
          record: "咖啡机返回制作完成回执，中控机更新订单制作结果。",
          change: "制作状态：制作中 -> 制作完成；订单状态：制作中 -> 制作完成未取餐。",
          solution: "咖啡制作已完成，无需处理，继续查看取餐联动和机械臂链路。"
        },
        {
          time: "10:32:10",
          state: "ok",
          title: "中控机 -> PLC/舱门",
          action: "中控机触发取餐前联动动作，例如舱门、灯光或取餐口准备。",
          record: "PLC 指令记录新增，PLC 返回已执行取餐准备动作。",
          change: "取餐准备状态：未准备 -> 已准备。",
          solution: "取餐前联动正常，无需处理，继续查看机械臂取餐任务。"
        },
        {
          time: "10:32:21",
          state: "bad",
          title: "中控机 -> 机械臂",
          action: "中控机向机械臂下发取餐任务，要求机械臂将咖啡从出杯位置移动到取餐区域。",
          record: "取餐任务已下发，但机械臂未完成取餐，返回未到达安全点异常。",
          change: "订单状态：制作完成未取餐（保持不变）；机械臂状态：可执行 -> 未到达安全点。",
          solution: "优先检查机械臂是否在线、是否在原点/安全点、是否存在报警或急停；确认现场无阻挡后执行复位/回原点，再重试取餐任务。",
          message: `{
  "msgType": "ROBOT_PICKUP",
  "orderNo": "${orderNo}",
  "taskId": "RB-${orderNo}",
  "fromPoint": "coffee_output",
  "toPoint": "pickup_cabinet"
}`
        },
        {
          time: "10:33:00",
          state: "warn",
          title: "中控机 -> 云端",
          action: "中控机将机械臂取餐异常结果回写到云端。",
          record: "云端新增机械臂取餐异常记录，订单保留为制作完成未取餐。",
          change: "云端订单状态：制作完成未取餐（保持不变）；异常记录：无 -> 机械臂取餐异常。",
          solution: "根据机械臂异常处理结果更新订单；如果现场已处理完成，可重新触发取餐或按运营流程转人工处理。"
        }
      ];
      const firstAbnormalIndex = steps.findIndex(step => step.state !== "ok");
      const visibleSteps = firstAbnormalIndex >= 0 ? steps.slice(0, firstAbnormalIndex + 1) : steps;
      const html = `
        <div class="summary">
          <div class="summary-main">
            <div class="summary-title">
              <span>订单 ${orderInfo.orderId}</span>
              <span class="pill red">异常</span>
            </div>
            <div class="summary-meta">
              <div class="summary-meta-item"><span class="summary-meta-label">创建时间</span><span class="summary-meta-value">${orderInfo.createdAt}</span></div>
              <div class="summary-meta-item"><span class="summary-meta-label">商品名称</span><span class="summary-meta-value">${orderInfo.productName}</span></div>
            </div>
            <div class="summary-text">${store.name}（${store.id}）：订单状态为制作完成未取餐；发现 1 个异常节点，异常定位为机械臂取餐环节，取餐任务下发后机械臂未到达安全点。</div>
          </div>
        </div>
        <div class="detail-title">链路明细</div>
        <div class="timeline">
          ${visibleSteps.map(step => `
            <div class="step">
              <div class="step-time">${step.time}</div>
              <div>
                <div class="step-title"><span>${step.title}</span>${statusPill(step.state)}</div>
                <div class="kv"><div class="kv-key">节点任务</div><div>${step.action}</div></div>
                <div class="kv"><div class="kv-key">系统记录</div><div>${step.record}</div></div>
                <div class="kv"><div class="kv-key">字段变化</div><div>${step.change}</div></div>
                ${step.message ? `<div class="message">${step.message}</div>` : ""}
                <div class="solution"><b>处理方式：</b>${step.solution}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `;
      savedResults.order = { html };
      if (mode === "order") {
        resultArea.innerHTML = html;
      }
    }

    function renderIssueResult(issue, timeRange, store) {
      const totalCount = issue.checks.length;
      const badCount = issue.checks.filter(([, state]) => state === "bad").length;
      const manualCount = issue.checks.filter(([, state]) => state === "manual").length;
      const guideCount = issue.checks.filter(([, state]) => state === "guide").length;
      const resultState = badCount > 0 ? "bad" : manualCount > 0 ? "manual" : guideCount > 0 ? "guide" : "ok";
      const resultText = badCount > 0
        ? `共 ${totalCount} 个检查项，发现 ${badCount} 项异常${manualCount > 0 ? `，${manualCount} 项需要人工核查` : ""}${guideCount > 0 ? `，${guideCount} 项需查询订单` : ""}。`
        : manualCount > 0
          ? `共 ${totalCount} 个检查项，${manualCount} 项需要人工核查${guideCount > 0 ? `，${guideCount} 项需查询订单` : ""}。`
          : guideCount > 0
            ? `共 ${totalCount} 个检查项，${guideCount} 项需查询订单。`
            : `共 ${totalCount} 个检查项，未发现异常。`;
      const html = `
        <div class="summary">
          <div class="summary-main">
            <div class="summary-title">
              <span><span class="issue-code">${getIssueCode(issue)}</span>${issue.name}</span>
              ${statusPill(resultState)}
            </div>
            <div class="summary-text">${store.name}（${store.id}）：${resultText}</div>
          </div>
        </div>
        <div class="detail-title">逐项检查</div>
        <div class="result-list">
          ${issue.checks.map(([name, state, desc, solution], index) => `
            <div class="result-card">
              <div class="result-top">
                <div class="result-title">
                  <span class="result-index">${index + 1}</span>
                  <div class="result-name">${name}</div>
                </div>
                ${statusPill(state)}
              </div>
              <div class="result-desc">${desc}</div>
              <div class="solution"><b>处理方式：</b>${solution}</div>
            </div>
          `).join("")}
        </div>
      `;
      savedResults.issue = { html };
      if (mode === "issue") {
        resultArea.innerHTML = html;
      }
    }

    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        setQueryCollapsed(false);
        setMode(btn.dataset.mode);
      });
    });

    queryToggleBtn.addEventListener("click", () => {
      setQueryCollapsed(!querySection.classList.contains("collapsed"));
    });

    storeInput.addEventListener("focus", () => {
      setQueryCollapsed(false);
      storeField.classList.add("focused");
      storeInput.select();
      openStoreMenu();
    });

    storeInput.addEventListener("click", () => {
      setQueryCollapsed(false);
      storeField.classList.add("focused");
      openStoreMenu();
    });

    storeInput.addEventListener("input", () => {
      setQueryCollapsed(false);
      storeField.classList.add("focused");
      selectedStore = null;
      savedResults.order = null;
      savedResults.issue = null;
      storeField.classList.toggle("has-value", !!storeInput.value.trim());
      renderStoreOptions();
      storeField.classList.add("open");
      renderSavedResult();
    });

    storeClearBtn.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      setQueryCollapsed(false);
      storeField.classList.add("focused");
      selectedStore = null;
      storeInput.value = "";
      storeField.classList.remove("has-value");
      savedResults.order = null;
      savedResults.issue = null;
      renderStoreOptions(true);
      storeField.classList.add("open");
      storeInput.focus();
      renderSavedResult();
    });

    document.addEventListener("click", event => {
      if (!storeField.contains(event.target)) {
        closeStoreMenu();
        if (document.activeElement !== storeInput) {
          storeField.classList.remove("focused");
        }
      }
    });

    issueInput.addEventListener("input", () => {
      setQueryCollapsed(false);
      const keyword = issueInput.value.trim().toLowerCase();
      if (selectedIssue && !`${selectedIssue.name} ${selectedIssue.module}`.toLowerCase().includes(keyword)) {
        selectedIssue = null;
      }
      renderIssueList();
      clearFieldError(issueField);
    });

    orderInput.addEventListener("input", () => {
      setQueryCollapsed(false);
      orderInput.value = orderInput.value.replace(/\D/g, "").slice(0, 4);
      clearFieldError(orderField);
    });

    issueDaySwitch.querySelectorAll(".day-btn").forEach(button => {
      button.addEventListener("click", () => {
        selectedIssueDay = button.dataset.day;
        const bounds = getIssueDayBounds(selectedIssueDay);
        if (selectedIssueDay === "today") {
          const range = getTodayRecentRange(2);
          setIssueTimeRange(range.start, range.end);
        } else {
          setIssueTimeRange(bounds.start, bounds.end);
        }
      });
    });

    issueTimeRangeInput.addEventListener("click", () => openTimePicker());
    issueTimeRangeInput.addEventListener("focus", () => {
      issueTimeRangeInput.blur();
      openTimePicker();
    });

    document.getElementById("searchBtn").addEventListener("click", () => {
      if (mode === "order") {
        const orderNo = orderInput.value.trim();
        if (!orderNo) {
          showFieldError(orderField, "请输入取单号");
          orderInput.focus();
          return;
        }
        if (orderNo.length < 4) {
          showFieldError(orderField, "请输入4位取单号");
          orderInput.focus();
          return;
        }
        if (orderNo === "5555") {
          showFieldError(orderField, "取单号不存在，请重新输入");
          orderInput.focus();
          return;
        }
        clearFieldError(orderField);
        renderOrderResult(orderNo, getSelectedStore());
        setQueryCollapsed(true);
        scrollToPageTop();
        return;
      }
      const issue = selectedIssue;
      if (!issue) {
        showFieldError(issueField, "请选择故障现象");
        issueInput.focus();
        return;
      }
      selectedIssue = issue;
      clearFieldError(issueField);
      renderIssueResult(issue, { start: confirmedIssueStartTime, end: confirmedIssueEndTime }, getSelectedStore());
      setQueryCollapsed(true);
      scrollToPageTop();
    });

    if (window.Vue && window.vant) {
      Vue.use(vant);
      new Vue({
        el: "#vantTimePickerApp",
        data() {
          return {
            show: false,
            draftStartTime: "00:00",
            draftEndTime: "00:00",
            timeColumns: [[], []]
          };
        },
        computed: {
          pickerTitle() {
            return "选择时间范围";
          },
          rangeText() {
            return `${this.draftStartTime} - ${this.draftEndTime}`;
          }
        },
        methods: {
          confirm() {
            this.show = false;
            const start = buildIssueDate(selectedIssueDay, this.draftStartTime);
            const end = buildIssueDate(selectedIssueDay, this.draftEndTime);
            setIssueTimeRange(start, end);
          },
          onPickerChange(picker, values) {
            const startValue = typeof values[0] === "string" ? values[0] : values[0].text;
            const endValue = typeof values[1] === "string" ? values[1] : values[1].text;
            this.draftStartTime = startValue;
            this.draftEndTime = endValue;
          }
        },
        mounted() {
          window.openVantTimePicker = config => {
            const fallback = getTodayRecentRange(2);
            const startDate = config.start || fallback.start;
            const endDate = config.end || fallback.end;
            const maxMinute = getIssueMaxMinute(config.day || selectedIssueDay);
            const options = buildTimeOptions(maxMinute);
            this.timeColumns = [
              { values: options },
              { values: options }
            ];
            const startMinute = Math.min(nearestStepMinute(hmToMinutes(formatHm(startDate))), nearestStepMinute(maxMinute));
            const endMinute = Math.min(nearestStepMinute(hmToMinutes(formatHm(endDate))), nearestStepMinute(maxMinute));
            this.draftStartTime = minutesToHm(startMinute);
            this.draftEndTime = minutesToHm(endMinute);
            this.show = true;
            this.$nextTick(() => {
              const picker = this.$refs.timePicker;
              if (picker && picker.setIndexes) {
                picker.setIndexes([
                  Math.max(0, options.indexOf(this.draftStartTime)),
                  Math.max(0, options.indexOf(this.draftEndTime))
                ]);
              }
            });
          };
        }
      });
    }

    const initialIssueRange = getTodayRecentRange(2);
    storeInput.value = selectedStore.name;
    storeField.classList.add("has-value");
    renderStoreOptions();
    setIssueTimeRange(initialIssueRange.start, initialIssueRange.end);
    renderIssueCategories();
    renderIssueList();
    renderSavedResult();
  
