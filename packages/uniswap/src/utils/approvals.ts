type ERC20ApprovalTransactionParts = {
  /** The amount approved for spend */
  amount: bigint
  /** The address approved for spend */
  spender: string
}

export const ERC20_APPROVE_SELECTOR = '0x095ea7b3'

export function isERC20ApproveCalldata(data: string): boolean {
  return (
    typeof data === 'string' &&
    data.toLowerCase().startsWith(ERC20_APPROVE_SELECTOR) &&
    /^0x[0-9a-f]{136}$/i.test(data)
  )
}

export function parseERC20ApproveCalldata(data: string): ERC20ApprovalTransactionParts {
  const amount = BigInt(`0x${data.slice(-64)}`) // length of a uint256
  const spender = `0x${data.slice(-104, -64)}` // length of an address

  return { amount, spender }
}
