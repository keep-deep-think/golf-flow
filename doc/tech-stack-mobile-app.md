# GolfFlow App 开发方案

## 一、技术选型

| 项目         | 选择                         | 说明                         |
| ------------ | ---------------------------- | ---------------------------- |
| **框架**     | React Native + Expo          | 跨平台开发，一套代码双端运行 |
| **开发语言** | TypeScript                   | 类型安全，提升代码质量       |
| **状态管理** | Zustand                      | 轻量级，API 简洁             |
| **路由导航** | Expo Router                  | 文件系统路由，类似 Next.js   |
| **API 通信** | TanStack Query + Axios       | 请求缓存、自动重试           |
| **UI 组件**  | React Native Paper / Tamagui | Material Design 风格         |
| **地图定位** | expo-location + 高德地图 SDK | 地理围栏签到                 |
| **推送通知** | expo-notifications           | 接单通知、成绩确认           |
| **支付**     | 微信支付 SDK / 支付宝 SDK    | 小费、报名费支付             |

---

## 二、Windows 开发环境配置

### 2.1 开发环境要求

| 工具           | 版本要求 | 用途                 |
| -------------- | -------- | -------------------- |
| Node.js        | >= 18.x  | JavaScript 运行时    |
| pnpm           | >= 8.x   | 包管理器             |
| Android Studio | 最新版   | Android 模拟器 + SDK |
| VS Code        | 最新版   | 代码编辑器           |
| Expo CLI       | 最新版   | Expo 开发工具        |

### 2.2 安装步骤

```bash
# 1. 安装 Node.js (推荐使用 nvm-windows)
# 下载地址: https://github.com/coreybutler/nvm-windows

# 2. 安装 pnpm
npm install -g pnpm

# 3. 安装 Expo CLI
pnpm add -g expo-cli eas-cli

# 4. 登录 Expo 账号
eas login

# 5. 安装 Android Studio
# 下载地址: https://developer.android.com/studio
# 安装时勾选: Android SDK, Android SDK Platform, Android Virtual Device

# 6. 配置环境变量
# ANDROID_HOME = C:\Users\<用户名>\AppData\Local\Android\Sdk
# Path 添加: %ANDROID_HOME%\platform-tools
```

---

## 三、Windows 开发限制与解决方案

### 3.1 平台限制

| 操作                | Windows | macOS   |
| ------------------- | ------- | ------- |
| 编写代码            | ✅ 可以 | ✅ 可以 |
| 运行 Android 模拟器 | ✅ 可以 | ✅ 可以 |
| 运行 iOS 模拟器     | ❌ 不行 | ✅ 可以 |
| 构建 Android APK    | ✅ 可以 | ✅ 可以 |
| 构建 iOS IPA        | ❌ 不行 | ✅ 可以 |

### 3.2 解决方案：Expo EAS Build（云构建）

使用 Expo 的 EAS Build 服务，可以在云端构建 iOS/Android，**不需要 Mac**：

```bash
# 构建 iOS（云端进行，无需 Mac）
eas build --platform ios

# 构建 Android
eas build --platform android

# 同时构建双端
eas build --platform all
```

| 特性         | 说明                                 |
| ------------ | ------------------------------------ |
| **云端构建** | Expo 服务器上有 macOS 环境           |
| **免费额度** | 每月 30 次免费构建                   |
| **提交商店** | 可直接提交到 App Store / Google Play |

### 3.3 iOS 真机调试

在 Windows 上调试 iOS 的方法：

1. 在手机上安装 **Expo Go** App
2. 启动开发服务器：`pnpm start`
3. 扫描终端中的二维码
4. 即可在 iPhone 上实时预览

---

## 四、项目结构

```
golf-flow-app/
├── app/                      # Expo Router 页面
│   ├── (tabs)/               # Tab 导航页面
│   │   ├── index.tsx         # 首页 (c-index)
│   │   ├── scoring.tsx       # 记分 (c-scoring)
│   │   ├── leaderboard.tsx   # 排行榜 (c-leaderboard)
│   │   └── profile.tsx       # 我的 (c-profile)
│   ├── (caddie)/             # 球童视图
│   │   ├── schedule.tsx      # 排班 (s-schedule)
│   │   ├── service.tsx       # 服务 (s-caddie)
│   │   ├── income.tsx        # 钱包 (s-income)
│   │   └── profile.tsx       # 个人 (s-profile)
│   ├── login.tsx             # 登录页
│   └── _layout.tsx           # 根布局
│
├── components/               # 共享组件
│   ├── Scorecard.tsx         # 记分卡组件
│   ├── LeaderboardItem.tsx   # 排行榜项
│   ├── SignaturePad.tsx      # 电子签名
│   └── QRCode.tsx            # 二维码组件
│
├── hooks/                    # 自定义 Hooks
│   ├── useAuth.ts            # 认证状态
│   ├── useLocation.ts        # 地理位置
│   └── useWebSocket.ts       # WebSocket 连接
│
├── services/                 # API 服务
│   ├── api.ts                # Axios 实例
│   ├── tournament.ts         # 赛事 API
│   ├── scoring.ts            # 记分 API
│   └── payment.ts            # 支付 API
│
├── stores/                   # Zustand 状态
│   ├── authStore.ts          # 用户认证
│   ├── tournamentStore.ts    # 赛事状态
│   └── scoringStore.ts       # 记分状态
│
├── utils/                    # 工具函数
│   ├── geofence.ts           # 地理围栏
│   └── format.ts             # 格式化
│
├── app.json                  # Expo 配置
├── eas.json                  # EAS Build 配置
├── package.json
└── tsconfig.json
```

---

## 五、核心功能实现

### 5.1 地理围栏签到

```typescript
// hooks/useGeofence.ts
import * as Location from "expo-location";
import * as TaskManager from "expo-task-manager";

const GEOFENCE_TASK = "GOLF_COURSE_GEOFENCE";

// 定义围栏区域
const golfCourses = [
  { id: "course_1", latitude: 22.5431, longitude: 114.0579, radius: 500 },
];

// 注册后台任务
TaskManager.defineTask(GEOFENCE_TASK, ({ data, error }) => {
  if (error) return;
  const { eventType, region } = data;

  if (eventType === Location.GeofencingEventType.Enter) {
    // 进入球场，触发签到
    checkInAtCourse(region.identifier);
  }
});

// 开始监听围栏
export async function startGeofencing() {
  const { status } = await Location.requestBackgroundPermissionsAsync();
  if (status !== "granted") return;

  await Location.startGeofencingAsync(GEOFENCE_TASK, golfCourses);
}
```

### 5.2 电子签名组件

```typescript
// components/SignaturePad.tsx
import SignatureScreen from "react-native-signature-canvas";

export function SignaturePad({ onConfirm }) {
  const handleSignature = (signature: string) => {
    // signature 是 base64 图片
    onConfirm(signature);
  };

  return (
    <SignatureScreen
      onOK={handleSignature}
      descriptionText="请在此处签名确认成绩"
      clearText="清除"
      confirmText="确认"
    />
  );
}
```

### 5.3 实时排行榜 (WebSocket)

```typescript
// hooks/useLeaderboard.ts
import { useEffect, useState } from "react";
import io from "socket.io-client";

export function useLeaderboard(tournamentId: string) {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const socket = io("wss://api.golfflow.com", {
      query: { tournamentId },
    });

    socket.on("leaderboard:update", (data) => {
      setLeaderboard(data);
    });

    return () => socket.disconnect();
  }, [tournamentId]);

  return leaderboard;
}
```

---

## 六、构建与发布

### 6.1 EAS Build 配置

```json
// eas.json
{
  "cli": { "version": ">= 5.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  },
  "submit": {
    "production": {}
  }
}
```

### 6.2 构建命令

```bash
# 开发版本（内部测试）
eas build --profile development --platform all

# 预览版本（内部分发）
eas build --profile preview --platform all

# 生产版本（上架商店）
eas build --profile production --platform all

# 提交到商店
eas submit --platform ios
eas submit --platform android
```

### 6.3 发布流程

```
开发调试 (Windows)
       │
       ▼
  EAS Build 云构建
       │
  ┌────┴────┐
  ▼         ▼
iOS IPA   Android APK
  │         │
  ▼         ▼
App Store  Google Play
TestFlight  内部测试
  │         │
  ▼         ▼
   正式上架
```

---

## 七、开发流程

### 7.1 日常开发

```bash
# 启动开发服务器
pnpm start

# 在 Android 模拟器运行
pnpm android

# 在 iOS 设备运行（通过 Expo Go）
# 扫描终端二维码
```

### 7.2 调试工具

| 工具                  | 用途                   |
| --------------------- | ---------------------- |
| React Native Debugger | JS 调试                |
| Flipper               | 网络、布局、数据库调试 |
| Expo Dev Tools        | Expo 专用调试面板      |

---

## 八、注意事项

### 8.1 iOS 发布要求

| 要求                 | 说明          |
| -------------------- | ------------- |
| Apple Developer 账号 | $99/年        |
| App 图标             | 1024x1024 PNG |
| 启动屏               | 各种尺寸适配  |
| 隐私政策             | 必须提供 URL  |
| App 审核             | 通常 1-3 天   |

### 8.2 Android 发布要求

| 要求                       | 说明             |
| -------------------------- | ---------------- |
| Google Play Developer 账号 | $25 一次性       |
| 签名密钥                   | EAS 可自动管理   |
| 内容分级                   | 填写问卷         |
| App 审核                   | 通常几小时到几天 |

---

## 九、总结

| 阶段             | Windows 可完成 | 说明                  |
| ---------------- | -------------- | --------------------- |
| **编码开发**     | ✅             | 所有代码编写          |
| **Android 调试** | ✅             | 模拟器 + 真机         |
| **iOS 调试**     | ⚠️             | 需通过 Expo Go 真机   |
| **双端构建**     | ✅             | 使用 EAS Build 云构建 |
| **商店发布**     | ✅             | 使用 EAS Submit       |

**结论**：使用 Expo + EAS Build，Windows 系统可以完成 iOS + Android 双端 App 的完整开发和发布流程，无需购买 Mac。
