// 构建前校验 Bun 版本，必须是 1.5.0，否则直接失败。
const requiredBunVersion = '1.5.0'

if (Bun.version !== requiredBunVersion) {
  console.error(
    `当前 Bun 版本为 ${Bun.version}，构建要求必须是 bun@${requiredBunVersion}。`,
  )
  process.exit(1)
}

console.log(`Bun 版本校验通过: bun@${Bun.version}`)
