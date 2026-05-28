// 测试时间API
import axios from 'axios';

async function testTime() {
  console.log('🚀 测试时间API...\n');
  
  try {
    const response = await axios.post(
      'http://localhost:3001/api/chat',
      { message: '现在几点了？' },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('✅ API调用成功！');
    console.log('🤖 Gideon回复:', response.data.response);
    console.log('');

    // 再测试一个问题
    const response2 = await axios.post(
      'http://localhost:3001/api/chat',
      { message: '今天是几号？' },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('✅ 第二个问题：');
    console.log('🤖 Gideon回复:', response2.data.response);

  } catch (error) {
    console.error('❌ API调用失败:', error.response?.data || error.message);
  }
}

testTime();
