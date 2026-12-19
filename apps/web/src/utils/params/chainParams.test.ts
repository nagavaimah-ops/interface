import { UniverseChainId } from '@universe/chains'
import {
  getChainIdFromChainUrlParam,
  getChainUrlParam,
  getParsedChainId,
  isChainUrlParam,
} from '~/utils/params/chainParams'
import { CurrencyField } from 'uniswap/src/types/currency'

describe('getChainFromChainUrlParam', () => {
  it('should return true for valid chain slug', () => {
    const validChainName = 'ethereum'
    expect(getChainIdFromChainUrlParam(validChainName)).toBe(UniverseChainId.Mainnet)
  })

  it('should resolve numeric chain IDs', () => {
    expect(getChainIdFromChainUrlParam('8453')).toBe(UniverseChainId.Base)
    expect(isChainUrlParam('8453')).toBe(true)
  })

  it('should reject unknown numeric chain IDs', () => {
    expect(getChainIdFromChainUrlParam('999999')).toBeUndefined()
    expect(isChainUrlParam('999999')).toBe(false)
  })

  it('should return false for undefined chain slug', () => {
    const undefinedChainName = undefined
    expect(getChainIdFromChainUrlParam(undefinedChainName)).toBe(undefined)
  })

  it('should return false for invalid chain slug', () => {
    const invalidChainName = 'invalidchain'
    expect(getChainIdFromChainUrlParam(invalidChainName)).toBe(undefined)
  })

  it('should return false for a misconfigured chain slug', () => {
    const invalidChainName = 'eThErEuM'
    expect(getChainIdFromChainUrlParam(invalidChainName)).toBe(undefined)
  })
})

describe('getChainUrlParam', () => {
  it('should return url param for ethereum', () => {
    expect(getChainUrlParam(UniverseChainId.Mainnet)).toBe('ethereum')
  })

  it('should return url param for unichain sepolia', () => {
    expect(getChainUrlParam(UniverseChainId.UnichainSepolia)).toBe('unichain_sepolia')
  })

  it('should return url param for megaeth', () => {
    expect(getChainUrlParam(UniverseChainId.MegaETH)).toBe('megaeth')
  })
})

describe('getParsedChainId', () => {
  it('accepts numeric and slug chain query values', () => {
    expect(getParsedChainId({ chain: '8453' }, CurrencyField.INPUT)).toBe(UniverseChainId.Base)
    expect(getParsedChainId({ chain: 'base' }, CurrencyField.INPUT)).toBe(UniverseChainId.Base)
  })

  it('supports outputChain numeric values', () => {
    expect(getParsedChainId({ outputChain: '8453' }, CurrencyField.OUTPUT)).toBe(UniverseChainId.Base)
  })
})
