import { UniverseChainId } from '@universe/chains'
import { ParsedQs } from 'qs'
import { useParams } from 'react-router'
// oxlint-disable-next-line no-restricted-imports -- Need direct chain info access for network parameters
import { getChainInfo, UNIVERSE_CHAIN_INFO } from 'uniswap/src/features/chains/chainInfo'
import { CurrencyField } from 'uniswap/src/types/currency'

// i.e. ?chain=mainnet -> ethereum
export function searchParamToBackendName(interfaceName: string | null): string | undefined {
  if (interfaceName === null) {
    return undefined
  }

  const chainId = getChainIdFromChainUrlParam(interfaceName)
  if (chainId !== undefined) {
    return getChainUrlParam(chainId)
  }

  const chain = Object.values(UNIVERSE_CHAIN_INFO).find((item) => item.interfaceName === interfaceName)
  return chain ? chain.urlParam : undefined
}

export function isChainUrlParam(str: string): boolean {
  return !!str && getChainIdFromChainUrlParam(str) !== undefined
}

export function getChainIdFromChainUrlParam(chainUrlParam?: string): UniverseChainId | undefined {
  if (chainUrlParam === undefined) {
    return undefined
  }

  if (/^\d+$/.test(chainUrlParam)) {
    const numericChainId = Number(chainUrlParam)
    return Object.values(UNIVERSE_CHAIN_INFO).find((chain) => chain.id === numericChainId)?.id
  }

  return Object.values(UNIVERSE_CHAIN_INFO).find((chain) => chainUrlParam === chain.urlParam)?.id
}

export function getChainUrlParam(chainId: UniverseChainId) {
  return getChainInfo(chainId).urlParam
}

export function useChainIdFromUrlParam(): UniverseChainId | undefined {
  const chainName = useParams<{ chainName?: string }>().chainName
  // In the case where /explore/:chainName is used, the chainName is passed as a tab param
  const tab = useParams<{ tab?: string }>().tab
  const chainId = getChainIdFromChainUrlParam(chainName ?? tab)
  return chainId
}

export function getParsedChainId(
  parsedQs?: ParsedQs,
  key: CurrencyField = CurrencyField.INPUT,
): UniverseChainId | undefined {
  const chain = key === CurrencyField.INPUT ? parsedQs?.chain : parsedQs?.outputChain
  if (!chain || typeof chain !== 'string') {
    return undefined
  }

  const chainId = getChainIdFromChainUrlParam(chain)
  if (chainId !== undefined) {
    return chainId
  }

  const chainInfo = Object.values(UNIVERSE_CHAIN_INFO).find((i) => i.interfaceName === chain)
  return chainInfo?.id
}
