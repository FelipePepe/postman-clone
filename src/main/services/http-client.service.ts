import type { HttpRequest, HttpResponse, Environment } from '@/shared/types'

export class HttpClientService {
  async sendRequest(
    request: HttpRequest,
    activeEnvironment?: Environment
  ): Promise<HttpResponse> {
    const startTime = performance.now()

    const url = this.interpolateVariables(request.url, activeEnvironment)
    const headers = this.buildHeaders(request, activeEnvironment)
    const body = this.buildBody(request)

    try {
      const response = await fetch(url, {
        method: request.method,
        headers,
        body,
        signal: AbortSignal.timeout(30000)
      })

      const responseBody = await response.text()
      const duration = performance.now() - startTime
      const size = new Blob([responseBody]).size

      const responseHeaders: Record<string, string> = {}
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value
      })

      return {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders,
        body: responseBody,
        duration,
        size
      }
    } catch (error) {
      const duration = performance.now() - startTime
      throw {
        message: error instanceof Error ? error.message : 'Unknown error',
        duration
      }
    }
  }

  private interpolateVariables(text: string, environment?: Environment): string {
    if (!environment) return text

    let result = text
    environment.variables
      .filter(v => v.enabled)
      .forEach(variable => {
        const regex = new RegExp(`{{${variable.key}}}`, 'g')
        result = result.replace(regex, variable.value)
      })

    return result
  }

  private buildHeaders(request: HttpRequest, environment?: Environment): HeadersInit {
    const headers: Record<string, string> = {}

    request.headers
      .filter(h => h.enabled)
      .forEach(header => {
        const key = this.interpolateVariables(header.key, environment)
        const value = this.interpolateVariables(header.value, environment)
        headers[key] = value
      })

    if (request.bodyType === 'json' && request.bodyJson && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json'
    }

    return headers
  }

  private buildBody(request: HttpRequest): BodyInit | undefined {
    if (request.method === 'GET' || request.method === 'HEAD') {
      return undefined
    }

    switch (request.bodyType) {
      case 'json':
        return request.bodyJson || undefined
      case 'form-urlencoded':
        return request.bodyRaw || undefined
      case 'raw':
        return request.bodyRaw || undefined
      case 'none':
      default:
        return undefined
    }
  }
}
