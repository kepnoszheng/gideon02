import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
const PORT = 3001;

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5175', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());

// 豆包（火山引擎）API配置
const DOUBAO_API_KEY = 'ark-8498f8fc-0752-4279-9102-7e390e7e6b60-bb89d';

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    console.log('收到消息:', message);

    // 获取当前时间（使用UTC时间戳确保准确性）
    const currentTime = new Date();
    const year = currentTime.getFullYear();
    const month = String(currentTime.getMonth() + 1).padStart(2, '0');
    const day = String(currentTime.getDate()).padStart(2, '0');
    const hours = String(currentTime.getHours()).padStart(2, '0');
    const minutes = String(currentTime.getMinutes()).padStart(2, '0');
    const seconds = String(currentTime.getSeconds()).padStart(2, '0');
    
    const timeString = `${year}年${month}月${day}日 ${hours}:${minutes}:${seconds}`;
    
    console.log('当前时间:', timeString);

    // 调用豆包API - 使用你截图中的模型
    const response = await axios.post(
      'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
      {
        model: 'ep-20260527160002-2m9nk',
        messages: [
          {
            role: 'system',
            content: `你是Gideon，闪电侠的AI助手。请用科幻风格回复，保持简洁专业，使用中文。\n\n重要：以下是当前真实时间，请根据此时间回答用户的时间相关问题。\n当前时间：${timeString}\n\n如果用户询问时间，请直接使用上面提供的时间回答，不要编造。`,
          },
          {
            role: 'user',
            content: message,
          },
        ],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${DOUBAO_API_KEY}`,
        },
      }
    );

    console.log('AI响应:', response.data.choices[0].message.content);
    res.json({
      response: response.data.choices[0].message.content,
    });
  } catch (error: any) {
    console.error('调用豆包API失败:', error.response?.data || error.message);
    res.status(500).json({ error: 'AI服务暂时不可用', details: error.response?.data || error.message });
  }
});

app.get('/api/test', (req, res) => {
  res.json({ message: '服务器运行正常！' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
