# 豆包API配置说明

## API Key格式

你现在的API Key格式是豆包（火山引擎）的，不是百度文心一言的。

### 豆包API Key格式
```
ark-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxx-xxxxx
```

### 百度文心一言格式
- API Key：普通字符串（不以ark-开头）
- Secret Key：另一个字符串

---

## 如何获取豆包API Key

### 步骤1：注册火山引擎账号
1. 访问 https://www.volcengine.com/
2. 注册并登录账号
3. 完成实名认证（个人即可）

### 步骤2：进入火山方舟平台
1. 访问 https://console.volcengine.com/ark
2. 在左侧菜单找到「API 密钥管理」
3. 点击「创建 API Key」
4. 创建后立即复制保存（只显示一次）

### 步骤3：开通豆包模型
1. 进入「模型管理中心」
2. 找到「豆包系列」模型
3. 推荐开通：
   - Doubao-lite-128k（轻量、免费额度充足）
   - Doubao-pro-256k（效果更好）

### 步骤4：创建推理接入点
1. 进入「推理接入点」
2. 创建接入点，选择刚才开通的模型
3. 获取 Endpoint ID，格式类似 `ep-xxxxxxxxxxxxxxxxxxxxxxxx`

---

## 配置代码

### 修改 api/server.ts 第23行
```typescript
model: 'doubao-seed-256-250815',  // 改成你的模型ID
```

如果你的Endpoint ID是 `ep-123456789012345678901234`，那么修改为：
```typescript
model: 'ep-123456789012345678901234',
```

---

## 运行项目

### 方式1：使用关键词回复（无需API Key）
当前代码已支持关键词回复功能，可以直接使用：

| 关键词 | 触发回复 |
|--------|----------|
| hello/hi/你好 | Greetings, Commander. How may I assist you today? |
| diagnostic/scan/诊断 | Running diagnostic scan... All systems operational. |
| time/timeline/时间 | Time stream analysis complete. No temporal disruptions detected. |

### 方式2：使用真实AI（需要API Key）
1. 配置好API Key和模型ID
2. 在项目根目录运行后端：
   ```bash
   npm run server
   ```
3. 在另一个终端运行前端：
   ```bash
   npm run dev
   ```

---

## 项目结构
```
D:\devdemo\gideon\
├── api/
│   └── server.ts          # 后端服务（需要配置API Key）
├── src/
│   ├── components/
│   │   ├── ParticleBackground.tsx
│   │   ├── GideonAvatar.tsx
│   │   ├── VoiceInteraction.tsx
│   │   ├── CommandInput.tsx
│   │   ├── MessageHistory.tsx
│   │   └── DataPanel.tsx
│   ├── pages/
│   │   └── Home.tsx       # 主页面（已有AI集成）
│   └── index.css
├── package.json
└── API配置说明.md         # 本文档
```

---

## 常见问题

### Q: API调用失败怎么办？
A: 系统会自动回退到关键词回复功能，不会影响使用。

### Q: 豆包有免费额度吗？
A: 有的，新用户有充足的免费调用额度，个人使用完全够用。

### Q: 如何验证API Key是否正确？
A: 可以运行测试脚本 test-api.mjs 来验证。
