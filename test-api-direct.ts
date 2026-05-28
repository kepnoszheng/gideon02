import axios from 'axios';

const DOUBAO_API_KEY = 'ark-8498f8fc-0752-4279-9102-7e390e7e6b60-bb89d';

async function testDirectAPI() {
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║                  豆包API直接测试                              ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');
  
  try {
    console.log('🚀 正在调用API...\n');
    
    const response = await axios.post(
      'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
      {
        model: 'ep-20260527160002-2m9nk',
        messages: [
          {
            role: 'system',
            content: '你是Gideon，闪电侠的AI助手。请用科幻风格回复，保持简洁专业。',
          },
          {
            role: 'user',
            content: '你好，请介绍一下你自己',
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

    console.log('✅ API调用成功！\n');
    console.log('🤖 Gideon说:');
    console.log('───────────────────────────────────────────────────');
    console.log(response.data.choices[0].message.content);
    console.log('───────────────────────────────────────────────────\n');
    console.log('🎉 API配置正确！现在你可以在本地运行了！');
    
  } catch (error: any) {
    console.log('❌ API调用失败\n');
    console.error('错误详情:');
    console.error(error.response?.data || error.message);
    console.log('\n💡 提示: 请检查以下内容:');
    console.log('  1. API Key是否正确');
    console.log('  2. 模型是否已开通');
    console.log('  3. 网络连接是否正常\n');
  }
}

testDirectAPI();
