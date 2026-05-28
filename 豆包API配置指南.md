# 🚀 豆包API配置完整指南

## 📋 前置条件
你已经有豆包API Key了：`ark-8498f8fc-0752-4279-9102-7e390e7e6b60-bb89d`

---

## 📝 步骤1：创建推理接入点

### 1.1 进入火山方舟
访问：https://console.volcengine.com/ark

### 1.2 开通模型
1. 左侧菜单 → **模型管理中心**
2. 找到 **豆包系列**
3. 点击开通以下模型之一（推荐）：
   - ✅ `Doubao-seed-256-250815` （免费额度充足）
   - ✅ `Doubao-lite-128k` （轻量快速）
   - ✅ `Doubao-pro-256k` （效果更好）

### 1.3 创建推理接入点
1. 左侧菜单 → **推理接入点**
2. 点击 **创建接入点**
3. 选择刚才开通的模型
4. 填写接入点名称，例如 `gideon-assistant`
5. 点击 **确定创建**

### 1.4 获取Endpoint ID
创建成功后，在列表中找到你的接入点，复制 **接入点ID**（Endpoint ID），格式为：
```
ep-xxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 🔧 步骤2：配置代码

### 2.1 打开文件
打开：`D:\devdemo\gideon\api\server.ts`

### 2.2 修改第23行
将：
```typescript
model: 'doubao-seed-256-250815',
```
替换为你的Endpoint ID，例如：
```typescript
model: 'ep-123456789012345678901234',
```

---

## 🧪 步骤3：测试API

### 3.1 运行配置助手
在 `D:\devdemo\gideon` 目录下运行：
```bash
npm run setup
```

### 3.2 输入Endpoint ID
程序会提示你输入，粘贴刚才复制的Endpoint ID即可。

### 3.3 查看结果
如果成功，你会看到Gideon的回复！

---

## ▶️ 步骤4：运行项目

### 4.1 启动后端
终端1：
```bash
npm run server
```

### 4.2 启动前端
终端2：
```bash
npm run dev
```

### 4.3 打开浏览器
访问显示的URL，通常是 http://localhost:5173/ 或 http://localhost:5175/

---

## 📝 快捷方式

如果你不想每次都开两个终端，也可以：

### 方式：先测试再用关键词
1. 使用关键词回复（已可用）
2. 准备好Endpoint ID后再配置真实AI

---

## ⚠️ 常见问题

### Q: Endpoint ID 在哪里找？
A: 在火山方舟控制台 → 推理接入点 → 接入点列表

### Q: API调用失败怎么办？
A: 
1. 确认模型已开通
2. 确认Endpoint ID正确
3. 查看错误信息，通常会有提示

### Q: 免费额度够吗？
A: 新用户有充足免费额度，个人使用完全够用

### Q: 没有Endpoint ID怎么办？
A: 可以先用关键词回复功能，等准备好再配置

---

## 📌 快速参考

### 文件位置
- 后端代码：`api/server.ts`
- 前端代码：`src/pages/Home.tsx`
- 配置指南：`豆包API配置指南.md`（本文档）

### 运行命令
```bash
# 测试API配置
npm run setup

# 运行后端
npm run server

# 运行前端
npm run dev
```

---

## 🎯 现在开始！

准备好了吗？去火山方舟创建接入点，获取Endpoint ID，然后回来运行 `npm run setup`！
