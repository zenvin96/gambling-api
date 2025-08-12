const crypto = require('crypto');

class ProvablyFairService {
  constructor() {
    this.HMAC_ALGORITHM = 'sha512';
    this.ROLL_RANGE = 10000; // 0-9999
  }

  /**
   * 生成服务器种子
   * @returns {Object} 包含种子和哈希的对象
   */
  generateServerSeed() {
    const seed = crypto.randomBytes(32).toString('hex');
    const hash = this.hashServerSeed(seed);
    return { seed, hash };
  }

  /**
   * 对服务器种子进行哈希
   * @param {string} seed - 服务器种子
   * @returns {string} 哈希值
   */
  hashServerSeed(seed) {
    return crypto.createHash('sha256').update(seed).digest('hex');
  }

  /**
   * 生成骰子点数
   * @param {string} serverSeed - 服务器种子
   * @param {string} clientSeed - 客户端种子
   * @param {number} nonce - 随机数
   * @returns {number} 0-99.99之间的点数
   */
  generateRoll(serverSeed, clientSeed, nonce) {
    const message = `${clientSeed}:${nonce}`;
    const hmac = crypto.createHmac(this.HMAC_ALGORITHM, serverSeed)
      .update(message)
      .digest('hex');
    
    // 取前8个字符
    const hexSubstring = hmac.substring(0, 8);
    const rollInteger = parseInt(hexSubstring, 16);
    const gameRollNumber = rollInteger % this.ROLL_RANGE;
    
    // 转换为0-99.99格式
    return gameRollNumber / 100;
  }

  /**
   * 计算赔率
   * @param {number} target - 目标数字
   * @param {string} condition - 条件 ('UNDER' 或 'OVER')
   * @param {number} houseEdge - 庄家优势
   * @returns {number} 赔率
   */
  calculateMultiplier(target, condition, houseEdge) {
    if (condition === 'UNDER') {
      return (100 / target) * (1 - houseEdge);
    } else {
      return (100 / (100 - target)) * (1 - houseEdge);
    }
  }

  /**
   * 验证投注结果
   * @param {Object} bet - 投注信息
   * @returns {boolean} 是否获胜
   */
  verifyBet(bet) {
    const { targetNumber, condition, rollOutcome } = bet;
    
    if (condition === 'UNDER') {
      return rollOutcome < targetNumber;
    } else {
      return rollOutcome > targetNumber;
    }
  }
}

module.exports = new ProvablyFairService(); 