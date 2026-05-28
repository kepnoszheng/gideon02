import axios from 'axios';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query: string): Promise<string> {
  return new Promise(resolve => rl.question(query, resolve));
}

async function testAPI(apiKey: string, endpointId: string) {
  try {
    console.log('\n🚀 开始测试豆包API...\n');
    
    const response = await axios.post(
      'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
      {
        model: endpointId,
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
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    console.log('✅ API调用成功！');
    console.log('🤖 Gideon回复:', response.data.choices[0].message.content);
    return true;
  } catch (error: any) {
    console.error('❌ API调用失败:');
    console.error(error.response?.data || error.message);
    return false;
  }
}

async function main() {
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║                  Gideon AI 配置助手                           ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');
  
  const apiKey = 'ark-8498f8fc-0752-4279-9102-7e390e7e6b60-bb89d';
  console.log('📄 使用API Key:', apiKey, '\n');
  
  console.log('📋 请输入你的Endpoint ID（格式: ep-xxxxxxxxxxxxxxxxxxxxxxxx）');
  console.log('💡 提示：在火山方舟控制台 → 推理接入点中获取\n');
  
  const endpointId = await askQuestion('Endpoint ID: ');
  
  if (!endpointId) {
    console.log('❌ Endpoint ID不能为空！');
    console.log('\n📝 如何获取Endpoint ID:');
    console.log('1. 访问 https://console.volcengine.com/ark');
    console.log('2. 开通豆包模型（Doubao-lite-128k）');
    console.log('3. 进入「推理接入点」创建接入点');
    console.log('4. 复制接入点ID（格式: ep-xxxxxxxxxxxxxxxxxxxxxxxx）\n');
    rl.close();
    return;
  }
  
  const success = await testAPI(apiKey, endpointId);
  
  if (success) {
    console.log('\n🎉 恭喜！API配置成功！');
    console.log('\n📝 接下来:');
    console.log('1. 将endpointId填入 api/server.ts 第23行');
    console.log('2. 运行: npm run server');
    console.log('3. 在另一个终端运行: npm run dev\n');
  }
  
  rl.close();
}

main();
