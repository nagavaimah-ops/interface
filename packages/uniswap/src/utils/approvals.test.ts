import { MaxUint256 } from '@uniswap/sdk-core'
import { isERC20ApproveCalldata, parseERC20ApproveCalldata } from 'uniswap/src/utils/approvals'

describe(isERC20ApproveCalldata, () => {
  it('rejects non-hex calldata', () => {
    const data = '0x095ea7b3' + '0'.repeat(64) + 'z'.repeat(64)
    expect(isERC20ApproveCalldata(data)).toBe(false)
  })
   it('recognizes direct ERC-20 approve calldata', () => {
    expect(
      isERC20ApproveCalldata(       '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
      ),
    ).toBe(true)
  })

  it('rejects relayed outer transaction calldata', () => {
    expect(isERC20ApproveCalldata('0x1234567800000000000000000000000000000000000000000000000000000001')).toBe(false)
  })

  it('rejects approve calldata with appended data', () => {
    expect(
      isERC20ApproveCalldata(
        '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff00',
      ),
    ).toBe(false)
  })
})

describe(parseERC20ApproveCalldata, () => {
  it('Returns proper address and amount for max spend', () => {
    const calldata =
      '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff'

    MaxUint256.toString(16)

    const { amount, spender } = parseERC20ApproveCalldata(calldata)

    expect(amount.toString()).toEqual(MaxUint256.toString())
    expect(spender).toEqual('0x000000000022d473030f116ddee9f6b43ac78ba3')
  })

  it('Returns proper address and amount for non-max spend', () => {
    const calldata =
      '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba30000000000000000000000000000000000000000000000000000000000000001'

    MaxUint256.toString(16)

    const { amount, spender } = parseERC20ApproveCalldata(calldata)

    expect(amount.toString()).toEqual('1')
    expect(spender).toEqual('0x000000000022d473030f116ddee9f6b43ac78ba3')
  })

  it('Returns proper address and amount for 0 spend', () => {
    const calldata =
      '0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba30000000000000000000000000000000000000000000000000000000000000000'

    MaxUint256.toString(16)

    const { amount, spender } = parseERC20ApproveCalldata(calldata)

    expect(amount.toString()).toEqual('0')
    expect(spender).toEqual('0x000000000022d473030f116ddee9f6b43ac78ba3')
  })
})
