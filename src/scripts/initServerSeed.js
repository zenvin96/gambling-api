const db = require('../models');
const provablyFairService = require('../services/provably.fair.service');

async function initServerSeed() {
  try {
    // 生成新的服务器种子
    const { seed, hash } = provablyFairService.generateServerSeed();

    // 将所有现有的服务器种子标记为非活跃
    await db.ServerSeed.update(
      { is_active: false },
      { where: { is_active: true } }
    );

    // 创建新的服务器种子
    await db.ServerSeed.create({
      seed,
      hash,
      is_active: true,
      is_exhausted: false
    });

    console.log('Server seed initialized successfully');
    console.log('Hash:', hash);
    process.exit(0);
  } catch (error) {
    console.error('Error initializing server seed:', error);
    process.exit(1);
  }
}

initServerSeed(); 