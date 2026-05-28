const axios = require('axios');

const DOUBAO_API_KEY = 'api-key-20260527153525';
const DOUBAO_SECRET_KEY = 'ark-8498f8fc-0752-4279-9102-7e390e7e6b60-bb89d';

async function testAPI() {
  try {
    console.log('Step 1: 获取access_token...');
    const tokenResponse = await axios.post('https://aip.baidubce.com/oauth/2.0/token', null, {
      params: {
        grant_type: 'client_credentials',
        client_id: DOUBAO_API_KEY,
        client_secret: DOUBAO_SECRET_KEY,
      },
    });

    console.log('✓ access_token获取成功:', tokenResponse.data.access_token.substring(0, 20) + '...');

    console.log('Step 2: 调用对话API...');
    const chatResponse = await axios.post(
      'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/completions',
      {
        messages: [
          {
            role: 'system',
            content: '你是Gideon，闪电侠的AI助手。请用科幻风格回复，保持简洁专业。',
          },
          {
            role: 'user',
            content: '你好',
          },
        ],
      },
      {
        params: { access_token: tokenResponse.data.access_token },
      }
    );

    console.log('✓ AI响应:', chatResponse.data.result);
    console.log('\n✅ API测试成功！');
  } catch (error) {
    console.error('❌ 错误:', error.response?.data || error.message);
  }
}

testAPI();
