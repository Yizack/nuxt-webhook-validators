import { subtle, type webcrypto } from 'node:crypto'

export const encoder = new TextEncoder()

export const computeSignature = async (
  secretKey: string,
  algorithm: webcrypto.Algorithm,
  payload: string,
  options?: Partial<{
    extractable: boolean
    encoding: BufferEncoding
    decodeKey: boolean
  }>,
) => {
  const encoding = options?.encoding ?? 'hex'
  const secretKeyBuffer = options?.decodeKey ? Buffer.from(secretKey, encoding) : encoder.encode(secretKey)

  const key = await subtle.importKey('raw', secretKeyBuffer, algorithm, Boolean(options?.extractable), ['sign'])
  const signature = await subtle.sign(algorithm.name, key, encoder.encode(payload))
  return Buffer.from(signature).toString(encoding)
}

export const verifySignature = async (
  data: string,
  algorithm: webcrypto.Algorithm,
  payload: string,
  signature: string,
  options?: Partial<{
    extractable: boolean
    encoding: BufferEncoding
    decodeKey: boolean
    format: Exclude<webcrypto.KeyFormat, 'jwk'>
  }>,
) => {
  const encoding = options?.encoding ?? 'hex'
  const format = options?.format ?? 'raw'
  const keyBuffer = options?.decodeKey || format !== 'raw' ? Buffer.from(data, encoding) : encoder.encode(data)

  const signatureBuffer = Buffer.from(signature, encoding)

  const key = await subtle.importKey(format, keyBuffer, algorithm, Boolean(options?.extractable), ['verify'])

  if (signatureBuffer.toString(encoding) !== signature) return false

  return subtle.verify(algorithm.name, key, signatureBuffer, encoder.encode(payload))
}

export const verifyBasicAuth = (header: string, username: string, password: string) => {
  const result = `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}`
  return header === result
}
