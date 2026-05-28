// 独立API测试脚本 - 直接测试豆包API（ES模块格式）
import axios from 'axios';

const API_KEY = 'ark-8498f8fc-0752-4279-9102-7e390e7e6b60-bb89d';
const ENDPOINT_ID = 'ep-20260527160002-2m9nk';

async function testAPI() {
  console.log('🚀 开始测试豆包API...\n');
  console.log('API Key:', API_KEY.substring(0, 10) + '...');
  console.log('Endpoint ID:', ENDPOINT_ID);
  console.log('');

  try {
    const response = await axios.post(
      'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
      {
        model: ENDPOINT_ID,
        messages: [
          {
            role: 'system',
            content: '你是吉迪恩（Gideon），闪电侠的AI助手。请用科幻风格回复，保持简洁专业，使用中文。',
          },
          {
            role: 'user',
            content: '你好，请介绍一下你自己。',
          },
        ],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
        },
      }
    );

    console.log('✅ API调用成功！\n');
    console.log('🤖 Gideon说:');
    console.log('────────────────────────────────────────');
    console.log(response.data.choices[0].message.content);
    console.log('────────────────────────────────────────\n');
    console.log('🎉 API配置完全正常！你可以在本地运行了！');
    console.log('\n📝 参考本地运行指南.md在你的电脑上运行完整的Gideon助手');

  } catch (error) {
    console.error('❌ API调用失败！');
    if (error.response) {
      console.error('\n状态码:', error.response.status);
      console.error('错误信息:', error.response.data);
    } else {
      console.error('\n错误:', error.message);
    }
    console.log('\n💡 请检查:');
    console.log('1. 你的网络连接是否正常');
    console.log('2. Endpoint ID是否正确');
    console.log('3. 模型是否已在火山方舟激活');
  }
}

testAPI();
