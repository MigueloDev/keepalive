async function ping(service, url, expectedStatus) {
  const start = Date.now()
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'victorialeads-keepalive' },
      signal: AbortSignal.timeout(90_000),
    })
    const ms = Date.now() - start
    const ok = expectedStatus === undefined ? res.ok : res.status === expectedStatus
    const result = { ok, status: res.status, ms }
    if (ok) console.log({ service, ...result })
    else console.error({ service, ...result })
    return result
  } catch (error) {
    const ms = Date.now() - start
    const result = { ok: false, error: String(error), ms }
    console.error({ service, ...result })
    return result
  }
}

export default {
  async scheduled(event, env, ctx) {
    const checks = [ping('victorialeads', env.BACKEND_URL)]
    if (env.BCV_HEALTH_URL) checks.push(ping('bcv', env.BCV_HEALTH_URL, 204))
    ctx.waitUntil(Promise.all(checks))
  },
  async fetch(request, env) {
    const result = await ping('victorialeads', env.BACKEND_URL)
    return Response.json(result, { status: result.ok ? 200 : 502 })
  },
}
